# Smart R&D Specs Manager (SAP CAP + GenAI)

A Proof of Concept (PoC) demonstrating how to integrate **SAP Cloud Application Programming Model (CAP)** with Generative AI to automate industrial specification analysis.

## 🚀 Features
- **SAP CAP (Node.js)** backend service.
- **OData V4** API exposure.
- **AI Integration**: Uses Llama 3.3 (via Groq) to analyze technical descriptions.
- **SQLite** persistence for rapid prototyping.

## 🛠️ Tech Stack
- Node.js (LTS)
- @sap/cds
- OpenAI SDK (connected to Groq)

## ⚡ How to Run
1. Clone the repo.
2. Install dependencies: `npm install`
3. Create a `.env` file with `OPENAI_API_KEY=your_groq_key`.
4. Run: `cds watch`