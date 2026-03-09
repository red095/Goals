import { useState, useEffect } from "react";

const months = [
  {
    id: 1,
    label: "Month 1",
    title: "Python & Backend Mastery",
    color: "#00D4FF",
    icon: "⚙️",
    focus: "Foundation",
    hours: "1–2 hrs/day",
    goal: "Write clean, production-ready Python and build a real deployed backend API",
    weeks: [
      {
        week: "Week 1", title: "Python Internals", daily: "1 hr study + 30 min code",
        tasks: [
          "OOP: classes, inheritance, dunder methods (__init__, __repr__, __str__)",
          "Decorators & closures — write 3 custom decorators from scratch",
          "Generators & iterators — replace list comprehensions with generators",
          "async/await & asyncio — understand event loop, write async functions",
          "Type hints on every function you write from now on — no exceptions",
        ],
      },
      {
        week: "Week 2", title: "Data Structures & Algorithms", daily: "45 min NeetCode + 45 min code",
        tasks: [
          "Arrays & Hashing — complete NeetCode section (10 problems)",
          "Two Pointers & Sliding Window — complete section (8 problems)",
          "Stack problems — complete section (7 problems)",
          "Time & space complexity — analyze Big O of every solution you write",
        ],
      },
      {
        week: "Week 3", title: "FastAPI Backend", daily: "30 min read + 1.5 hr build",
        tasks: [
          "FastAPI: routes, path params, query params, request body with Pydantic models",
          "PostgreSQL + SQLAlchemy ORM — models, sessions, migrations with Alembic",
          "Auth: JWT tokens with python-jose, password hashing with bcrypt",
          "Error handling, HTTP status codes, exception handlers, middleware",
        ],
      },
      {
        week: "Week 4", title: "Docker & CI", daily: "30 min read + 1.5 hr build",
        tasks: [
          "Write a Dockerfile for your FastAPI app — multi-stage build",
          "docker-compose with PostgreSQL — run entire stack locally with one command",
          "Environment variables — python-dotenv, .env files, never hardcode secrets",
          "GitHub Actions: CI pipeline that runs pytest on every push to main",
        ],
      },
    ],
    project: {
      name: "Task Manager API",
      description: "Full CRUD REST API for managing tasks with JWT authentication",
      stack: "FastAPI · PostgreSQL · SQLAlchemy · Alembic · Docker · JWT Auth",
      features: [
        "User registration & login — returns JWT access token",
        "CRUD endpoints: POST/GET/PUT/DELETE for tasks",
        "Tasks belong to users — 401 if you try to access someone else's task",
        "Alembic database migrations — no manual SQL schema changes",
        "Dockerized with docker-compose (app + db containers)",
        "GitHub Actions CI running pytest on every push — green badge in README",
        "README: setup instructions, API docs link (/docs), architecture description",
      ],
      github_note: "Push daily. Commit messages should describe what you built ('Add JWT auth middleware'), not 'update' or 'fix stuff'.",
    },
    showcase: {
      name: "DevPulse — Developer Activity API",
      tagline: "A public REST API that tracks and scores developer productivity habits",
      why: "Shows real backend skills: authentication, relational data, clean API design, and live deployment. Interviewers can actually call your API. It's useful, it's real, and it's something you built — not a tutorial clone.",
      what: "Developers sign up and log daily habits (coding time, commits, problems solved, books read). The API scores each day, tracks streaks, and returns a weekly productivity report. Think of it as a Duolingo streak tracker for developers.",
      stack: "FastAPI · PostgreSQL · SQLAlchemy · Docker · Railway/Render (free hosting) · Swagger UI",
      live_demo: "Deploy to Railway or Render (both free). Share the /docs URL — interviewers can call your API right from the browser.",
      features: [
        "POST /habits/log — log today's dev activities with a score (1–10 per category)",
        "GET /habits/streak — returns current streak, longest streak, last 7 days summary",
        "GET /habits/report/weekly — markdown-formatted weekly productivity report",
        "GET /leaderboard — top 10 most consistent developers (public, anonymized)",
        "Webhook support: POST to a Slack URL when a user breaks a 7-day streak",
        "Rate limiting: 100 requests/hour per API key via slowapi",
        "Full OpenAPI docs at /docs with example requests — no Postman needed",
      ],
      portfolio_tips: [
        "Pin this repo on GitHub — it should be the first thing people see",
        "Add a 'Try it live' badge in your README linking to your deployed /docs",
        "Screenshot the Swagger UI and put it at the top of your README",
        "Write a short README section: 'What I learned building this' — 3 bullet points",
      ],
      effort: "Weekend project — ~8 hours total once you've finished Month 1",
    },
    resources: [
      { name: "Python Crash Course 3rd Edition", type: "Book", url: "https://nostarch.com/python-crash-course-3rd-edition", note: "Chapters 1–11. Skip the project chapters." },
      { name: "FastAPI Official Tutorial", type: "Docs", url: "https://fastapi.tiangolo.com/tutorial/", note: "Follow the full tutorial in order — it's excellent." },
      { name: "NeetCode Roadmap", type: "Practice", url: "https://neetcode.io/roadmap", note: "Arrays, Hashing, Two Pointers only this month." },
      { name: "SQLAlchemy ORM Quickstart", type: "Docs", url: "https://docs.sqlalchemy.org/en/20/orm/quickstart.html", note: "ORM quickstart + relationships section." },
      { name: "Docker in 100 Seconds", type: "Video", url: "https://www.youtube.com/watch?v=Gjnup-PuquQ", note: "Start here, then read official Docker docs." },
    ],
    milestone: "Containerized Task Manager API on GitHub with CI passing ✓",
  },
  {
    id: 2,
    label: "Month 2",
    title: "AWS Cloud Fundamentals",
    color: "#FF9900",
    icon: "☁️",
    focus: "Cloud",
    hours: "1.5–2 hrs/day",
    goal: "Deploy real apps on AWS and understand cloud architecture patterns",
    weeks: [
      {
        week: "Week 1", title: "AWS Core Services", daily: "1 hr video + 1 hr hands-on console",
        tasks: [
          "IAM: create users, roles, and policies — never use root account again",
          "EC2: launch instance, SSH in, install your FastAPI app manually",
          "S3: create buckets, set permissions, upload files via CLI and SDK",
          "VPC: understand public/private subnets, security groups, NACLs",
          "AWS CLI: configure profile, run 10+ commands from your terminal today",
        ],
      },
      {
        week: "Week 2", title: "Managed Databases & Networking", daily: "45 min read + 1 hr build",
        tasks: [
          "RDS: spin up a PostgreSQL instance, connect to it from your EC2",
          "Parameter groups, automated backups, read replicas — understand the concepts",
          "ElastiCache: what caching solves and when to add it",
          "Application Load Balancer — set up one ALB in front of two EC2 instances",
        ],
      },
      {
        week: "Week 3", title: "Serverless", daily: "45 min read + 1.5 hr build",
        tasks: [
          "AWS Lambda: write and deploy Python functions via console and CLI",
          "API Gateway: connect Lambda to HTTP endpoints — GET and POST",
          "Lambda layers — package your dependencies as a shared layer",
          "S3 triggers: Lambda function that fires when a file is uploaded to S3",
        ],
      },
      {
        week: "Week 4", title: "Containers & Monitoring", daily: "45 min read + 1.5 hr build",
        tasks: [
          "ECR: push your Docker image to AWS container registry",
          "ECS Fargate: deploy your containerized app without managing servers",
          "CloudWatch: log groups, custom metrics, set a billing alarm at $10",
          "AWS Secrets Manager: move all hardcoded credentials here now",
        ],
      },
    ],
    project: {
      name: "Cloud-Deployed Task Manager",
      description: "Take Month 1's API and deploy it fully on AWS using two approaches",
      stack: "AWS Lambda · API Gateway · ECS Fargate · RDS · S3 · CloudWatch · Secrets Manager",
      features: [
        "Deploy Month 1 API as Lambda functions via API Gateway (serverless path)",
        "ALSO deploy it as a Docker container on ECS Fargate (container path)",
        "RDS PostgreSQL as the database — no more local Postgres",
        "Secrets Manager for DB credentials and JWT secret — zero hardcoded values",
        "Add a file upload endpoint: accepts image → stores in S3 → returns URL",
        "CloudWatch dashboard: request count, error rate, and P95 latency",
        "Architecture diagram in README showing all AWS services and data flow",
      ],
      github_note: "Document every AWS decision in your README — why Lambda vs ECS, estimated monthly cost, and tradeoffs you considered.",
    },
    showcase: {
      name: "FileVault API — Secure File Storage Service",
      tagline: "A production-ready S3-backed file storage API with expiring share links",
      why: "This directly demonstrates AWS skills that companies pay for: S3, Lambda, pre-signed URLs, IAM, CloudWatch. It's a real product pattern used by Dropbox, WeTransfer, and every SaaS that handles file uploads. Recruiters understand what it does immediately.",
      what: "Users upload files (images, PDFs, documents) via your API. Files are stored securely in S3. Users can generate time-limited share links (1 hour, 24 hours, 7 days) that anyone can use to download the file — no account needed. Files auto-delete after 30 days via S3 lifecycle rules.",
      stack: "FastAPI · AWS S3 · Lambda · API Gateway · RDS · CloudWatch · Presigned URLs",
      live_demo: "Deploy entirely serverless (Lambda + API Gateway). Include a simple HTML upload page hosted on S3 static hosting so interviewers can test it without curl.",
      features: [
        "POST /upload — accepts multipart file, stores in S3 under user's prefix",
        "POST /files/{id}/share — generates a presigned URL with configurable TTL",
        "GET /files — list all your uploaded files with size, upload date, expiry",
        "DELETE /files/{id} — deletes from S3 and removes DB record",
        "S3 lifecycle rule: auto-delete files older than 30 days (zero maintenance)",
        "CloudWatch alarm: alert when storage per user exceeds 100MB",
        "Simple HTML demo page hosted on S3: drag-and-drop upload + copy share link",
      ],
      portfolio_tips: [
        "Record a 60-second Loom video: upload a file, generate a link, open it in incognito. That's your demo.",
        "In your README, include the AWS architecture diagram — every arrow matters",
        "Add a 'Cost Analysis' section: estimate what it costs at 1000 users/month (~$2)",
        "Link this from your LinkedIn 'Projects' section with the live demo URL",
      ],
      effort: "Build on Saturday–Sunday of Week 4 — ~10 hours total",
    },
    resources: [
      { name: "Stephane Maarek AWS Developer Associate", type: "Course", url: "https://www.udemy.com/course/aws-certified-developer-associate-dva-c01/", note: "Sections 1–12. The best AWS course available." },
      { name: "AWS Skill Builder Free Labs", type: "Labs", url: "https://skillbuilder.aws/", note: "Do at least 3 hands-on labs this month." },
      { name: "AWS Free Tier Account", type: "Account", url: "https://aws.amazon.com/free/", note: "Set a billing alarm at $5 the moment you sign up." },
      { name: "Serverless Framework", type: "Tool", url: "https://www.serverless.com/framework/docs", note: "For deploying Lambda functions cleanly from CLI." },
      { name: "AWS Architecture Center", type: "Reference", url: "https://aws.amazon.com/architecture/", note: "Browse reference architectures every Sunday." },
    ],
    milestone: "Task Manager running on Lambda + ECS with RDS and CloudWatch dashboard ✓",
  },
  {
    id: 3,
    label: "Month 3",
    title: "AI & ML Foundations",
    color: "#A855F7",
    icon: "🤖",
    focus: "AI Core",
    hours: "1.5–2 hrs/day",
    goal: "Understand how ML and LLMs actually work, then call them from your backend",
    weeks: [
      {
        week: "Week 1", title: "ML Fundamentals", daily: "1 hr fast.ai + 1 hr Kaggle",
        tasks: [
          "Supervised learning: regression vs classification — build one of each with scikit-learn",
          "Train/test split, cross-validation, pipelines — use sklearn Pipeline objects",
          "Evaluation metrics: accuracy, precision, recall, F1, ROC-AUC — know when to use each",
          "Pandas: read CSVs, handle null values, feature engineering, groupby operations",
          "Enter one Kaggle competition — just submit anything, rank does not matter",
        ],
      },
      {
        week: "Week 2", title: "Deep Learning Intuition", daily: "1 hr Karpathy + 1 hr code",
        tasks: [
          "Watch: 'The spelled-out intro to neural networks' by Karpathy — full 2.5 hours",
          "Implement a simple neural net from scratch (no PyTorch) — just numpy",
          "PyTorch basics: tensors, autograd, a training loop that actually works",
          "What embeddings are — the single most important concept for AI engineering",
        ],
      },
      {
        week: "Week 3", title: "LLMs & APIs", daily: "45 min read + 1.5 hr build",
        tasks: [
          "Read 'The Illustrated Transformer' by Jay Alammar — read it twice",
          "Anthropic API: sign up, call Claude from Python, handle the response object",
          "OpenAI API: GPT-4o calls, function calling / tool use with JSON schemas",
          "Prompt engineering: system prompts, few-shot examples, chain-of-thought",
        ],
      },
      {
        week: "Week 4", title: "Structured AI Output", daily: "30 min read + 1.5 hr build",
        tasks: [
          "Structured output: use the instructor library to force JSON from any LLM",
          "Token limits and context windows — design prompts that fit within limits",
          "Rate limits, retry logic, exponential backoff — write a robust LLM client",
          "Cost estimation: calculate cost per request for your use case before building",
        ],
      },
    ],
    project: {
      name: "AI Resume Screener API",
      description: "Backend service that uses an LLM to analyze resumes against job descriptions",
      stack: "FastAPI · Anthropic API · Pydantic · Instructor · AWS Lambda · pytest",
      features: [
        "POST /screen: accepts resume text + job description, returns structured analysis",
        "LLM extracts: match score (0–100), missing skills list, top strengths, hire/no-hire",
        "Structured JSON output enforced with Pydantic models via instructor library",
        "Prompt versioning — store all prompts as string constants, track changes in git",
        "Rate limiting: max 10 requests/minute per API key using slowapi",
        "Deployed to AWS Lambda with API Gateway",
        "pytest suite that mocks the LLM — tests your logic, not Anthropic's servers",
      ],
      github_note: "Include your actual prompts in the README. Show a real input/output example. Explain why you chose each prompt pattern.",
    },
    showcase: {
      name: "ClarityAI — Plain-Language Contract Explainer",
      tagline: "Paste any legal or technical document — get a plain English breakdown instantly",
      why: "Every non-technical person has stared at a terms of service or employment contract and had no idea what they were agreeing to. This project shows: LLM API integration, prompt engineering, structured output, and a real use case anyone can relate to. Perfect for demos — just paste in any document live.",
      what: "Users paste in any wall of text (employment contract, SaaS terms, privacy policy, insurance document). The API returns: a 3-sentence plain English summary, a list of 'watch out for this' clauses, a list of rights the user has, and an overall risk score (low/medium/high). Output is structured JSON that could power any frontend.",
      stack: "FastAPI · Anthropic Claude API · Pydantic · Instructor · AWS Lambda · API Gateway",
      live_demo: "Deploy to Lambda. Build a minimal HTML form (hosted on S3) where anyone can paste text and get results. No login needed — show the world immediately.",
      features: [
        "POST /explain — accepts raw text (up to 10,000 words), returns structured analysis",
        "Structured output: summary, watch_out_clauses[], your_rights[], risk_score, key_dates[]",
        "Chunking: documents longer than context window are split and merged intelligently",
        "POST /compare — paste two versions of a contract, get a diff of what changed",
        "GET /history — retrieve past analyses by session ID (stored in DynamoDB)",
        "Prompt A/B testing: two prompt variants, log which produces better structured output",
        "Simple HTML demo page: paste text, click analyze, see results — shareable link",
      ],
      portfolio_tips: [
        "Record a demo: paste the iPhone Terms of Service, show the output. Everyone laughs, everyone understands it immediately.",
        "Write a blog post: 'How I used Claude to make legal documents readable' — post on dev.to. This drives traffic to your GitHub.",
        "Add a 'Prompt Engineering' section in your README explaining your decisions",
        "This is a talking point: 'I built something that solved a real problem I had'",
      ],
      effort: "~8–10 hours — build over the last weekend of Month 3",
    },
    resources: [
      { name: "fast.ai Practical Deep Learning", type: "Free Course", url: "https://course.fast.ai/", note: "Lessons 1–4 only this month." },
      { name: "Karpathy Neural Networks: Zero to Hero", type: "YouTube", url: "https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", note: "Videos 1–3 are mandatory watching." },
      { name: "The Illustrated Transformer", type: "Article", url: "https://jalammar.github.io/illustrated-transformer/", note: "Read it twice — it clicks the second time." },
      { name: "Anthropic API Docs", type: "Docs", url: "https://docs.anthropic.com/", note: "Messages API + tool use sections." },
      { name: "Instructor Library", type: "Library", url: "https://python.useinstructor.com/", note: "Forces structured JSON output from any LLM." },
    ],
    milestone: "Resume Screener returning structured JSON deployed on Lambda with tests ✓",
  },
  {
    id: 4,
    label: "Month 4",
    title: "AI Backend Engineering",
    color: "#10B981",
    icon: "🔗",
    focus: "Integration",
    hours: "2 hrs/day",
    goal: "Build production-grade RAG systems and AI agents — your biggest differentiator",
    weeks: [
      {
        week: "Week 1", title: "Embeddings & Vector Search", daily: "1 hr read + 1 hr build",
        tasks: [
          "What embeddings are — visualize with UMAP, understand cosine similarity",
          "OpenAI text-embedding-3-small or sentence-transformers (local, free)",
          "pgvector: install extension, add vector column, create HNSW index, query",
          "Semantic search: embed 100 docs, compare keyword search vs semantic search",
        ],
      },
      {
        week: "Week 2", title: "RAG Pipeline", daily: "30 min read + 1.5 hr build",
        tasks: [
          "RAG flow: ingest docs → chunk → embed → store → retrieve → generate",
          "Chunking strategies: fixed-size (500 tokens), sentence, recursive — test each",
          "Top-k retrieval with similarity threshold — filter out weak matches",
          "Context injection: format retrieved docs correctly in the LLM system prompt",
        ],
      },
      {
        week: "Week 3", title: "LangChain & Agents", daily: "45 min docs + 1.5 hr build",
        tasks: [
          "LangChain Expression Language (LCEL): chains, prompts, output parsers",
          "Tool use / function calling: give your AI tools (search, calculator, DB query)",
          "ReAct agent: reason → act → observe loop — build one that uses 3 tools",
          "LangSmith: enable tracing on your app — inspect every LLM call",
        ],
      },
      {
        week: "Week 4", title: "Streaming & Production Patterns", daily: "30 min read + 1.5 hr build",
        tasks: [
          "Streaming LLM responses with Server-Sent Events in FastAPI",
          "Conversation memory: sliding window (last N messages) vs summary memory",
          "Redis caching: cache identical LLM calls — cache key = hash(prompt + model)",
          "Graceful degradation: fallback responses when LLM returns garbage or errors",
        ],
      },
    ],
    project: {
      name: "Document Intelligence API",
      description: "Upload any PDF → ask questions about it → get accurate answers with citations",
      stack: "FastAPI · pgvector · LangChain · OpenAI/Anthropic · Redis · AWS Lambda · S3",
      features: [
        "POST /documents: upload PDF, chunk it, embed it, store vectors in pgvector",
        "POST /documents/{id}/ask: question → retrieve top-5 chunks → LLM answers with citations",
        "GET /documents/{id}/history: full conversation history per document",
        "Streaming: response tokens appear as they generate (not all at once)",
        "Redis caching: same question on same doc returns cached answer instantly",
        "S3 for original PDFs, pgvector (RDS) for embeddings — both on AWS",
        "LangSmith tracing — every LLM call logged with latency and token count",
        "Load test with locust: prove it handles 50 concurrent users without crashing",
      ],
      github_note: "This is your flagship project. Polish the README completely. Add architecture diagram, example curl commands, and performance test results.",
    },
    showcase: {
      name: "CodeMentor AI — Codebase Q&A Engine",
      tagline: "Point it at any GitHub repo — ask questions about the codebase in plain English",
      why: "This is the project that makes senior engineers stop and say 'how does that work?' It combines RAG, embeddings, GitHub integration, and streaming in one tool that every developer immediately wants to use. It's complex enough to be impressive, simple enough to demo in 2 minutes.",
      what: "Give it a GitHub repo URL. It clones the repo, indexes all code files into a vector database, and gives you a chat interface. Ask 'How does authentication work?', 'Where are database queries made?', 'What does the PaymentService class do?' — it finds the relevant code and explains it. Perfect for onboarding to new codebases.",
      stack: "FastAPI · pgvector · LangChain · OpenAI Embeddings · Redis · AWS ECS · S3 · WebSockets",
      live_demo: "Deploy on ECS. Let users enter any public GitHub URL. Pre-index 3 popular repos (FastAPI itself, LangChain, a famous open source project) so demo works instantly without waiting.",
      features: [
        "POST /repos — accepts GitHub URL, clones repo, chunks + indexes all code files",
        "WebSocket /repos/{id}/chat — real-time streaming chat about the codebase",
        "Answers include: file path, line numbers, and code snippet where the answer lives",
        "GET /repos/{id}/map — returns a JSON summary of every file and what it does",
        "Smart chunking: code-aware splitting (by function/class, not arbitrary character count)",
        "Multi-language support: Python, TypeScript, Go, Java — all indexed the same way",
        "Pre-indexed demo repos: FastAPI, LangChain source — try it immediately, no setup",
      ],
      portfolio_tips: [
        "Live demo: point it at FastAPI's own source code. Ask 'How does dependency injection work?' The irony is perfect.",
        "This is your lead portfolio project. Put it first on your GitHub profile.",
        "Write a detailed technical blog post about how you implemented code-aware chunking — this is a real engineering problem.",
        "In interviews: 'I built a tool that lets developers ask questions about any codebase in plain English using RAG' is a 10/10 conversation starter.",
      ],
      effort: "~12–15 hours — build across the last week of Month 4",
    },
    resources: [
      { name: "LangChain Python Docs", type: "Docs", url: "https://python.langchain.com/docs/introduction/", note: "LCEL section is the most important part." },
      { name: "Pinecone Learning Center", type: "Free Course", url: "https://www.pinecone.io/learn/", note: "Vector Databases and RAG modules." },
      { name: "pgvector GitHub", type: "Docs", url: "https://github.com/pgvector/pgvector", note: "README is all you need to get started." },
      { name: "LangSmith", type: "Tool", url: "https://smith.langchain.com/", note: "Free tier. Enable tracing from day 1 of this month." },
      { name: "OpenAI Cookbook: Embeddings RAG", type: "Examples", url: "https://cookbook.openai.com/examples/question_answering_using_embeddings", note: "Read this before building your own." },
    ],
    milestone: "Document Q&A API live with streaming, Redis cache, and LangSmith traces ✓",
  },
  {
    id: 5,
    label: "Month 5",
    title: "MLOps & AWS AI Services",
    color: "#F43F5E",
    icon: "🚀",
    focus: "Production",
    hours: "2 hrs/day",
    goal: "Deploy, monitor, and scale AI systems with enterprise-grade practices",
    weeks: [
      {
        week: "Week 1", title: "AWS AI Stack", daily: "1 hr docs + 1 hr hands-on",
        tasks: [
          "AWS Bedrock: call Claude and Llama via boto3 — swap models with one param change",
          "Bedrock Converse API: model-agnostic interface that works with all providers",
          "SageMaker Studio: set up workspace, understand notebooks vs training jobs",
          "SageMaker Endpoints: deploy a scikit-learn model as a real-time REST endpoint",
        ],
      },
      {
        week: "Week 2", title: "MLOps Fundamentals", daily: "45 min read + 1.5 hr build",
        tasks: [
          "MLflow: track experiments — log params, metrics, artifacts for every run",
          "Model Registry: staging → production → archived lifecycle management",
          "A/B testing: route 10% of traffic to a new prompt/model, compare metrics",
          "Feature stores concept — what they solve, when you need one (Feast basics)",
        ],
      },
      {
        week: "Week 3", title: "Monitoring & Observability", daily: "45 min read + 1.5 hr build",
        tasks: [
          "LLM metrics to track: latency, token usage, cost per request, error rate",
          "CloudWatch custom metrics: push your AI metrics from Python via boto3",
          "Model drift: monitor input distribution, set alert if distribution shifts",
          "Alerting: SNS notification when error rate > 5% or latency > 3 seconds",
        ],
      },
      {
        week: "Week 4", title: "CI/CD for AI Systems", daily: "1 hr read + 1 hr build",
        tasks: [
          "GitHub Actions: full pipeline — test → Docker build → push ECR → deploy ECS",
          "Prompt regression tests: 20 test cases, fail the build if output quality drops",
          "Blue/green deployment via ECS: deploy new version, shift traffic, auto-rollback",
          "Terraform basics: write IaC for your Lambda + RDS + S3 stack",
        ],
      },
    ],
    project: {
      name: "Production-Grade AI Service",
      description: "Rebuild Month 4's Document API with full enterprise MLOps practices",
      stack: "AWS Bedrock · SageMaker · MLflow · CloudWatch · GitHub Actions · Terraform",
      features: [
        "Swap OpenAI for AWS Bedrock (Claude via boto3) — multi-provider support baked in",
        "MLflow tracking: every LLM call logged with latency, tokens used, and cost",
        "CloudWatch dashboard: P50/P95/P99 latency, error rate, and daily cost graph",
        "GitHub Actions: full CI/CD — test → build Docker → push ECR → deploy ECS Fargate",
        "Prompt regression suite: 20 test cases that run on every deploy and block if failing",
        "Blue/green deployment with automatic rollback on health check failure",
        "Terraform for all AWS infrastructure — destroy and recreate in under 5 minutes",
        "Auto-generated monthly cost report via Lambda scheduled job → S3 → email",
      ],
      github_note: "Tag v1.0 release. Write a post-mortem: what would you architect differently if starting over?",
    },
    showcase: {
      name: "SentimentWatch — Real-Time Brand Monitoring API",
      tagline: "Monitor what people say about any brand or topic across the internet — with AI analysis",
      why: "This is a complete, production-grade AI system with real business value. Every company wants to know what people are saying about them. It combines data pipelines, LLMs, MLOps, AWS, and real-time processing — and you can show a live dashboard. This is the kind of project that gets you past the resume screen.",
      what: "Enter a brand name or topic. The system polls Reddit, RSS feeds, and HackerNews every 15 minutes. Each new mention is analyzed by an LLM: sentiment (positive/negative/neutral), key topics, urgency score, and suggested action. Results go into a dashboard. Users get a daily email digest. Everything is tracked with MLflow and monitored via CloudWatch.",
      stack: "FastAPI · AWS Bedrock · SageMaker · Lambda · EventBridge · DynamoDB · MLflow · CloudWatch · Terraform",
      live_demo: "Set up live monitoring for 'FastAPI', 'LangChain', and 'Python' — demo shows real data from today. Anyone visiting your demo sees live, current results.",
      features: [
        "POST /monitors — create a new brand monitor (keyword, sources, check frequency)",
        "Scheduled Lambda: polls Reddit/RSS every 15 min via EventBridge cron",
        "LLM pipeline: each mention → sentiment + topics + urgency score via Bedrock",
        "GET /monitors/{id}/dashboard — returns last 7 days of sentiment trend data",
        "Spike detection: alert via SNS when negative mentions spike > 3x baseline",
        "MLflow: every model call tracked — compare Bedrock Claude vs Llama on same data",
        "CloudWatch dashboard: pipeline latency, mentions/hour, error rate, daily LLM cost",
        "Terraform: entire infrastructure as code — one command deploys everything",
      ],
      portfolio_tips: [
        "Pre-monitor 'Python language' and 'FastAPI' — demo shows real data instantly, no setup time",
        "The CloudWatch dashboard screenshot in your README is a differentiator — most portfolios never show monitoring",
        "Write a blog post: 'Building a production ML pipeline on AWS for under $5/month'",
        "In interviews: 'I built a system that processes real-time data with AI analysis, full MLOps, and IaC' covers almost every senior backend/AI requirement in one project",
      ],
      effort: "~15 hours — built across the last 1.5 weeks of Month 5",
    },
    resources: [
      { name: "AWS Bedrock Docs", type: "Docs", url: "https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html", note: "Converse API section — model-agnostic LLM calls." },
      { name: "MLflow Documentation", type: "Docs", url: "https://mlflow.org/docs/latest/index.html", note: "Tracking + Model Registry sections." },
      { name: "Made With ML MLOps Course", type: "Free Course", url: "https://madewithml.com/", note: "The MLOps section is the best free resource for this." },
      { name: "GitHub Actions Documentation", type: "Docs", url: "https://docs.github.com/en/actions", note: "Workflows, secrets, and environments sections." },
      { name: "Terraform AWS Provider", type: "Docs", url: "https://registry.terraform.io/providers/hashicorp/aws/latest/docs", note: "Start with Lambda, S3, and RDS resources." },
    ],
    milestone: "Full CI/CD pipeline deploying to AWS with CloudWatch dashboard live ✓",
  },
  {
    id: 6,
    label: "Month 6",
    title: "System Design & Job Readiness",
    color: "#FACC15",
    icon: "🏗️",
    focus: "Mastery",
    hours: "2 hrs/day",
    goal: "Think like a senior engineer and build a portfolio that gets you interviews",
    weeks: [
      {
        week: "Week 1", title: "System Design Fundamentals", daily: "1 hr DDIA book + 1 hr design practice",
        tasks: [
          "Read DDIA Chapters 1–3: reliability, scalability, maintainability (mandatory)",
          "Core patterns: caching (CDN, Redis), message queues (SQS/Kafka), load balancing",
          "Database decisions: when SQL vs NoSQL, sharding strategies, replication lag",
          "Design Twitter feed from scratch on paper — then Google the real answer and compare",
        ],
      },
      {
        week: "Week 2", title: "AI System Design", daily: "1 hr ByteByteGo + 1 hr design practice",
        tasks: [
          "Design an AI chatbot backend at 1M users — full architecture with all components",
          "Design a RAG system for a 10TB document corpus — data pipeline + serving layer",
          "Read Netflix, Uber, Airbnb tech blogs — how they run ML in production",
          "Practice: explain your Month 4 project architecture out loud, timed 20 minutes",
        ],
      },
      {
        week: "Week 3", title: "Portfolio Polish", daily: "2 hrs portfolio and writing",
        tasks: [
          "Each project README: problem, architecture diagram, tech decisions, setup steps",
          "Record a 3-minute demo of your CodeMentor AI — upload to YouTube",
          "Publish a technical blog post: 'How I built a RAG system on AWS' — post on dev.to",
          "LinkedIn update: add 3 projects, AWS cert in progress, AI/backend skills section",
        ],
      },
      {
        week: "Week 4", title: "Interview Prep", daily: "1 hr DSA + 1 hr system design",
        tasks: [
          "NeetCode: Trees, Graphs, Dynamic Programming — 2 problems every single day",
          "Mock system design: design 3 more systems (Uber, URL shortener, rate limiter)",
          "Behavioral questions: 5 STAR-format stories from your projects ready to go",
          "AWS Developer Associate: schedule the exam, complete 2 full practice tests",
        ],
      },
    ],
    project: {
      name: "Capstone: AI Job Application Assistant",
      description: "Full-stack AI backend tying everything together — your interview showpiece",
      stack: "FastAPI · RAG · AWS Bedrock · pgvector · ECS · CloudWatch · Terraform · CI/CD",
      features: [
        "Upload resume PDF → extracts skills and experience as structured JSON via LLM",
        "Paste job description → scores fit (0–100), lists skill gaps, gives improvement tips",
        "Generates a tailored cover letter using RAG (draws from user's resume history)",
        "Conversation mode: follow-up questions about the job or resume via chat",
        "Full MLOps stack from Month 5: CI/CD, monitoring dashboard, cost tracking",
        "A/B tested prompt variants — proves prompt engineering decisions with data",
        "All infrastructure in Terraform — deploy everything from scratch in one command",
        "Load tested to 200 concurrent users — performance report in README",
      ],
      github_note: "This is the project you demo in every interview. Architecture Decision Records (ADRs) for every major tech choice.",
    },
    showcase: {
      name: "AIstudio.dev — Your Public AI Engineering Portfolio",
      tagline: "A personal portfolio site that live-demos all 5 of your projects in one place",
      why: "At the end of 6 months you have 5 real projects. The problem is nobody visits 5 different repos. This ties everything together: one URL, one page, five live demos. When a recruiter asks for your portfolio, you send one link and they can interact with everything you've built in 10 minutes. This is the project that closes job offers.",
      what: "A clean, fast portfolio API + frontend that showcases all your projects with live interactive demos. Each project has a section with: what it does, the tech stack, architecture diagram, and a live demo they can use right now. The whole site is powered by your own APIs from previous months.",
      stack: "FastAPI · React/HTML · AWS S3 + CloudFront · Route 53 · All previous month APIs · Terraform",
      live_demo: "This IS the live demo. Custom domain (yourdomain.dev, ~$12/year). CloudFront CDN for fast loads. All 5 project demos embedded and working.",
      features: [
        "Landing page: name, stack, 3-sentence bio, links to GitHub/LinkedIn",
        "Section 1 (M1): DevPulse — live API call demo, shows streak data",
        "Section 2 (M2): FileVault — upload a file in-browser, get a real share link",
        "Section 3 (M3): ClarityAI — paste any text, get AI analysis live",
        "Section 4 (M4): CodeMentor — ask a question about a pre-indexed repo",
        "Section 5 (M5): SentimentWatch — live sentiment data for 'Python'",
        "All infra in Terraform. Custom domain via Route 53. HTTPS via ACM certificate.",
      ],
      portfolio_tips: [
        "Buy a domain: firstnamelastname.dev or yourname.ai — worth every cent",
        "Add Google Analytics — if you can tell interviewers '150 developers visited my portfolio this month', that's real traction",
        "Share it on Twitter/X, LinkedIn, and HackerNews 'Show HN' — if it gets upvotes, screenshot that too",
        "This is the last thing you build before applying for jobs. Make it perfect.",
      ],
      effort: "~10 hours — you're mostly wiring up existing APIs, not building from scratch",
    },
    resources: [
      { name: "Designing Data-Intensive Applications", type: "Book", url: "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/", note: "The most important technical book you'll ever read. Chapters 1–6." },
      { name: "ByteByteGo System Design", type: "Book + Newsletter", url: "https://bytebytego.com/", note: "System Design Interview Vol 1 + weekly newsletter." },
      { name: "NeetCode Advanced Algorithms", type: "Practice", url: "https://neetcode.io/roadmap", note: "Trees, Graphs, Dynamic Programming sections." },
      { name: "Maarek AWS Developer Practice Tests", type: "Practice Tests", url: "https://www.udemy.com/course/aws-certified-developer-associate-practice-tests-dva-c01/", note: "Do all 6 practice exams before the real one." },
      { name: "Architecture Decision Records Guide", type: "Guide", url: "https://adr.github.io/", note: "Document your tech choices — signals senior-level thinking." },
    ],
    milestone: "3 polished GitHub projects + live portfolio site + AWS exam scheduled ✓",
  },
];

