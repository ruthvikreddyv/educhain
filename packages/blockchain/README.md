# EduChain certificate registry

[CertificateRegistry.sol](contracts/CertificateRegistry.sol) stores credential fingerprints with the issuer address, a CID field, a student-reference field, and revocation status. The Hardhat configuration compiles Solidity 0.8.28.

| Operation | Permission |
| --- | --- |
| `grantIssuer(address)` | Registry administrator |
| `registerCertificate(bytes32,string,string)` | Issuer role |
| `revokeCertificate(bytes32)` | Original issuer with the issuer role |
| `verifyCertificate(bytes32)` | Public read |

The deployer receives the administrator role. Registration rejects duplicate fingerprints. Use synthetic records when developing. Registry fields and emitted events are public.

## Compile and deploy

Use Node.js 22.10 or newer and pnpm. Run from this directory.

~~~bash
pnpm install --frozen-lockfile
pnpm exec hardhat compile
pnpm exec hardhat run scripts/deployCertificateRegistry.ts --network hardhatMainnet
~~~

For Sepolia, provide `SEPOLIA_RPC_URL` and `SEPOLIA_PRIVATE_KEY` through Hardhat's configuration variables. Use a dedicated test wallet, keep the private key out of Git, and run the same script with `--network sepolia`. After deployment, grant the issuer role and configure the [web frontend](../frontend/README.md) with the contract address and chain ID.
