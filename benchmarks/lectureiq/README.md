# LectureIQ retrieval check

| Retrieval method | First result | First three | First five |
| --- | ---: | ---: | ---: |
| Web app with reranking | 8/24 | 20/24 | 21/24 |
| Vector search alone | 16/24 | 24/24 | 24/24 |

For “How do we avoid charging a customer twice?” vector search placed the passage on idempotency at 01:00 first. Reranking moved it below a passage on the transactional outbox at 02:00. Across this test, reranking moved four expected passages out of the first three. Testing with more lectures and questions from students would help determine whether this pattern holds. After this check I removed the reranker from my own copy of LectureIQ. The team repository still includes it.

## Test design

The test uses one synthetic English lecture on checkout systems. Each of its 24 passages has a paraphrased question with a single target timestamp assigned before running the search. The times are illustrative. The labels have no independent review.

The evaluator loads [LectureIQ's vectorize.py](https://github.com/Deepak878/LectureIQ/blob/d255af31ef312518563d3cd8cb6feb7db98453de/vectorize.py) and builds a fresh local Qdrant collection. It calls the same search function as the [web app](https://github.com/Deepak878/LectureIQ/blob/d255af31ef312518563d3cd8cb6feb7db98453de/app.py#L194-L216) with five results requested. The all-MiniLM-L6-v2 encoder produces 384-dimensional vectors. Qdrant selects the 20 closest passages by cosine similarity, then ms-marco-MiniLM-L-6-v2 reranks them.

The comparison calls the same function on the same index with the reranker disabled. A hit at k means that the expected timestamp appears anywhere in the first k results. Each question counts once. The exercise checks retrieval from clean text only. It cannot establish performance on real lectures, transcription accuracy or answer quality.

## Reproduce

Use Python 3.13 in a fresh virtual environment in this folder. The first run downloads the two public model snapshots pinned in evaluate.py. Inference runs locally without any API keys. The published results used a CPU and the same snapshots downloaded in advance.

    git clone https://github.com/Deepak878/LectureIQ.git
    git -C LectureIQ checkout --detach d255af31ef312518563d3cd8cb6feb7db98453de
    python -m pip install -r requirements.txt
    python evaluate.py LectureIQ --output run.json

Compare run.json with [results.json](results.json). The summary field covers the web app configuration. The vector_only field covers the comparison. For each question, returned_starts lists the five reranked timestamps in seconds and cosine_only_starts lists the five vector search timestamps. A null rank marks a miss in the web app's first five results.
