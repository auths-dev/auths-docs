import Link from "next/link";
import { quickstarts } from "../lib/quickstarts";

const boundaries: Readonly<Record<string, Readonly<{ runtime: string; state: string; custody: string }>>> = {
  "local-rest-effect": { runtime: "In process", state: "In memory", custody: "Application signer" },
  "runtime-effect": { runtime: "HTTPS runtime", state: "Durable reservation", custody: "Runtime signer" },
  "agent-delegation": { runtime: "Local or remote", state: "Delegation uses", custody: "Issuer + gateway" },
  "approved-plan": { runtime: "HTTPS runtime", state: "Plan + approvals", custody: "Organizations + runtime" },
  "offline-verification": { runtime: "None", state: "None", custody: "Public verification only" },
  recovery: { runtime: "HTTPS runtime", state: "Execution journal", custody: "Runtime signer" },
  "identity-swap": { runtime: "In process", state: "Trust context", custody: "Suite adapters" },
};

export function QuickstartComparison() {
  return <section className="quickstart-comparison" aria-labelledby="quickstart-comparison-title">
    <h2 id="quickstart-comparison-title">Compare quickstarts</h2>
    <div className="quickstart-comparison-scroll"><table>
      <thead><tr><th>Project</th><th>Time</th><th>Runtime</th><th>Effect</th><th>State</th><th>Custody</th><th>Success</th><th>Failure</th></tr></thead>
      <tbody>{quickstarts.map((item) => {
        const boundary = boundaries[item.slug];
        return <tr key={item.id}>
          <th><Link href={`/get-started/quickstarts/${item.slug}`}>{item.title}</Link></th>
          <td>{item.minutes} min</td><td>{boundary.runtime}</td><td><code>{item.effect}</code></td><td>{boundary.state}</td><td>{boundary.custody}</td><td><code>{item.success}</code></td><td><code>{item.failure}</code></td>
        </tr>;
      })}</tbody>
    </table></div>
  </section>;
}
