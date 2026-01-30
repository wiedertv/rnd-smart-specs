# 🏭 R&D Smart Specs Manager (SAP CAP + GenAI)

![SAP CAP](https://img.shields.io/badge/SAP-CAP-blue?style=flat-square&logo=sap)
![Node.js](https://img.shields.io/badge/Node.js-LTS-green?style=flat-square&logo=node.js)
![GenAI](https://img.shields.io/badge/AI-Llama%203-orange?style=flat-square)

A robust Proof of Concept (PoC) demonstrating how to integrate **SAP Cloud Application Programming Model (CAP)** with **Generative AI** to automate the analysis of complex industrial specifications.

## 🎯 Project Overview

In high-stakes industrial R&D (e.g., Submarine Cable Manufacturing), reviewing technical specifications is time-consuming and prone to human error.

This microservice solves that problem by:
1.  **Ingesting** raw technical descriptions via an **OData V4 API**.
2.  **Processing** the text using a Large Language Model (**Llama 3.3**).
3.  **Enriching** the data with a calculated Risk Score, Category, and Technical Suggestions.
4.  **Persisting** structured insights into a SQL database for further analysis.

## 🛠️ Tech Stack & Architecture

* **Framework:** SAP Cloud Application Programming Model (Node.js)
* **API Standard:** OData V4 & REST
* **Database:** SQLite (Dev) / HANA (Ready for Prod)
* **AI Integration:** OpenAI SDK connecting to Groq (Llama-3.3-70b-versatile)
* **Architecture:** Hexagonal-inspired (Service Layer separation)

## 🚀 Key Features

* **Smart Data Enrichment:** Automatically converts unstructured text into structured JSON insights.
* **Direct Persistence Strategy:** Implements explicit column flattening to handle complex AI responses in SQL environments.
* **Enterprise Ready:** Built following SAP Best Practices (separation of concerns, environment variables, strict typing).

## ⚡ How to Run Locally

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/YOUR_USERNAME/rnd-smart-specs.git](https://github.com/YOUR_USERNAME/rnd-smart-specs.git)
    cd rnd-smart-specs
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment:**
    Create a `.env` file in the root directory:
    ```env
    OPENAI_API_KEY=your_api_key_here
    ```

4.  **Start the Server:**
    ```bash
    cds watch
    ```

5.  **Test the API:**
    Use the included `requests.http` file (requires REST Client extension) or Postman to send a POST request to `/odata/v4/rnd/generateInsight`.

## 📝 License
This project is licensed under the MIT License.