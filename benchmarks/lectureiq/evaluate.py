"""Check LectureIQ's ranked search results against a small synthetic transcript."""

import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
from tempfile import TemporaryDirectory

import torch
from huggingface_hub import snapshot_download


HERE = Path(__file__).resolve().parent
SOURCE_SHA256 = "5241a7550160eb3bc46a0627c4035ecf2bc457da415adcf6ed8720483540ef0e"
EMBEDDER = ("sentence-transformers/all-MiniLM-L6-v2",
            "1110a243fdf4706b3f48f1d95db1a4f5529b4d41",
            "53aa51172d142c89d9012cce15ae4d6cc0ca6895895114379cacb4fab128d9db")
RERANKER = ("cross-encoder/ms-marco-MiniLM-L-6-v2",
            "233902d25c440f23af6f7d6e94d2946bac0bee0a",
            "821d1aa69520101d6e0737f78a042ae25b19e5cb9160701909d10434f4aeb0ae")


def model_path(model, local_dir):
    repo, revision, digest = model
    if local_dir:
        path = local_dir / repo.split("/")[-1]
    else:
        path = Path(snapshot_download(
            repo, revision=revision,
            allow_patterns=[
                "config.json", "config_sentence_transformers.json", "modules.json",
                "sentence_bert_config.json", "1_Pooling/config.json", "model.safetensors",
                "special_tokens_map.json", "tokenizer.json", "tokenizer_config.json", "vocab.txt",
            ],
        ))
    with (path / "model.safetensors").open("rb") as weights:
        if hashlib.file_digest(weights, "sha256").hexdigest() != digest:
            raise ValueError(f"Unexpected model weights for {repo}")
    return str(path.resolve())


def load_pipeline(checkout):
    source = checkout / "vectorize.py"
    code = source.read_text(encoding="utf-8").encode()
    if hashlib.sha256(code).hexdigest() != SOURCE_SHA256:
        raise ValueError("Use the LectureIQ revision in README.md")
    spec = importlib.util.spec_from_file_location("vectorize", source)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def save(path, data):
    path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path, help="Directory containing LectureIQ's vectorize.py")
    parser.add_argument("--models", type=Path, help="Optional directory with both local models")
    parser.add_argument("--output", type=Path, default=Path("run.json"))
    parser.add_argument("--matches", type=Path, help="Also export results in the /search response format")
    args = parser.parse_args()
    transcript = HERE / "transcript.json"
    questions = json.loads((HERE / "questions.json").read_text(encoding="utf-8"))
    segments = json.loads(transcript.read_text(encoding="utf-8"))["segments"]
    targets = [q["target_start"] for q in questions]
    if sorted(targets) != sorted({s["start"] for s in segments}) or len(targets) != len(segments):
        raise ValueError("Each distinct segment must be the target of exactly one question.")

    torch.set_num_threads(2)
    pipeline = load_pipeline(args.checkout)
    embedder = pipeline.load_embedding_model(model_path(EMBEDDER, args.models))
    reranker = pipeline.load_reranker_model(model_path(RERANKER, args.models))
    rows, responses = [], []
    with TemporaryDirectory() as temp:
        client = pipeline.load_qdrant_client(temp)
        try:
            pipeline.setup_collection(client)
            if not pipeline.embed_and_store(str(transcript), embedder, client):
                raise RuntimeError("Could not index the synthetic transcript")
            for question in questions:
                query = question["query"]
                hits = pipeline.search_transcript(
                    query, embedder, client, top_k=5, reranker=reranker
                )
                starts = [hit.payload["start"] for hit in hits]
                baseline = pipeline.search_transcript(query, embedder, client, top_k=5)
                cosine_starts = [hit.payload["start"] for hit in baseline]
                target = question["target_start"]
                rank = starts.index(target) + 1 if target in starts else None
                rows.append({**question, "returned_starts": starts, "rank": rank,
                             "cosine_only_starts": cosine_starts})
                if args.matches:
                    matches = [
                        {"text": h.payload["text"], "start": h.payload["start"],
                         "end": h.payload["end"], "score": round(h.score, 3)}
                        for h in hits
                    ]
                    responses.append({"query": query, "matches": matches})
        finally:
            client.close()

    summary = {"questions": len(questions), "segments": len(segments)}
    vector_only = summary.copy()
    for k in (1, 3, 5):
        summary[f"hits_at_{k}"] = sum(r["target_start"] in r["returned_starts"][:k] for r in rows)
        vector_only[f"hits_at_{k}"] = sum(
            r["target_start"] in r["cosine_only_starts"][:k] for r in rows
        )
    report = {"summary": summary, "vector_only": vector_only}
    save(args.output, {**report, "results": rows})
    if args.matches:
        save(args.matches, responses)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
