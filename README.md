# RiskSight — Quote Analysis Backend Service 🚀

A RESTful backend service built with **Node.js, Express, and TypeScript** that manages construction/project quote requests and integrates with a downstream **FastAPI** document-analysis service.
Built following a strict **Controller → Service → Repository** architecture to keep HTTP handling, business logic, and data access cleanly separated.

---

## ✨ Features

- **RESTful Quote Management** — full CRUD-style flow for creating quotes, fetching them, and updating their status.
- **FastAPI Integration Layer** — a dedicated service class that calls the external `/analyze` endpoint, persists the returned risk analysis, and returns a combined response (mocked with a simulated async delay where the live FastAPI service isn't available).
- **Strict Runtime Validation** — request payloads are validated with **Zod** before they ever reach the database (missing customer/project, negative `estimated_value`, invalid status enum, etc.).
- **Centralized Error Handling** — a global error middleware normalizes database errors, validation failures, "quote not found," and FastAPI/network failures into consistent JSON error responses.
- **Zero-Config Database Bootstrap** — SQLite tables (`QuoteRequest`, `AnalysisResult`) are created automatically on server start; no manual migration step needed.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (v18+) |
| Language | TypeScript |
| Web Framework | Express.js |
| Database | SQLite (`sqlite3` + `sqlite` wrapper) |
| Validation | Zod |
| HTTP Client | Axios (for the FastAPI call) |
| Tracing | UUID (request ID generation) |

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- npm

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YourUsername/Your-Repo-Name.git
cd Your-Repo-Name

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The server starts on **`http://localhost:3000`** and automatically creates a local `database.sqlite` file with the required tables on first run.

> **Note for reviewers:** A Postman collection (`postman_collection.json`) is included in the repo root for quick import and testing of all endpoints.

---

## 🗄️ Database Schema

**`QuoteRequest`**

| Field | Type | Notes |
|---|---|---|
| `id` | string/int | Primary key |
| `customer` | string | Required |
| `project` | string | Required |
| `status` | enum | `New` \| `In Review` \| `Needs Info` \| `Completed` |
| `estimated_value` | number | Must be ≥ 0 |
| `created_date` | datetime | Auto-set on creation |

**`AnalysisResult`**

| Field | Type | Notes |
|---|---|---|
| `quote_id` | string/int | Foreign key → `QuoteRequest.id` |
| `risk` | string | e.g. `Low` / `Medium` / `High` |
| `confidence` | number | 0–100 |
| `missing_items` | string[] | Stored as JSON-encoded text |
| `analyzed_at` | datetime | Set when analysis is run |

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/quotes` | Creates a new quote. Validates payload (`customer`, `project` required; `estimated_value` must be non-negative). |
| `GET` | `/quotes` | Returns all quotes. Supports `?page=`, `?limit=`, and `?search=` query params. |
| `GET` | `/quotes/:id` | Returns a specific quote along with its associated analysis result(s). |
| `POST` | `/quotes/:id/analyze` | Calls the FastAPI `/analyze` service, persists the returned risk analysis, and returns the combined quote + analysis response. |
| `PATCH` | `/quotes/:id/status` | Updates a quote's status. Restricted to: `New`, `In Review`, `Needs Info`, `Completed`. |

### Example — `POST /quotes/:id/analyze`

**FastAPI contract this endpoint integrates with:**

```json
// Request to FastAPI
{ "quote_id": "Q1001" }

// Response from FastAPI
{
  "risk": "Medium",
  "missing_items": ["Structural drawings", "Load requirements"],
  "confidence": 91
}
```

The backend looks up the quote, forwards the call, stores the result in `AnalysisResult`, and returns the merged quote + analysis payload to the client.

---

## 🛡️ Validation & Error Handling

**Validated on input:**
- Missing `customer` or `project`
- Negative `estimated_value`
- Invalid/unsupported `status` value

**Handled gracefully:**
- Quote not found → `404` with a clear message
- FastAPI service unavailable / timeout → `502`/`504` with a descriptive error, request is not left hanging indefinitely
- Malformed/invalid request body → `400` with field-level Zod error details
- Database failures → caught by the global error middleware, never leak raw stack traces to the client

---

## 🎯 Bonus Features Implemented

- **Pagination & Search** — `GET /quotes` filters and paginates results server-side using SQL `LIMIT`/`OFFSET` and a `search` match on customer/project.
- **Request ID Middleware** — generates a UUID per request and injects it as `x-request-id` on both the incoming request and outgoing response, for traceability.
- **Logging Middleware** — logs HTTP method, endpoint, status code, and response time (ms) for every request, tagged with its request ID.

---

## 🏗️ Project Structure

```
src/
├── controllers/      # HTTP request handlers
├── middleware/        # Zod validation, global error handler, request tracing, logging
├── models/             # TypeScript interfaces and types
├── repositories/    # SQLite database queries
├── routes/              # Express router definitions
├── services/           # Business logic + FastAPI integration
├── utils/                # DB initialization, shared Zod schemas
├── app.ts                # Express app configuration
└── server.ts            # Application entry point
```