const dailySchedule = [
  { time: "Mon – Fri", task: "Follow the week's tasks in order. Study first, then code. No skipping." },
  { time: "Saturday", task: "Build day — apply the full week's learning to your monthly project." },
  { time: "Sunday", task: "Review: what did you struggle with? Write it down. Read one engineering blog post." },
];

const systemHabits = [
  { icon: "🗺️", habit: "Design before coding — sketch the architecture on paper before writing a single line" },
  { icon: "🔍", habit: "Ask 'what breaks at 10x load?' for every component you build" },
  { icon: "📝", habit: "After every bug: write a 3-line post-mortem (what broke, why, how to prevent it)" },
  { icon: "📖", habit: "Read one engineering blog post every Sunday: netflixtechblog.com, eng.uber.com, engineering.fb.com" },
  { icon: "🗣️", habit: "Explain every concept you learn out loud — if you can't explain it simply, you don't know it yet" },
];

const TABS = [
  { id: "dashboard", label: "📊 Dashboard" },
  { id: "weeks", label: "📅 Weekly Plan" },
  { id: "project", label: "🛠 Practice Project" },
  { id: "showcase", label: "🚀 Portfolio Project" },
  { id: "resources", label: "📚 Resources" },
];

export default function Roadmap() {
  const [activeMonth, setActiveMonth] = useState(1);
  const [activeTab, setActiveTab] = useState("weeks");
  
  // Progress state: keys are item IDs, values are boolean
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem("roadmap-progress");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Notes state: keys are item IDs, values are strings
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem("roadmap-notes");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("roadmap-progress", JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem("roadmap-notes", JSON.stringify(notes));
  }, [notes]);

  const toggleProgress = (id) => {
    setProgress(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const updateNote = (id, text) => {
    setNotes(prev => ({ ...prev, [id]: text }));
  };

  const active = months[activeMonth - 1];

  const handleMonth = (id) => { setActiveMonth(id); setActiveTab("weeks"); };

  // Calculate Dashboard Stats
  const calculateTotalTasks = () => {
    let total = 0;
    months.forEach(m => {
      m.weeks.forEach(w => total += w.tasks.length);
      total += m.project.features.length;
      total += m.showcase.features.length;
    });
    return total;
  };

  const calculateCompletedTasks = () => {
    return Object.values(progress).filter(Boolean).length;
  };

  const getMonthStats = (monthId) => {
    const m = months.find(x => x.id === monthId);
    let total = 0;
    let completed = 0;
    
    m.weeks.forEach(w => {
      w.tasks.forEach((t, j) => {
        total++;
        if (progress[`M${m.id}-W${w.week}-T${j}`]) completed++;
      });
    });
    
    m.project.features.forEach((f, i) => {
      total++;
      if (progress[`M${m.id}-Project-F${i}`]) completed++;
    });

    m.showcase.features.forEach((f, i) => {
      total++;
      if (progress[`M${m.id}-Showcase-F${i}`]) completed++;
    });

    return { total, completed, percentage: total === 0 ? 0 : Math.round((completed / total) * 100) };
  };

  const totalTasks = calculateTotalTasks();
  const completedTasks = calculateCompletedTasks();
  const overallPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div style={{ minHeight: "100vh", background: "#07090D", fontFamily: "'JetBrains Mono','Courier New',monospace", color: "#CBD5E1" }}>

      {/* Header */}
      <div style={{ padding: "36px 28px 24px", borderBottom: "1px solid #0F1923", background: "linear-gradient(180deg,#0C1219 0%,#07090D 100%)" }}>
        <div style={{ fontSize: "10px", letterSpacing: "5px", color: active.color, marginBottom: "8px", textTransform: "uppercase" }}>
          Career Roadmap · 2026 · 6 Months
        </div>
        <h1 style={{ fontSize: "clamp(22px,4vw,38px)", fontWeight: "900", margin: "0 0 6px", fontFamily: "'Georgia',serif", color: "#F1F5F9", lineHeight: 1.1 }}>
          Backend Engineer → AI Engineer
        </h1>
        <p style={{ color: "#475569", fontSize: "12px", margin: "0 0 18px" }}>
          Python · FastAPI · AWS · LLMs · RAG · MLOps · 6 shippable portfolio projects
        </p>
        <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
          {months.map((m) => (
            <button key={m.id} onClick={() => handleMonth(m.id)} style={{
              padding: "7px 12px", borderRadius: "3px",
              border: activeMonth === m.id ? `1.5px solid ${m.color}` : "1.5px solid #0F1923",
              background: activeMonth === m.id ? `${m.color}12` : "transparent",
              color: activeMonth === m.id ? m.color : "#334155",
              fontSize: "10px", letterSpacing: "1px", cursor: "pointer",
              fontFamily: "inherit", fontWeight: "700", transition: "all 0.15s",
            }}>
              {m.icon} M{m.id} · {m.focus}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "24px 28px", maxWidth: "100%", margin: "0 auto", boxSizing: "border-box" }}>

        {/* Month header */}
        <div style={{
          padding: "22px 26px", borderRadius: "6px 6px 0 0",
          border: `1px solid ${active.color}25`, borderBottom: "none",
          background: `linear-gradient(135deg,${active.color}08 0%,#0C1219 100%)`,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "14px" }}>
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: active.color, marginBottom: "5px", textTransform: "uppercase" }}>
                {active.label} · {active.focus} · ⏱ {active.hours}
              </div>
              <h2 style={{ fontSize: "20px", fontWeight: "900", margin: "0 0 8px", fontFamily: "'Georgia',serif", color: "#F1F5F9" }}>
                {active.icon} {active.title}
              </h2>
              <p style={{ color: "#64748B", fontSize: "13px", margin: 0, maxWidth: "460px", lineHeight: "1.6" }}>{active.goal}</p>
            </div>
            <div style={{ padding: "12px 16px", border: `1px solid ${active.color}35`, borderRadius: "5px", background: `${active.color}08`, fontSize: "11px", color: active.color, maxWidth: "190px" }}>
              <div style={{ fontSize: "9px", letterSpacing: "2px", marginBottom: "6px", opacity: 0.55, textTransform: "uppercase" }}>Milestone</div>
              <div style={{ lineHeight: "1.5", fontSize: "11px" }}>{active.milestone}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", border: `1px solid ${active.color}20`, borderTop: "none", background: "#0A0E14", flexWrap: "wrap" }}>
          {TABS.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: "11px 16px", border: "none",
              borderBottom: activeTab === tab.id ? `2px solid ${active.color}` : "2px solid transparent",
              background: activeTab === tab.id ? `${active.color}08` : "transparent",
              color: activeTab === tab.id ? active.color : "#334155",
              fontSize: "10px", letterSpacing: "1.5px", cursor: "pointer",
              fontFamily: "inherit", fontWeight: "700", textTransform: "uppercase", transition: "all 0.15s",
            }}>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content panel */}
        <div style={{ border: `1px solid ${active.color}20`, borderTop: "none", borderRadius: "0 0 6px 6px", background: "#0C1017", marginBottom: "28px" }}>

          {/* DASHBOARD */}
          {activeTab === "dashboard" && (
            <div style={{ padding: "30px 26px" }}>
              <div style={{ textAlign: "center", padding: "30px 20px", background: "#0A0E14", borderRadius: "8px", border: "1px solid #1E293B", marginBottom: "30px" }}>
                <h3 style={{ fontSize: "14px", color: "#94A3B8", textTransform: "uppercase", letterSpacing: "2px", margin: "0 0 10px" }}>Overall Progress</h3>
                <div style={{ fontSize: "48px", fontWeight: "900", color: "#F8FAFC", fontFamily: "'Georgia',serif", marginBottom: "20px" }}>{overallPercentage}%</div>
                <div style={{ height: "8px", background: "#0F1923", borderRadius: "4px", overflow: "hidden", maxWidth: "400px", margin: "0 auto 10px" }}>
                  <div style={{ height: "100%", width: `${overallPercentage}%`, background: "linear-gradient(90deg, #3B82F6, #10B981)", transition: "width 0.5s ease" }} />
                </div>
                <div style={{ fontSize: "12px", color: "#64748B" }}>{completedTasks} of {totalTasks} tasks completed entirely</div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "16px" }}>
                {months.map(m => {
                  const stats = getMonthStats(m.id);
                  return (
                    <div key={m.id} style={{ padding: "20px", background: "#0A0E14", borderRadius: "6px", border: `1px solid ${m.color}20` }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        <strong style={{ color: "#E2E8F0", fontSize: "14px" }}>{m.icon} Month {m.id}</strong>
                        <span style={{ color: m.color, fontSize: "12px", fontWeight: "bold" }}>{stats.percentage}%</span>
                      </div>
                      <div style={{ height: "4px", background: "#0F1923", borderRadius: "2px", overflow: "hidden", marginBottom: "10px" }}>
                        <div style={{ height: "100%", width: `${stats.percentage}%`, background: m.color, transition: "width 0.5s ease" }} />
                      </div>
                      <div style={{ fontSize: "11px", color: "#64748B", textAlign: "right" }}>{stats.completed} / {stats.total}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* WEEKLY PLAN */}
          {activeTab === "weeks" && (
            <div>
              {active.weeks.map((w, i) => (
                <div key={i} style={{ borderBottom: i < active.weeks.length - 1 ? `1px solid ${active.color}10` : "none", padding: "22px 26px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
                    <div>
                      <span style={{ fontSize: "10px", letterSpacing: "2px", color: active.color, textTransform: "uppercase" }}>{w.week} · </span>
                      <span style={{ fontSize: "15px", fontWeight: "800", color: "#E2E8F0", fontFamily: "'Georgia',serif" }}>{w.title}</span>
                    </div>
                    <span style={{ fontSize: "10px", padding: "3px 10px", border: `1px solid ${active.color}30`, borderRadius: "20px", color: active.color, opacity: 0.7 }}>
                      ⏱ {w.daily}
                    </span>
                  </div>
                  <div style={{ display: "grid", gap: "9px" }}>
                    {w.tasks.map((t, j) => {
                      const taskId = `M${active.id}-W${w.week}-T${j}`;
                      const isChecked = progress[taskId] || false;
                      return (
                        <div key={j} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                          <button onClick={() => toggleProgress(taskId)} style={{ width: "16px", height: "16px", flexShrink: 0, border: `1px solid ${isChecked ? active.color : active.color + '40'}`, borderRadius: "3px", marginTop: "2px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", color: isChecked ? '#000' : 'transparent', background: isChecked ? active.color : 'transparent', cursor: "pointer", padding: 0, transition: "all 0.15s" }}>✓</button>
                          <span style={{ fontSize: "13px", color: isChecked ? "#475569" : "#94A3B8", lineHeight: "1.6", textDecoration: isChecked ? "line-through" : "none", transition: "all 0.15s" }}>{t}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* PRACTICE PROJECT */}
          {activeTab === "project" && (
            <div style={{ padding: "26px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "3px", color: "#475569", marginBottom: "4px", textTransform: "uppercase" }}>Learning Project</div>
              <h3 style={{ fontSize: "19px", fontWeight: "900", margin: "0 0 6px", fontFamily: "'Georgia',serif", color: "#F1F5F9" }}>{active.project.name}</h3>
              <p style={{ color: "#64748B", fontSize: "13px", margin: "0 0 14px", lineHeight: "1.6" }}>{active.project.description}</p>
              <div style={{ display: "inline-block", padding: "5px 12px", border: `1px solid ${active.color}30`, borderRadius: "4px", background: `${active.color}08`, fontSize: "11px", color: active.color, marginBottom: "20px" }}>
                {active.project.stack}
              </div>
              <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#475569", marginBottom: "12px", textTransform: "uppercase" }}>Required Features</div>
              <div style={{ display: "grid", gap: "10px", marginBottom: "20px" }}>
                {active.project.features.map((f, i) => {
                  const taskId = `M${active.id}-Project-F${i}`;
                  const isChecked = progress[taskId] || false;
                  return (
                    <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      <button onClick={() => toggleProgress(taskId)} style={{ width: "16px", height: "16px", flexShrink: 0, border: `1px solid ${isChecked ? active.color : active.color + '45'}`, borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", color: isChecked ? '#000' : 'transparent', background: isChecked ? active.color : 'transparent', cursor: "pointer", padding: 0, transition: "all 0.15s" }}>✓</button>
                      <span style={{ fontSize: "13px", color: isChecked ? "#475569" : "#94A3B8", lineHeight: "1.6", textDecoration: isChecked ? "line-through" : "none", transition: "all 0.15s" }}>{f}</span>
                    </div>
                  );
                })}
              </div>
              <div style={{ padding: "14px 18px", border: "1px solid #FACC1530", borderRadius: "5px", background: "#FACC1508", marginBottom: "20px" }}>
                <span style={{ fontSize: "11px", color: "#FACC15", letterSpacing: "1px" }}>📌 GITHUB: </span>
                <span style={{ fontSize: "12px", color: "#64748B", lineHeight: "1.6" }}>{active.project.github_note}</span>
              </div>
              
              {/* Project Submission Area */}
              <div style={{ borderTop: "1px solid #1E293B", paddingTop: "20px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "2px", color: active.color, marginBottom: "10px", textTransform: "uppercase" }}>🔗 Project Submission</div>
                <input 
                  type="text" 
                  placeholder="Paste your GitHub repo URL here..."
                  value={notes[`M${active.id}-Project-URL`] || ""}
                  onChange={(e) => updateNote(`M${active.id}-Project-URL`, e.target.value)}
                  style={{ width: "100%", padding: "12px 14px", background: "#0A0E14", border: "1px solid #1E293B", borderRadius: "4px", color: "#F1F5F9", fontFamily: "inherit", fontSize: "13px", marginBottom: "14px", boxSizing: "border-box" }}
                />
                <textarea 
                  placeholder="Weekly thoughts, struggles, or review notes..."
                  value={notes[`M${active.id}-Project-Notes`] || ""}
                  onChange={(e) => updateNote(`M${active.id}-Project-Notes`, e.target.value)}
                  style={{ width: "100%", padding: "12px 14px", background: "#0A0E14", border: "1px solid #1E293B", borderRadius: "4px", color: "#F1F5F9", fontFamily: "inherit", fontSize: "13px", minHeight: "100px", resize: "vertical", boxSizing: "border-box" }}
                />
              </div>
            </div>
          )}

          {/* SHOWCASE PROJECT */}
          {activeTab === "showcase" && (
            <div style={{ padding: "26px" }}>
              {/* Banner */}
              <div style={{ padding: "18px 22px", borderRadius: "6px", border: `1px solid ${active.color}35`, background: `${active.color}08`, marginBottom: "24px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "3px", color: active.color, marginBottom: "6px", textTransform: "uppercase" }}>
                  🚀 Portfolio Showcase Project — Month {active.id}
                </div>
                <h3 style={{ fontSize: "22px", fontWeight: "900", margin: "0 0 6px", fontFamily: "'Georgia',serif", color: "#F1F5F9" }}>
                  {active.showcase.name}
                </h3>
                <p style={{ fontSize: "14px", color: active.color, margin: "0 0 12px", fontStyle: "italic", opacity: 0.85 }}>
                  "{active.showcase.tagline}"
                </p>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "10px", padding: "3px 10px", border: `1px solid ${active.color}30`, borderRadius: "20px", color: active.color }}>
                    ⏱ {active.showcase.effort}
                  </span>
                  <span style={{ fontSize: "10px", padding: "3px 10px", border: `1px solid ${active.color}30`, borderRadius: "20px", color: active.color }}>
                    🌐 Live Deploy Required
                  </span>
                </div>
              </div>

              {/* Why */}
              <div style={{ marginBottom: "22px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#FACC15", marginBottom: "8px", textTransform: "uppercase" }}>💡 Why This Project</div>
                <p style={{ fontSize: "13px", color: "#94A3B8", margin: 0, lineHeight: "1.7", padding: "14px 16px", background: "#FACC1506", border: "1px solid #FACC1515", borderRadius: "5px" }}>
                  {active.showcase.why}
                </p>
              </div>

              {/* What */}
              <div style={{ marginBottom: "22px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#94A3B8", marginBottom: "8px", textTransform: "uppercase" }}>What It Does</div>
                <p style={{ fontSize: "13px", color: "#64748B", margin: "0 0 10px", lineHeight: "1.7" }}>{active.showcase.what}</p>
                <div style={{ display: "inline-block", padding: "5px 12px", border: `1px solid ${active.color}30`, borderRadius: "4px", background: `${active.color}08`, fontSize: "11px", color: active.color }}>
                  {active.showcase.stack}
                </div>
              </div>

              {/* Live demo note */}
              <div style={{ padding: "12px 16px", border: `1px solid #10B98130`, borderRadius: "5px", background: "#10B98108", marginBottom: "20px" }}>
                <span style={{ fontSize: "11px", color: "#10B981", letterSpacing: "1px" }}>🌐 DEMO: </span>
                <span style={{ fontSize: "12px", color: "#64748B" }}>{active.showcase.live_demo}</span>
              </div>

              {/* Features */}
              <div style={{ marginBottom: "22px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#475569", marginBottom: "12px", textTransform: "uppercase" }}>
                  Build These Features (Checklist)
                </div>
                <div style={{ display: "grid", gap: "10px" }}>
                  {active.showcase.features.map((f, i) => {
                    const taskId = `M${active.id}-Showcase-F${i}`;
                    const isChecked = progress[taskId] || false;
                    return (
                      <div key={i} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                        <button onClick={() => toggleProgress(taskId)} style={{ width: "18px", height: "18px", flexShrink: 0, border: `1px solid ${isChecked ? active.color : active.color + '45'}`, borderRadius: "3px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", color: isChecked ? '#000' : 'transparent', background: isChecked ? active.color : 'transparent', cursor: "pointer", padding: 0, transition: "all 0.15s" }}>✓</button>
                        <span style={{ fontSize: "13px", color: isChecked ? "#475569" : "#94A3B8", lineHeight: "1.6", textDecoration: isChecked ? "line-through" : "none", transition: "all 0.15s" }}>{f}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Portfolio tips */}
              <div>
                <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#A855F7", marginBottom: "12px", textTransform: "uppercase" }}>
                  🎯 Portfolio Tips
                </div>
                <div style={{ display: "grid", gap: "8px" }}>
                  {active.showcase.portfolio_tips.map((tip, i) => (
                    <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "10px 14px", background: "#0A0E14", borderRadius: "4px", border: "1px solid #A855F715" }}>
                      <span style={{ color: "#A855F7", flexShrink: 0, fontSize: "13px" }}>→</span>
                      <span style={{ fontSize: "12px", color: "#64748B", lineHeight: "1.6" }}>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Showcase Submission Area */}
              <div style={{ borderTop: "1px solid #1E293B", paddingTop: "24px", marginTop: "24px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "2px", color: active.color, marginBottom: "10px", textTransform: "uppercase" }}>🚀 Live Deployment Submission</div>
                <input 
                  type="text" 
                  placeholder="Paste your live deployment URL here..."
                  value={notes[`M${active.id}-Showcase-LiveURL`] || ""}
                  onChange={(e) => updateNote(`M${active.id}-Showcase-LiveURL`, e.target.value)}
                  style={{ width: "100%", padding: "12px 14px", background: "#0A0E14", border: "1px solid #1E293B", borderRadius: "4px", color: "#F1F5F9", fontFamily: "inherit", fontSize: "13px", marginBottom: "10px", boxSizing: "border-box" }}
                />
                <input 
                  type="text" 
                  placeholder="Paste your GitHub repo URL here..."
                  value={notes[`M${active.id}-Showcase-GitURL`] || ""}
                  onChange={(e) => updateNote(`M${active.id}-Showcase-GitURL`, e.target.value)}
                  style={{ width: "100%", padding: "12px 14px", background: "#0A0E14", border: "1px solid #1E293B", borderRadius: "4px", color: "#F1F5F9", fontFamily: "inherit", fontSize: "13px", marginBottom: "14px", boxSizing: "border-box" }}
                />
                <textarea 
                  placeholder="Post-mortem notes: What broke? Why? How to prevent it next time?..."
                  value={notes[`M${active.id}-Showcase-Notes`] || ""}
                  onChange={(e) => updateNote(`M${active.id}-Showcase-Notes`, e.target.value)}
                  style={{ width: "100%", padding: "12px 14px", background: "#0A0E14", border: "1px solid #1E293B", borderRadius: "4px", color: "#F1F5F9", fontFamily: "inherit", fontSize: "13px", minHeight: "120px", resize: "vertical", boxSizing: "border-box" }}
                />
              </div>

            </div>
          )}

          {/* RESOURCES */}
          {activeTab === "resources" && (
            <div style={{ padding: "26px" }}>
              <div style={{ fontSize: "10px", letterSpacing: "2px", color: "#475569", marginBottom: "14px", textTransform: "uppercase" }}>
                Curated Resources — in priority order
              </div>
              <div style={{ display: "grid", gap: "10px" }}>
                {active.resources.map((r, i) => (
                  <div key={i} style={{ padding: "14px 18px", border: `1px solid ${active.color}15`, borderRadius: "5px", background: "#0A0E14", display: "flex", gap: "14px", alignItems: "flex-start" }}>
                    <div style={{ fontSize: "18px", fontWeight: "900", color: `${active.color}30`, flexShrink: 0, minWidth: "24px", textAlign: "center", fontFamily: "'Georgia',serif" }}>
                      {i + 1}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "4px", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "14px", fontWeight: "700", color: "#E2E8F0" }}>{r.name}</span>
                        <span style={{ fontSize: "9px", padding: "2px 7px", border: `1px solid ${active.color}30`, borderRadius: "20px", color: active.color, letterSpacing: "1px", textTransform: "uppercase" }}>{r.type}</span>
                      </div>
                      <div style={{ fontSize: "12px", color: "#475569", marginBottom: "5px", lineHeight: "1.5" }}>{r.note}</div>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: "11px", color: active.color, opacity: 0.9, textDecoration: "underline", wordBreak: "break-all" }}>{r.url}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom: "28px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
            <span style={{ fontSize: "10px", letterSpacing: "2px", color: "#334155", textTransform: "uppercase" }}>Progress</span>
            <span style={{ fontSize: "11px", color: active.color }}>Month {activeMonth} of 6</span>
          </div>
          <div style={{ height: "3px", background: "#0F1923", borderRadius: "2px", overflow: "hidden", marginBottom: "10px" }}>
            <div style={{ height: "100%", width: `${(activeMonth / 6) * 100}%`, background: `linear-gradient(90deg,#00D4FF,${active.color})`, transition: "width 0.4s ease" }} />
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            {months.map((m) => (
              <div key={m.id} style={{ textAlign: "center", cursor: "pointer" }} onClick={() => handleMonth(m.id)}>
                <div style={{ fontSize: "14px", marginBottom: "2px", opacity: activeMonth >= m.id ? 1 : 0.25 }}>{m.icon}</div>
                <div style={{ fontSize: "9px", color: activeMonth === m.id ? m.color : "#1E2A35" }}>M{m.id}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio overview strip */}
        <div style={{ border: "1px solid #0F1923", borderRadius: "6px", overflow: "hidden", marginBottom: "20px" }}>
          <div style={{ padding: "14px 22px", borderBottom: "1px solid #0F1923", background: "#0A0E14" }}>
            <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#A855F7", marginBottom: "2px", textTransform: "uppercase" }}>6 Months · 6 Projects</div>
            <div style={{ fontSize: "14px", fontWeight: "800", color: "#E2E8F0", fontFamily: "'Georgia',serif" }}>🚀 Your Portfolio After 6 Months</div>
          </div>
          {months.map((m, i) => (
            <div key={i} onClick={() => { handleMonth(m.id); setActiveTab("showcase"); }}
              style={{ display: "flex", gap: "14px", padding: "13px 22px", alignItems: "flex-start", borderBottom: i < months.length - 1 ? "1px solid #0A0E14" : "none", cursor: "pointer", transition: "background 0.15s", background: activeMonth === m.id ? `${m.color}06` : "transparent" }}>
              <span style={{ fontSize: "16px", flexShrink: 0 }}>{m.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "13px", fontWeight: "700", color: "#E2E8F0" }}>{m.showcase.name}</span>
                  <span style={{ fontSize: "9px", padding: "2px 7px", border: `1px solid ${m.color}30`, borderRadius: "20px", color: m.color, textTransform: "uppercase", letterSpacing: "1px" }}>M{m.id}</span>
                </div>
                <div style={{ fontSize: "12px", color: "#475569", marginTop: "2px" }}>{m.showcase.tagline}</div>
              </div>
              <span style={{ fontSize: "12px", color: "#1E2A35" }}>→</span>
            </div>
          ))}
        </div>

        {/* Weekly Structure */}
        <div style={{ border: "1px solid #0F1923", borderRadius: "6px", overflow: "hidden", marginBottom: "20px" }}>
          <div style={{ padding: "14px 22px", borderBottom: "1px solid #0F1923", background: "#0A0E14" }}>
            <span style={{ fontSize: "10px", letterSpacing: "3px", color: "#FACC15", textTransform: "uppercase" }}>📅 Weekly Structure — every month</span>
          </div>
          {dailySchedule.map((d, i) => (
            <div key={i} style={{ display: "flex", gap: "20px", padding: "13px 22px", alignItems: "flex-start", borderBottom: i < dailySchedule.length - 1 ? "1px solid #0A0E14" : "none", background: i % 2 === 0 ? "#090C11" : "#0A0E14" }}>
              <span style={{ fontSize: "12px", color: "#FACC15", flexShrink: 0, minWidth: "80px", fontWeight: "700" }}>{d.time}</span>
              <span style={{ fontSize: "13px", color: "#64748B", lineHeight: "1.5" }}>{d.task}</span>
            </div>
          ))}
        </div>

        {/* System Habits */}
        <div style={{ border: "1px solid #0F1923", borderRadius: "6px", overflow: "hidden", marginBottom: "20px" }}>
          <div style={{ padding: "14px 22px", borderBottom: "1px solid #0F1923", background: "#0A0E14" }}>
            <div style={{ fontSize: "9px", letterSpacing: "3px", color: "#A855F7", textTransform: "uppercase", marginBottom: "2px" }}>Permanent Habits</div>
            <div style={{ fontSize: "14px", fontWeight: "800", color: "#E2E8F0", fontFamily: "'Georgia',serif" }}>🧠 Systems Thinking — Every Week</div>
          </div>
          {systemHabits.map((h, i) => (
            <div key={i} style={{ display: "flex", gap: "14px", padding: "13px 22px", alignItems: "flex-start", borderBottom: i < systemHabits.length - 1 ? "1px solid #0A0E14" : "none" }}>
              <span style={{ fontSize: "17px", flexShrink: 0 }}>{h.icon}</span>
              <span style={{ fontSize: "13px", color: "#64748B", lineHeight: "1.6" }}>{h.habit}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 20px", border: "1px solid #00D4FF15", borderRadius: "5px", background: "#00D4FF05" }}>
          <span style={{ color: "#00D4FF", fontSize: "11px", letterSpacing: "1px" }}>💡 THE RULE: </span>
          <span style={{ color: "#475569", fontSize: "13px" }}>
            Every month ends with a deployed, working project on GitHub. Courses without projects are expensive YouTube. 2 strong projects beat 10 certificates in every interview.
          </span>
        </div>

      </div>
    </div>
  );
}