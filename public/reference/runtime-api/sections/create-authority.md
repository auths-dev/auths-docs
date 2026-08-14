# Create authority

`POST /v1/authorities` parses a bounded authority request and creates the exact
authority represented by its canonical bytes.

- Stable identity: `auths.endpoint.authorities/1`
- Maximum body: 65,536 bytes
- Outcomes: `completed`, `denied`, `indeterminate`
