export type LandingCard = Readonly<{ target: string; title: string; description: string }>;
export type LandingGroup = Readonly<{ title: string; cards: readonly LandingCard[] }>;
export type TopicLanding = Readonly<{
  page: string;
  eyebrow: string;
  recommendation: Readonly<{ target: string; label: string; description: string }>;
  groups: readonly LandingGroup[];
}>;

const identity = /^[a-z0-9.-]+\/[1-9][0-9]*$/;

function text(input: unknown, label: string, maximum: number): string {
  if (typeof input !== "string" || input.length === 0 || input.length > maximum) throw new TypeError(`${label} is invalid`);
  return input;
}

function card(input: unknown): LandingCard {
  if (typeof input !== "object" || input === null || Array.isArray(input)) throw new TypeError("landing card is invalid");
  const value = input as Record<string, unknown>;
  if (Object.keys(value).sort().join() !== "description,target,title") throw new TypeError("landing card fields are invalid");
  const target = text(value.target, "landing target", 128);
  if (!identity.test(target)) throw new TypeError("landing target is invalid");
  return Object.freeze({ target, title: text(value.title, "card title", 100), description: text(value.description, "card description", 240) });
}

export function parseTopicLanding(input: unknown): TopicLanding {
  if (typeof input !== "object" || input === null || Array.isArray(input)) throw new TypeError("topic landing is invalid");
  const value = input as Record<string, unknown>;
  if (Object.keys(value).sort().join() !== "eyebrow,groups,page,recommendation") throw new TypeError("topic landing fields are invalid");
  const page = text(value.page, "landing page", 128);
  if (!identity.test(page)) throw new TypeError("landing page identity is invalid");
  if (typeof value.recommendation !== "object" || value.recommendation === null || Array.isArray(value.recommendation)) throw new TypeError("landing recommendation is invalid");
  const recommendationValue = value.recommendation as Record<string, unknown>;
  if (Object.keys(recommendationValue).sort().join() !== "description,label,target") throw new TypeError("landing recommendation fields are invalid");
  const recommendationTarget = text(recommendationValue.target, "recommendation target", 128);
  if (!identity.test(recommendationTarget)) throw new TypeError("recommendation target is invalid");
  const recommendation = Object.freeze({
    target: recommendationTarget,
    label: text(recommendationValue.label, "recommendation label", 100),
    description: text(recommendationValue.description, "recommendation description", 240),
  });
  if (!Array.isArray(value.groups) || value.groups.length < 1 || value.groups.length > 6) throw new TypeError("landing groups are invalid");
  const groups = value.groups.map((input) => {
    if (typeof input !== "object" || input === null || Array.isArray(input)) throw new TypeError("landing group is invalid");
    const group = input as Record<string, unknown>;
    if (Object.keys(group).sort().join() !== "cards,title") throw new TypeError("landing group fields are invalid");
    if (!Array.isArray(group.cards) || group.cards.length < 1 || group.cards.length > 6) throw new TypeError("landing group cards are invalid");
    return Object.freeze({ title: text(group.title, "group title", 100), cards: Object.freeze(group.cards.map(card)) });
  });
  return Object.freeze({ page, eyebrow: text(value.eyebrow, "landing eyebrow", 80), recommendation, groups: Object.freeze(groups) });
}
