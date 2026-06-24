# RAG Knowledge Assistant

A Retrieval-Augmented Generation (RAG) based Knowledge Assistant built with Node.js, TypeScript, OpenAI, LangChain, and Qdrant.

## Architecture

### Document Ingestion Flow

```text
Upload PDF
    ↓
PDFLoader
    ↓
Text Splitter
    ↓
OpenAI Embeddings
    ↓
Qdrant Vector Database
```

### Question Answering Flow

```text
User Question
      ↓
Generate Query Embedding
      ↓
Search Qdrant
      ↓
Get Relevant Chunks
      ↓
Send Context + Question to LLM
      ↓
Answer
```

---

## API Endpoints

### Base URL

```text
http://localhost:3000/api/
```

### Upload Document

Upload a PDF and automatically generate embeddings stored in Qdrant.

**Endpoint**

```http
POST /upload
```

**Content-Type**

```text
multipart/form-data
```

**Request**

| Field | Type     | Required |
| ----- | -------- | -------- |
| file  | PDF File | Yes      |

**Response**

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

### Ask Question

Ask questions against uploaded documents using RAG.

**Endpoint**

```http
POST /chat
```

**Request**

```json
{
  "question": "Where Not to Use Node.js?"
}
```

**Response**

```json
"success": true,
  "data": {
    "answer": "It is not advisable to use Node.js for CPU intensive applications",
    "confidence": "LOW",
    "sources": []
  }
```

---

### Future Endpoints

#### Stream Response

```http
POST /chat/stream
```

Provides token-by-token streaming responses.

Status: 🚧 Planned

---

#### Chat History

```http
GET /chat/history/:sessionId
```

Retrieve previous conversations.

Status: 🚧 Planned

---

#### Ingest Website

```http
POST /upload/website
```

Request:

```json
{
  "url": "https://example.com"
}
```

Extract website content, generate embeddings, and store in Qdrant.

Status: 🚧 Planned

---

#### List Uploaded Documents

```http
GET /upload/documents
```

Retrieve indexed documents.

Status: 🚧 Planned

---

#### Delete Document

```http
DELETE /upload/:documentId
```

Remove document embeddings from Qdrant.

Status: 🚧 Planned

---

## API Structure

```text
/api
├── /upload
│   ├── POST /
│   ├── GET /documents             (planned)
│   ├── POST /website              (planned)
│   └── DELETE /:documentId        (planned)
│
└── /chat
    ├── POST /ask
    ├── POST /stream               (planned)
    └── GET /history/:sessionId    (planned)
```

---

## Current Features (Completed)

### Phase 1 - Document Ingestion ✅

- PDF upload using Multer
- File storage in local filesystem
- PDF text extraction using PDFLoader
- Document chunking using RecursiveCharacterTextSplitter
- Metadata enrichment
- OpenAI Embedding generation
- Vector storage in Qdrant
- Collection management

### Phase 2 - RAG Search & Retrieval ✅

- Query embedding generation
- Semantic search in Qdrant
- Top-K document retrieval
- Context construction
- LLM-based answer generation
- Retrieval pipeline implementation

### Current Tech Stack

- Node.js
- TypeScript
- Express.js
- LangChain
- OpenAI
- Qdrant
- Multer

---

## Upcoming Features

### Phase 3 - Conversational Experience 🚧

- Streaming AI responses
- Typing indicator support
- Chat session management
- Follow-up question support
- Conversation context handling

### Phase 4 - Source Attribution 🚧

- Source citations in responses
- Page number references
- Confidence scores
- Retrieved chunk visibility
- Reference highlighting

Example:

```json
{
  "answer": "Employees are entitled to 12 casual leaves per year.",
  "sources": [
    {
      "file": "employee-handbook.pdf",
      "page": 8
    }
  ]
}
```

### Phase 5 - Website Knowledge Base 🚧

- Website URL ingestion
- Web page crawling
- HTML content extraction
- Sitemap processing
- Automatic embedding generation
- Unified search across PDFs and websites

Architecture:

```text
Website URL
     ↓
Web Loader
     ↓
HTML Extraction
     ↓
Chunking
     ↓
Embeddings
     ↓
Qdrant
```

### Phase 6 - Persistent Chat History 🚧

- PostgreSQL integration
- User conversations
- Session tracking
- Chat history retrieval
- Conversation analytics

Database Tables:

- users
- chat_sessions
- chat_messages
- uploaded_documents

### Phase 7 - Advanced RAG 🚧

- Hybrid Search (Keyword + Vector)
- Metadata filtering
- Multi-document retrieval
- Re-ranking
- Context compression
- Multi-tenant knowledge bases

## Future Enhancements

- OCR support for scanned PDFs
- DOCX ingestion
- Excel ingestion
- Audio transcription
- Image understanding
- Multi-language support
- Agentic workflows
- Knowledge graph integration

---

## Project Status

| Phase                   | Status       |
| ----------------------- | ------------ |
| PDF Upload              | ✅ Completed |
| PDF Chunking            | ✅ Completed |
| Embedding Generation    | ✅ Completed |
| Qdrant Integration      | ✅ Completed |
| Semantic Search         | ✅ Completed |
| RAG Question Answering  | ✅ Completed |
| Streaming Responses     | 🚧 Planned   |
| Source Citations        | 🚧 Planned   |
| Website Ingestion       | 🚧 Planned   |
| PostgreSQL Chat History | 🚧 Planned   |
| Authentication          | 🚧 Planned   |

```

```
