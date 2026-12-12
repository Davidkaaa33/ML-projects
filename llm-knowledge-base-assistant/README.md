# Local document search

This example uses [three short files](data/sample_docs/) about a fictional company. Ask how much annual leave an employee gets and the relevant passage in [company_policy.txt](data/sample_docs/company_policy.txt) says 28 calendar days. Ask who the CEO is and none of the files has the answer.

[MiniLM](app/embeddings.py) embeds the question and the passages. [FAISS](app/vector_store.py) finds the closest passages. You can inspect them directly or pass them to [Qwen](app/llm.py) for an answer with citations.

## Try retrieval

Run these commands from `llm-knowledge-base-assistant/` with Python 3.12. The first run downloads the embedding model.

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m app.build_index
python -m app.retrieval
```

The [example query](app/retrieval.py) asks what to include in a failure report. It prints each passage with its rank, similarity score, file name and chunk ID.

To try your own documents, add TXT or text-based PDF files to `data/sample_docs/` and rebuild the index. [PDF ingestion](app/ingestion.py) extracts embedded text and skips pages without text. Keep the original three files for the comparison below.

## Ask a question

With Ollama running locally, start the API in the same environment.

```bash
ollama pull qwen3.5:4b
python -m uvicorn app.api:app
```

In a second terminal, send a request.

```bash
curl -s http://localhost:8000/ask \
  -H 'Content-Type: application/json' \
  -d '{"question":"How much annual leave does staff receive?","top_k":3}'
```

The [response](app/api.py) includes the answer, retrieved passages and separate timings for retrieval and generation.

## When should the assistant decline to answer?

Of the [14 questions](eval/questions.json), 11 have answers in the sample files. A relevant passage ranked first for 9 of those 11 and in the top three for all 11. [MRR@3 was 0.9091](eval/results.json). These scores measure passage retrieval only.

I tried a simple rule on the same 14 questions. If the best match scored below 0.61346, the assistant would skip generation. The rule caught all three unsupported questions, but it also rejected two answerable ones, including the annual leave example above. Its [top score was only 0.518](eval/threshold.json).

The rule is off by default. To reproduce it, set `RAG_MIN_RETRIEVAL_SCORE=0.61346` before starting the API. I would test the threshold on new documents and questions before using it elsewhere.

## Reproduce the results

From the repository root in a Git checkout, run `make install-rag` and then `make rag-verify`. This [rebuilds the index](../Makefile), runs [retrieval evaluation](eval/evaluate_retrieval.py) and [threshold calibration](eval/calibrate_abstention.py), and compares both files with the committed results. No Qwen download is needed.

For the local tests, run `python -m pip install -r requirements-dev.txt` and `python -m pytest -q tests` from this directory.
