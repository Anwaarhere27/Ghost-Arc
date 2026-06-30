# 👻 Ghost Arc

> **AI-Powered Software Architecture Designer**
>
> Design, visualize, review, and evolve production-grade software architectures using AI.

---

# 🚀 Overview

Ghost Arc is an AI-powered architecture planning platform that helps software engineers, solution architects, AI engineers, and technical leaders design scalable software systems.

Instead of manually creating architecture diagrams, users describe their system in natural language and Ghost Arc automatically:

- Generates architecture diagrams
- Places components on an interactive canvas
- Connects services intelligently
- Reviews the architecture
- Suggests improvements
- Allows iterative refinement using AI

Ghost Arc aims to become the **Cursor for Software Architecture**.

---

# ✨ Features

## 🧠 AI Architecture Generation

Generate production-ready architectures using natural language.

Example:

> Design a scalable RAG platform for enterprise documents.

Ghost Arc automatically generates:

- APIs
- Databases
- AI services
- Workers
- Queues
- Authentication
- Monitoring
- Storage
- Retrieval Pipelines
- etc.

---

## 🎨 Interactive Canvas

Built with React Flow.

Features:

- Drag & Drop
- Zoom
- Pan
- MiniMap
- Node Inspector
- Fit View
- Smart Layout
- PNG Export

---

## ➕ Append Mode

Instead of regenerating everything, AI can extend existing architectures.

Example:

> Add Redis Cache

or

> Add a mobile application

Ghost Arc intelligently appends the new components.

---

## 🔄 Replace Mode

Generate an entirely new architecture while clearing the previous canvas.

---

## 🧠 Streaming AI

Architecture generation is streamed in real time.

Users can watch the AI think while nodes appear on the canvas.

---

## ⭐ AI Architecture Review

Every generated architecture can be reviewed by AI.

The reviewer evaluates:

- Overall Score
- Strengths
- Missing Components
- Risks
- Recommendations

Example:

```
Score: 9.3 / 10

Strengths
✓ Modular architecture
✓ Good separation of concerns

Missing
⚠ Monitoring
⚠ Disaster Recovery

Risks
⚠ Single Point of Failure

Recommendations
💡 Add Prometheus
💡 Add Redis Cache
```

---

## 💾 Autosave

Canvas changes are automatically saved.

---

## ↩ Undo / Redo

Supports history management.

---

## 📷 Export PNG

Export architecture diagrams as PNG images.

---

# 🛠 Tech Stack

## Frontend

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- React Flow

---

## Backend

- Next.js API Routes

---

## AI

- Groq API
- Llama 3.3 70B

---

## Validation

- Zod

---

## Diagram Engine

- React Flow

---

## Image Export

- html-to-image

---

# 📂 Project Structure

```
ghost-arc
│
├── apps
│   └── web
│       ├── src
│       │
│       ├── app
│       │   └── api
│       │       ├── ai
│       │       │   ├── architect
│       │       │   └── review
│       │
│       ├── features
│       │   ├── ai
│       │   ├── canvas
│       │   └── projects
│       │
│       └── components
│
├── packages
│   └── shared
│
└── prisma
```

---

# 🧠 AI Workflow

```
User Prompt
      │
      ▼
AI Architect
      │
      ▼
Streaming Events
      │
      ▼
Canvas Rendering
      │
      ▼
Auto Fit View
      │
      ▼
AI Architecture Review
      │
      ▼
Suggestions
```

---

# Architecture Generation Flow

```
User Prompt

↓

Groq LLM

↓

JSON Event Stream

↓

CREATE_NODE

↓

CREATE_EDGE

↓

React Flow Canvas

↓

Architecture Review
```

---

# Current Features

- ✅ Project Management
- ✅ Canvas Editor
- ✅ Node Library
- ✅ Node Inspector
- ✅ Undo / Redo
- ✅ Autosave
- ✅ PNG Export
- ✅ AI Architect
- ✅ Streaming Architecture Generation
- ✅ Replace Mode
- ✅ Append Mode
- ✅ Intelligent Prompting
- ✅ Architecture Review
- ✅ Review Again

---

# Roadmap

## Phase 7

### Exports

- Mermaid
- PlantUML
- Draw.io
- PDF
- SVG

---

### Documentation

Generate:

- Architecture Documentation
- API Documentation
- ADRs
- README
- Deployment Guides

---

## Phase 8

### Collaboration

- Multi-user editing
- Presence
- Comments
- Shared projects

---

## Phase 9

### Infrastructure Generation

Generate:

- Terraform
- Kubernetes
- Helm Charts
- Docker Compose

---

## Phase 10

### Production

- Authentication
- Organizations
- Billing
- Team Management
- Cloud Deployment

---

# Example Prompt

```
You are a Principal Software Architect.

Design a production-ready enterprise RAG platform.

Requirements:

- SharePoint
- Confluence
- PDFs
- OCR
- Apache Tika
- Metadata Extraction
- Chunking
- Embeddings
- Qdrant
- Hybrid Retrieval
- LangGraph
- PostgreSQL
- Redis
- Kubernetes
- Monitoring
- CI/CD
```

Ghost Arc automatically generates the complete architecture.

---

# Installation

Clone the repository.

```bash
git clone https://github.com/YOUR_USERNAME/ghost-arc.git
```

Install dependencies.

```bash
pnpm install
```

Create an environment file.

```
.env
```

Add:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
```

Run the development server.

```bash
pnpm dev
```

Open:

```
http://localhost:3000
```

---

# Development

Type checking

```bash
pnpm typecheck
```

Lint

```bash
pnpm lint
```

Build

```bash
pnpm build
```

---

# Vision

Ghost Arc is evolving into a complete AI architecture platform.

Future capabilities include:

- AI Architecture Chat
- Architecture Versioning
- Infrastructure Generation
- Cost Estimation
- Security Analysis
- Cloud-Specific Architectures
- Multi-Agent Architecture Design
- Enterprise Collaboration

The long-term goal is to make Ghost Arc the fastest way to go from an idea to a production-ready software architecture.

---

# Author

Built with ❤️ using:

- Next.js
- React Flow
- Groq
- TypeScript
- Tailwind CSS