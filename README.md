# EduChain

EduChain combines PDF field extraction, document fingerprinting, and an optional wallet-connected credential registry. The repository also contains a Python research prototype for studying how the provenance and availability of evidence affect credential decisions.

[Open the web app](https://educhain-blush.vercel.app/) · [Document API](https://educhain-backend-reddyruthvik679-8957s-projects.vercel.app/docs) · [Research guide](research/README.md)

## Choose an entry point

| Component | Purpose |
| --- | --- |
| [Next.js frontend](packages/frontend/README.md) | Upload a PDF, view extracted fields, and use the issue and verify screens |
| [FastAPI document service](packages/backend/hosted.py) | Parse text-based PDFs and calculate a SHA-256 fingerprint |
| [Solidity registry](packages/blockchain/README.md) | Register and revoke fingerprints using an issuer wallet and verify registry entries |
| [EduChain v2](research/README.md) | Inspect shared sources, contradictions, and changes in decisions when evidence is removed |

## Run the web application locally

Open two terminals. Start the lightweight backend first.

~~~bash
cd packages/backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-hosted.txt
python -m uvicorn hosted:app --reload --port 8000
~~~

Use Node.js 22 and pnpm in the second terminal.

~~~bash
cd packages/frontend
pnpm install --frozen-lockfile
EDUCHAIN_BACKEND_URL=http://127.0.0.1:8000 pnpm dev
~~~

Open [localhost:3000](http://localhost:3000). Use a synthetic, text-based PDF up to 4 MB and 30 pages. The lightweight API extracts labelled fields using regular expressions and returns a fingerprint. Its upload endpoint performs transient processing.

For registry transactions, configure `NEXT_PUBLIC_CERT_REGISTRY_ADDRESS` and `NEXT_PUBLIC_CERT_REGISTRY_CHAIN_ID=11155111` for a deployed Sepolia contract. The deploying administrator grants the issuer role. Use synthetic or opaque identifiers and avoid publishing credentials or personal information to a public chain or IPFS.

The legacy backend upload route returns HTTP 410. Run `hosted:app` for transient document processing and use the authorized issuer wallet to register a fingerprint. The legacy issuer-history endpoints still require an `EDUCHAIN_LEGACY_ADMIN_TOKEN` of at least 32 characters.

## Run the v2 research evaluation

~~~bash
cd research
python3 -m unittest discover -s tests -v
python3 -m educhain.evaluate --n 300 --seed 42
python3 -m educhain.study --n 300 --seeds 11 22 33 44 55
~~~

The v2 engine uses rules over supplied observations. The benchmark measures behavior on generated cases. Real-world authentication accuracy would require independently verified credential evidence and a separate evaluation.

## Original study results

These figures describe the earlier NLP and registry study. The hosted parser and v2 research engine use different methods, and these figures were carried forward from the original report without rerunning the study.

| Metric                     |                          Result |
| -------------------------- | ------------------------------: |
| Weighted-average NLP F1    | **0.883** (95% CI: 0.864–0.902) |
| Tamper-detection accuracy  |     **100%** across 8 scenarios |
| Dataset                    |            **412 certificates** |
| Countries                  |                           **5** |
| Layout categories          |                           **6** |
| Pilot zero-correction rate |                 **90% (54/60)** |
| Layer-2 registration cost  |                  **~USD 0.002** |

The original report cites weighted F1 values of 0.841 for spaCy, 0.857 for BERT and 0.871 for fine-tuned LayoutLM, with a reported *p* < 0.05.

<details>
<summary>Ablation and dataset details</summary>

| Configuration          | Weighted F1 |
| ---------------------- | ----------: |
| **Full EduChain**      |   **0.883** |
| Without preprocessing  |       0.820 |
| Without spatial prior  |       0.851 |
| Without OCR correction |       0.857 |
| Without BERT fallback  |       0.862 |
| BERT only              |       0.857 |
| Regex only             |       0.737 |

Coordinate-aware preprocessing produces the largest performance improvement.

The original report describes 412 English certificates from five countries across six layout categories and seven degree types. It lists 348 digitally generated PDFs and 64 scanned documents, with a 288/62/62 train/validation/test split and Cohen’s κ of 0.905. The report identifies low-resolution OCR and small subsets for layouts E and F as evaluation limitations.

</details>

## Authors

**Ruthvik Reddy Veerannagari** — conceptualisation, methodology, software, data curation, formal analysis, and writing.

**Divya Shukla** — corresponding author, supervision, validation, review, and editing.

Department of Computer Science & Engineering, Chhattisgarh Swami Vivekanand Technical University, Bhilai, India.
