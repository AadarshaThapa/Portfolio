const repo = "https://github.com/Deepak878/LectureIQ";

export const lecture = {
  slug: "lectureiq",
  watch: "Watch demo · 30s",
  title: "Finding a passage in LectureIQ",
  demo: "/lectureiq/demo.mp4",
  note: "Silent recording of the LectureIQ interface using a synthetic lecture and saved results from the retrieval test. It shows the team version, which includes reranking.",
  transcriptLabel: "Read the demo transcript",
  transcript: [
    [
      "00:00",
      "Open Designing a Reliable Checkout. The player shows a transcript divided into 24 timestamped passages.",
    ],
    ["00:07", "Search for “How do we avoid charging a customer twice?”"],
    ["00:15", "The second result explains how reusing an idempotency key prevents a duplicate charge."],
    [
      "00:20",
      "Select it to start playback at 01:00. The Transcript tab highlights the passage as the slide appears.",
    ],
  ],
  contributionsTitle: "My Contributions",
  contributions: [
    {
      title: "Transcription pipeline",
      body: "I connected FFmpeg to faster-whisper and saved each passage with its start and end times.",
      commit: "82b7d329dbff80c76db5e0b18c44791b860a052c",
    },
    {
      title: "Semantic search",
      body: "I encoded the passages with Sentence Transformers and stored their vectors in Qdrant. I also added a cross-encoder to rerank results, then took it out of my own copy after my test showed it made search worse.",
      commit: "4b3f3a2b61eb81ad86b6ad50641f7ac14e05af06",
    },
    {
      title: "Lecture portal",
      body: "I built the player and transcript view, linked search results to playback and added the chat, flashcard and quiz interfaces.",
      commit: "bab0e6c149640057c483de75b552364c9ce5f433",
    },
  ].map((part) => ({ ...part, href: repo + "/commit/" + part.commit })),
  commitLabel: "View commit",
  screens: [
    {
      src: "/lectureiq/search.png",
      alt: "LectureIQ search results for a question about duplicate charges. The second result starts at 01:00.",
      label: "Ranked search results",
    },
    {
      src: "/lectureiq/playback.png",
      alt: "The player shows the Idempotent payments slide alongside the highlighted transcript passage at 01:00.",
      label: "Synchronized playback",
    },
  ],
  architectureTitle: "System architecture",
  architecture: [
    {
      label: "Index a recording",
      stages: [
        ["Flask upload", "Accept audio or video and extract the audio with FFmpeg."],
        ["faster-whisper", "Transcribe locally and timestamp each passage."],
        ["MiniLM", "Encode each passage as a 384-dimensional vector."],
        ["Qdrant", "Store the vector, text and timestamps together."],
      ],
    },
    {
      label: "Search a lecture",
      stages: [
        ["Flask search", "Encode the question with the same MiniLM model."],
        ["Qdrant", "Find up to 20 passages by cosine similarity."],
        ["Cross-encoder", "Rescore each question and passage together."],
        ["Lecture player", "Show five results and seek to the selected timestamp."],
      ],
    },
  ],
  generation:
    "Transcription and search run locally. For optional Q&A, Flask sends retrieved passages to Llama 3.3 70B through Groq. The flashcard and quiz tools use the lecture transcript.",
  evaluationTitle: "Retrieval quality",
  method:
    "Each of 24 questions had one expected timestamp in a synthetic, 24-passage lecture. The table counts how often the expected passage appeared in the first result, first three or first five.",
  columns: ["Search method", "Top 1", "Top 3", "Top 5"],
  reranked: "With reranking (team version)",
  baseline: "Vector search alone (my copy)",
  finding:
    "Reranking pushed four target passages out of the top three. For the question about duplicate charges, it moved the right passage from first to second, behind a passage about saving order events.",
  followUp:
    "I removed the reranker from my own copy because it added a second model and returned fewer of the right passages. The team version still uses it. Next, I’d repeat the comparison on longer lectures with questions from students.",
  evaluationLink: "Reproduce the test",
  evaluationHref: "https://github.com/AadarshaThapa/Portfolio/tree/main/benchmarks/lectureiq",
  limitations:
    "This test measures retrieval from clean text. Transcription accuracy and answer quality remain open questions.",
};
