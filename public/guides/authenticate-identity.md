# Authenticate a message, not an effect

Use Auths identity components when you need to answer a narrow question:
**which supported public identity authenticated these exact application
bytes?** You do not need to create a grant, capability, approval policy,
provider gateway, or runtime session.

This separation matters for applications that want Auths' algorithm- and
transport-neutral identity boundary but do not need proof-carrying authority.

## Follow the bounded identity path

The maintained recipe creates a method- and suite-labelled public identity,
binds a message to that identity's signing preimage, authenticates the signed
message, and proves that changed application bytes are rejected.

> Product-owned recipe `01-authenticate-identity` from [Auths bbeb6547de33](https://github.com/auths-dev/auths-proof/tree/bbeb6547de33b66796aa14791bf6f047b5edb34c).
> Declared outcome contract: `authenticated`. This projection does not synthesize example output.

### TypeScript recipe

Source: [`bindings/recipes/typescript/01-authenticate-identity.ts`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/typescript/01-authenticate-identity.ts) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Load the identity adapters

Import the identity registry, raw-key method, and Ed25519 authentication suite used by this maintained recipe.

_Pinned source lines 1–5; no output is synthesized._

```ts
import {
  loadEd25519RawKeyAuthentication,
  loadIdentity,
  loadRawKeyIdentityAdapter,
} from "@auths-dev/sdk/identity";
```

#### Step 2: Exchange bounded public identity bytes

Generate a key, encode only its public material, then parse the received packet through the selected method.

_Pinned source lines 7–13; no output is synthesized._

```ts
const message = new TextEncoder().encode("publish weekly report");
const keys = await crypto.subtle.generateKey("Ed25519", true, ["sign", "verify"]);
const publicKey = new Uint8Array(await crypto.subtle.exportKey("raw", keys.publicKey));
const identity = await loadIdentity();
const method = await loadRawKeyIdentityAdapter();
const suite = await loadEd25519RawKeyAuthentication();
const sent = method.create("ed25519-v1", publicKey);
```

#### Step 3: Authenticate the exact message

Sign the identity-owned preimage and authenticate the encoded message against the received identity.

_Pinned source lines 14–27; no output is synthesized._

```ts
const received = identity.parseIdentity(identity.decodePublicIdentity(sent.packet), method);
const preimage = identity.signingPreimage(received, message);
const signingBytes = new Uint8Array(preimage.length);
signingBytes.set(preimage);
const signature = new Uint8Array(await crypto.subtle.sign(
  "Ed25519",
  keys.privateKey,
  signingBytes.buffer,
));
const authenticated = identity.authenticate(
  identity.decodeSignedMessage(identity.encodeSignedMessage(received, message, signature)),
  received,
  suite,
);
```

#### Step 4: Reject changed application bytes

Reuse the signature with different message bytes and require the authentication attempt to fail closed.

_Pinned source lines 28–39; no output is synthesized._

```ts
let changedRejected = false;
try {
  const changed = new TextEncoder().encode("delete weekly report");
  identity.authenticate(
    identity.decodeSignedMessage(identity.encodeSignedMessage(received, changed, signature)),
    received,
    suite,
  );
} catch {
  changedRejected = true;
}
if (!changedRejected) throw new Error("changed message authenticated");
```

#### Step 5: Report the asserted outcome

The recipe emits only its declared authentication result and mutation check.

_Pinned source lines 40; no output is synthesized._

```ts
console.log(JSON.stringify({ recipe: "01-authenticate-identity", outcome: "authenticated", changedRejected }));
```

### Python recipe

Source: [`bindings/recipes/python/01_authenticate_identity.py`](https://github.com/auths-dev/auths-proof/blob/bbeb6547de33b66796aa14791bf6f047b5edb34c/bindings/recipes/python/01_authenticate_identity.py) at `bbeb6547de33b66796aa14791bf6f047b5edb34c`.

#### Step 1: Load the identity adapters

Import the identity registry, verification types, and development-only method and signature suite.

_Pinned source lines 1–13; no output is synthesized._

```python
from __future__ import annotations

import asyncio
import json

from auths.identity import (
    IdentityRegistry,
    VerificationMaterial,
    VerificationRelationship,
    decode_identity,
    encode_identity,
)
from auths.testkit import DevelopmentIdentityMethod, DevelopmentSignatureSuite
```

#### Step 2: Encode the verification relationship

Construct the bounded public verification relationship and encode it into an identity packet.

_Pinned source lines 16–27; no output is synthesized._

```python
async def main() -> None:
    relationship = VerificationRelationship(
        "default-signing",
        "authentication",
        "auths.test-signature",
        (VerificationMaterial("credential", b"public-development-material"),),
    )
    packet = encode_identity(
        "auths.test-identity",
        "identity:example:alice",
        relationships=(relationship,),
    )
```

#### Step 3: Validate and authenticate

Resolve the packet through the explicit registry and authenticate the exact report-publishing bytes.

_Pinned source lines 28–35; no output is synthesized._

```python
    registry = IdentityRegistry(
        methods=[DevelopmentIdentityMethod()],
        suites=[DevelopmentSignatureSuite()],
    )
    validated = await decode_identity(packet).validate(registry)
    await validated.authenticate(
        b"publish weekly report", b"auths-development-signature", registry
    )
```

#### Step 4: Reject changed application bytes

Authenticate different bytes and require the development suite to reject the changed signature.

_Pinned source lines 36–44; no output is synthesized._

```python
    changed_rejected = False
    try:
        await validated.authenticate(
            b"delete weekly report", b"changed-signature", registry
        )
    except ValueError:
        changed_rejected = True
    if not changed_rejected:
        raise RuntimeError("changed message authenticated")
```

#### Step 5: Report the asserted outcome

Emit the declared result, then run the owned asynchronous entry point.

_Pinned source lines 45–57; no output is synthesized._

```python
    print(
        json.dumps(
            {
                "recipe": "01-authenticate-identity",
                "outcome": "authenticated",
                "changedRejected": changed_rejected,
            }
        )
    )


if __name__ == "__main__":
    asyncio.run(main())
```

The TypeScript and Python recipes intentionally use different development
adapters. The public contract remains the same:

1. Decode bounded public identity bytes.
2. Select an exact identity-method and signature-suite implementation.
3. Validate the identity through that registry.
4. Authenticate a signature over the exact application bytes.
5. Return an authenticated identity value—or reject.

An adapter may establish principal control. It cannot create an Auths grant,
return an authorization verdict, or manufacture an executable command.

## Transport remains a courier

You may send the identity packet over HTTPS, Iroh, a queue, or another bounded
transport. The receiver must still decode and authenticate the packet. A
mutually authenticated channel may add a useful local fact, but delivery
success and channel authentication do not become authority.

Treat received bytes as hostile until they pass limits and parsing. Do not let
a transport adapter silently choose a different identity method, signature
suite, or relationship when the labelled one is unavailable.

## Decide what authentication means in your application

After successful authentication, the application knows that the selected
identity relationship authenticated the exact bytes. It must still decide
what that identity may do.

For example, a message authenticated as `report-agent` can be displayed,
audited, or mapped to local context without being allowed to publish a report.
If the application needs portable delegated authority, pass the established
identity facts into the proof workflow rather than converting authentication
into a boolean `isAllowed` flag.

## Failure behavior

Reject before returning an authenticated value when:

- the packet or signed message exceeds configured bounds;
- the identity method or signature suite is unavailable;
- the labelled suite is incompatible with the verification material;
- the relationship does not permit authentication;
- the signature is invalid; or
- the application bytes differ from the signed bytes.

None of these failures may enter a provider. Retrying unchanged invalid bytes
is not useful. A temporarily unavailable resolver or remote evidence source
may be retried under the application's explicit timeout and backoff policy, but
only before treating the identity as authenticated.

## Production considerations

The recipes use development material. Production applications must choose
maintained adapters, cap acquisition work and response size, pin accepted
methods and suites, establish freshness and status policy, and protect any
private signing operation with appropriate custody.

Identity evidence may contain organizational or device information. Avoid
logging raw packets and signatures when a bounded identity descriptor or
commitment is sufficient.

## Next steps

- [Verify existing authority](/guides/verify-authority)
- [Delegate to an agent](/guides/delegate-agent)
- [Build and qualify an adapter](/guides/adapter-authoring)
- [Identity reference](/reference/principal-adapters)
