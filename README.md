# ML Systems Lab

I use a single FastAPI app to try out five models in the browser. The [React client](apps/web/src/Lab.tsx) shows the prediction for a new input alongside the scores saved during evaluation.

## Try it locally

From the repository root, run `docker compose up --build` and open [the lab](http://localhost:8080/#lab). The first four tools run locally. The document assistant shows saved retrieval results until you connect Ollama.

For example, send a sentence with two typos to the [correction endpoint](apps/api/app/main.py).

```bash
curl -s http://localhost:8080/api/t9/correct \
  -H 'Content-Type: application/json' \
  -d '{"text":"I am lerning pythom"}'
```

The `corrected` field should read `I am learning python`. The [API test](apps/api/tests/test_api.py) also checks that the response lists both corrections.

## What I measured

| Project | Evaluation | Saved results |
| --- | --- | --- |
| [Typo correction](T9-typo-correction/) | Rank words from a fixed vocabulary for 1,647 synthetic examples. | [Top-1 **0.9775**, Top-3 **0.9982**](T9-typo-correction/artifacts/candidate_results.json) |
| [SMS spam](spam-detector/) | Remove duplicate messages before splitting. The classifier caught 81 of 131 spam messages and flagged no legitimate messages. | [Precision **1.0000**, F1 **0.7642**](spam-detector/artifacts/results.json) |
| [Fraud detection](bank-transaction-fraud-detection/) | Select a random forest by validation PR-AUC and tune its decision threshold for F1. Synthetic transactions. | [ROC-AUC **0.8713**, PR-AUC **0.3399**](bank-transaction-fraud-detection/artifacts/results.json) |
| [Loan repayment](credit-repayment-prediction/) | Select a model by validation ROC-AUC and score it on the held-out 20% of a synthetic dataset. | [ROC-AUC **0.9550**, F1 **0.9162**](credit-repayment-prediction/artifacts/results.json) |
| [Document search](llm-knowledge-base-assistant/) | A relevant passage came first for 9 of 11 answerable questions and appeared in the first three for all 11. | [Hit@1 **81.82%**, Hit@3 **100%**, MRR@3 **0.9091**](llm-knowledge-base-assistant/eval/results.json) |

The lab loads these numbers from the linked files. Trying a new input leaves them unchanged.

## Document assistant

To ask questions in the browser, start Ollama on the host, run `ollama pull qwen3.5:4b`, then use `make app-up-rag` instead of the default Compose command. The RAG container needs to reach Ollama at `host.docker.internal:11434`.

For a smaller example, [run retrieval on the three sample files](llm-knowledge-base-assistant/#try-retrieval) with just Python. This skips the web app and the language model.

## Checks

Use Python 3.12 in a virtual environment at the repository root.

```bash
make install-check
make check
```

[CI](.github/workflows/ci.yml) runs the tests and checks the reported scores against the saved results. To rebuild the FAISS index and compare retrieval scores and the abstention threshold with the committed files, run the following in a Git checkout.

```bash
make install-rag
make rag-verify
```

The [retrieval check](.github/workflows/rag-evaluation.yml) downloads the embedding model on the first run. It works without Ollama.
