# AI-Powered Document Automation for Kochi Metro Rail

> **From Unstructured Documents to Actionable Railway Intelligence.**

A hackathon prototype for Kochi Metro Rail Limited (KMRL) that demonstrates how operational and administrative documents can be uploaded, understood, structured, routed, reviewed, and searched using an AI-assisted workflow.

## The problem

KMRL receives a large volume of engineering drawings, maintenance job cards, incident reports, vendor invoices, purchase orders, safety circulars, regulatory directives, and meeting records through email, scans, shared drives, and messaging applications. Many of these documents are in English, Malayalam, or both.

Today, station controllers, engineers, finance teams, and managers can spend hours reading documents to find the few details relevant to them. Critical updates may remain within one department, regulatory deadlines can be missed, and historical operational knowledge is difficult to retrieve when staff change roles. In a metro system, delayed information can affect safety, maintenance planning, and passenger service.

## Solution

This platform turns incoming railway documents into usable operational intelligence. A document is uploaded, passed through an AI processing pipeline, classified, and converted into structured information. The system then recommends the responsible department and workflow, retains a human approval step, and makes processed knowledge discoverable through natural-language search.

**Workflow:**

`Upload → OCR / text extraction → AI understanding → classification → information extraction → validation → summary → routing → search`

## Prototype highlights

- Enterprise dashboard with document volume, processing activity, category distribution, and recent documents
- Native file selection and drag-and-drop document upload
- Built-in KMRL maintenance-report sample for a complete no-setup demo
- Realistic staged AI-processing timeline with OCR, classification, extraction, validation, and routing steps
- AI analysis screen with document preview, confidence scores, extracted fields, summary, insights, and routing recommendation
- Human-in-the-loop review queue with realistic low-confidence documents and approve/reject actions
- Semantic-style AI document search with filters and mock contextual answers
- Analytics dashboard covering automation impact, throughput, accuracy, and time saved
- Floating KMRL AI Assistant for asking questions about the demo dataset
- Friendly invalid-file and oversized-file handling

## Demo document

The default walkthrough uses a synthetic KMRL maintenance report for **Escalator ES-ALV-03** at **Aluva Metro Station**. The report demonstrates a high-priority intermittent escalator failure, abnormal drive-motor vibration, possible bearing wear, recommended action, department routing, and mandatory human validation.

All sample content is demonstration data only and does not represent confidential KMRL information.

## Presentation flow

1. Open the dashboard and introduce the centralised KMRL document workspace.
2. Select **Upload document**, then choose the built-in sample report or browse for a supported file.
3. Run the staged AI-processing workflow.
4. Open the analysis page to show maintenance-report classification and confidence.
5. Review extracted fields, AI summary, operational insights, and the maintenance routing recommendation.
6. Route the document to Maintenance & Engineering and approve it through human validation.
7. Open **AI Search** and ask: `Show high-priority maintenance issues at Aluva Station.`
8. Show the matching escalator report and AI-generated answer.

## Current technology

The current hackathon prototype is a responsive, client-side web application built with:

- **Next.js 15** and **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** icons
- Local mock data and browser state for a self-contained demonstration

### Planned production architecture

The following components describe the intended production integration, not services included in this front-end prototype:

- **Backend:** Python / FastAPI
- **Database:** PostgreSQL for document metadata and ChromaDB for vector search
- **OCR:** Tesseract OCR with English and Malayalam language packs
- **AI / NLP:** LLM-based summarisation and classification; Sentence Transformers embeddings
- **Background jobs:** Celery and Redis
- **Security:** JWT authentication, role-based access control, audit trails, and approval workflows
- **Integrations:** Email inbox intake and document-management connectors

## Run locally

### Prerequisites

- Node.js 20.9 or later
- npm 10 or later

### Installation

```bash
git clone https://github.com/vasanth-1208/kmrl-intelligent-document-automation.git
cd kmrl-intelligent-document-automation
npm install
npm run dev
```

Open [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

### Useful routes

| Route | Purpose |
| --- | --- |
| `/dashboard` | Operations overview and recent documents |
| `/upload` | Document upload and sample-document entry point |
| `/documents` | Searchable document repository |
| `/documents/MR-2026-0819-004/processing` | AI processing timeline |
| `/documents/MR-2026-0819-004` | AI analysis and approval workspace |
| `/search` | AI-powered document search |
| `/review` | Human validation queue |
| `/analytics` | Processing and automation analytics |

## Supported demo document types

- Maintenance reports
- Inspection reports
- Invoices
- Contracts
- Work orders
- Safety / incident reports

The upload UI accepts **PDF, PNG, JPG, JPEG, and DOCX** files up to 20 MB. This prototype preserves the chosen file name and runs the sample AI workflow; real file storage, OCR, and model calls are the planned next integration steps.

## Team

| Name | Roll Number | Responsibility |
| --- | --- | --- |
| VASANTHARAJ M | 7376241CS453 | Backend and AI pipeline |
| BALAKUMAR V | 7376241CS445 | Frontend |
| SHOBIKA P | 7376241CS388 | OCR and Malayalam text processing |
| SELVASOBIKA M | 7376241CS376 | Database and search |
| POOVARASAN K | 7376251CS334 | UI design and documentation |
| MAAJITH K | 7376251CS274 | Testing and deployment |

## Trust and prototype note

The interface visibly represents secure handling, role-based access, audit trails, human approval, and AI confidence scoring. These are demo workflow concepts in the current frontend. They must be backed by authentication, encrypted storage, authorisation rules, logging, and validated AI services before use with real KMRL documents.

