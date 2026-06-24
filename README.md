# RAG Knowledge Assistant

A Retrieval-Augmented Generation (RAG) based Knowledge Assistant built with Node.js, TypeScript, Express.js, LangChain, OpenAI, Qdrant, and MongoDB.

The application allows users to upload PDFs, ingest website content, ask questions using RAG, and maintain conversational chat sessions with persistent chat history.

---

# Architecture

## Knowledge Ingestion Flow

```text
PDF / Website URL
        ↓
Loader (PDFLoader / Website Loader)
        ↓
Text Splitter
        ↓
OpenAI Embeddings
        ↓
Qdrant Vector Database
```

## Conversational RAG Flow

```text
User Question
      ↓
Load Chat History
      ↓
Generate Query Embedding
      ↓
Search Qdrant
      ↓
Retrieve Relevant Chunks
      ↓
Build Context
      ↓
Prompt Template
      ↓
OpenAI LLM
      ↓
Structured Response
      ↓
Store Chat History
```

---

# Features

## Knowledge Ingestion

- PDF Upload
- PDF Parsing using PDFLoader
- Website Ingestion
- Recursive Character Text Splitting
- Metadata Enrichment
- OpenAI Embeddings
- Qdrant Vector Storage

## Retrieval-Augmented Generation (RAG)

- Semantic Search
- Top-K Retrieval
- Context Construction
- Prompt Templates
- Structured Responses
- Confidence Scoring

## Conversational AI

- MongoDB Chat Sessions
- Chat History Persistence
- Session-Based Conversations
- Follow-Up Question Support
- Context-Aware Responses

---

# Tech Stack

## Backend

- Node.js
- TypeScript
- Express.js

## AI & RAG

- OpenAI
- LangChain
- Qdrant

## Databases

- MongoDB (Chat Sessions & Chat History)
- Qdrant (Vector Storage)

## File Processing

- Multer
- PDFLoader
- RecursiveCharacterTextSplitter
- Website Loaders

---

# API Endpoints

## Base URL

```text
http://localhost:3000/api
```

---

# Upload APIs

## Upload PDF

Uploads a PDF and automatically generates embeddings stored in Qdrant.

### Endpoint

```http
POST /upload
```

### Content Type

```text
multipart/form-data
```

### Request

| Field | Type | Required |
|---------|---------|---------|
| file | PDF File | Yes |

### Response

```json
{
  "success": true,
  "data": {
    "fileName": "1719847612345-policy.pdf",
    "originalName": "policy.pdf",
    "url": "/public/uploads/1719847612345-policy.pdf",
    "size": 102400
  }
}
```

---

## Ingest Website

Extract website content and store embeddings in Qdrant.

### Endpoint

```http
POST /upload/website
```

### Request

```json
{
  "url": "https://example.com"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "url": "https://example.com",
    "totalChunks": 24
  }
}
```

---

# Chat APIs

## Ask Question

Ask questions against uploaded PDFs and websites.

### Endpoint

```http
POST /chat
```

### Request

```json
{
  "sessionId": "685a0d87f2a3c6d1a2345678",
  "question": "Where should Node.js not be used?"
}
```

### Response

```json
{
  "success": true,
  "data": {
    "answer": "Node.js is generally not recommended for CPU intensive workloads.",
    "confidence": "HIGH",
    "sources": []
  }
}
```

---

## Create Chat Session

### Endpoint

```http
POST /chat/session
```

### Response

```json
{
  "success": true,
  "data": {
    "_id": "685a0d87f2a3c6d1a2345678",
    "title": "New Chat"
  }
}
```

---

## Get All Sessions

### Endpoint

```http
GET /chat/sessions
```

### Response

```json
{
  "success": true,
  "data": []
}
```

---

## Get Session Messages

### Endpoint

```http
GET /chat/session/:sessionId
```

### Response

```json
{
  "success": true,
  "data": [
    {
      "role": "user",
      "content": "What is RAG?"
    },
    {
      "role": "assistant",
      "content": "RAG stands for Retrieval-Augmented Generation."
    }
  ]
}
```

---

# API Structure

