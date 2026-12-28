# EduChain web frontend

The Next.js application has screens for document upload, wallet-connected issuance, verification, and issuer activity. [The project guide](../../README.md) explains the hosted application and the separate research prototype.

## Local development

Use Node.js 22 and pnpm. Run from this directory.

~~~bash
pnpm install --frozen-lockfile
pnpm dev
~~~

Open [localhost:3000](http://localhost:3000). Use a synthetic PDF to exercise the upload workflow. The frontend sends uploads through its own `/api/process` route to the document API.

| Variable | When to set it |
| --- | --- |
| `EDUCHAIN_BACKEND_URL` | Set server-side to point at a local or alternative document API. The default points at the hosted API. |
| `NEXT_PUBLIC_CERT_REGISTRY_ADDRESS` | Set to the address of your deployed registry before testing transactions. |
| `NEXT_PUBLIC_CERT_REGISTRY_CHAIN_ID` | Set to `11155111` for Sepolia. |
| `NEXT_PUBLIC_RPC_URL` | Optional public RPC URL for registry reads. |

Run `pnpm lint` and `pnpm build` from this directory. Routes live under [src/app/](src/app/) and the frontend ABI is in [src/lib/CertificateRegistryAbi.ts](src/lib/CertificateRegistryAbi.ts).