```text
/api
│
├── /upload
│   ├── POST /
│   ├── POST /website
│   ├── GET /documents              (planned)
│   └── DELETE /:documentId         (planned)
│
└── /chat
    ├── POST /
    ├── POST /session
    ├── GET /sessions
    ├── GET /session/:sessionId
    └── POST /stream                (planned)
```

---

# Database Architecture

## MongoDB

### chat_sessions

```json
{
  "_id": "ObjectId",
  "title": "RAG Basics",
  "createdAt": "2026-06-24T10:00:00Z",
  "updatedAt": "2026-06-24T10:00:00Z"
}
```

### chat_messages

```json
{
  "_id": "ObjectId",
  "sessionId": "ObjectId",
  "role": "user",
  "content": "What is RAG?",
  "createdAt": "2026-06-24T10:00:00Z"
}
```

---

## Qdrant

### Stored Payload

```json
{
  "text": "RAG combines retrieval and generation...",
  "source": "rag-guide.pdf",
  "sourceType": "pdf",
  "page": 5,
  "chunkId": 10
}
```

### Website Payload

```json
{
  "text": "LangChain provides tools for building LLM applications...",
  "source": "https://example.com",
  "sourceType": "website",
  "chunkId": 4
}
```

---

# Current Features (Completed)

## Phase 1 - Knowledge Ingestion ✅

- PDF Upload using Multer
- PDF Parsing using PDFLoader
- Website Ingestion
- Text Chunking
- Metadata Enrichment
- OpenAI Embeddings
- Qdrant Storage

---

## Phase 2 - RAG Retrieval & QA ✅

- Query Embeddings
- Semantic Search
- Top-K Retrieval
- Context Construction
- Prompt Templates
- Structured Responses
- Confidence Scoring

---

## Phase 3 - Conversational RAG ✅

- MongoDB Integration
- Chat Sessions
- Chat History
- Session-Based Conversations
- Follow-Up Questions
- Context-Aware Conversations

---

# Upcoming Features

## Phase 4 - Streaming Responses 🚧

- Server-Sent Events (SSE)
- Token-by-Token Streaming
- Real-Time Responses

---

## Phase 5 - Advanced RAG 🚧

- Query Rewriting
- History-Aware Retrieval
- Hybrid Search
- Metadata Filtering
- Re-Ranking
- Context Compression

---

## Phase 6 - Knowledge Base Management 🚧

- Multiple Knowledge Bases
- Knowledge Base Selection
- Document Management
- Document Deletion

---

## Phase 7 - Authentication 🚧

- JWT Authentication
- User-Specific Sessions
- User Knowledge Bases

---

# Future Enhancements

- OCR for Scanned PDFs
- DOCX Ingestion
- Excel Ingestion
- Audio Transcription
- Image Understanding
- Multi-Language Support
- Agentic Workflows
- Knowledge Graph Integration
- Multi-Modal RAG

---

# Project Status

| Feature | Status |
|----------|----------|
| PDF Upload | ✅ Completed |
| PDF Chunking | ✅ Completed |
| OpenAI Embeddings | ✅ Completed |
| Qdrant Integration | ✅ Completed |
| Semantic Search | ✅ Completed |
| RAG Question Answering | ✅ Completed |
| Structured Responses | ✅ Completed |
| Website Ingestion | ✅ Completed |
| Unified Retrieval | ✅ Completed |
| MongoDB Chat Sessions | ✅ Completed |
| Chat History | ✅ Completed |
| Context-Aware Conversations | ✅ Completed |
| Streaming Responses | 🚧 Planned |
| Query Rewriting | 🚧 Planned |
| Hybrid Search | 🚧 Planned |
| Multiple Knowledge Bases | 🚧 Planned |
| Authentication | 🚧 Planned |

---

# Local Development

## Install Dependencies

```bash
npm install
```

## Start MongoDB

```bash
docker compose up -d
```

## Start Qdrant

```bash
docker run -p 6333:6333 qdrant/qdrant
```

## Run Application

```bash
npm run dev
```

## Swagger Documentation

```text
http://localhost:3000/api-docs
```