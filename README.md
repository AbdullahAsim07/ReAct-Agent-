<!-- ====================================================== -->
<!--                  REACT AI AGENT                       -->
<!-- ====================================================== -->

<div align="center">

# ⚡ ReAct AI Agent

### Intelligent Reasoning • Tool Execution • AI Orchestration

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=700&size=22&duration=3000&pause=900&color=00D9FF&center=true&vCenter=true&width=800&lines=Think.+Reason.+Act.+Observe.;An+AI+Agent+Powered+by+LangGraph;LLM+Reasoning+%2B+External+Tool+Integration;From+User+Intent+to+Intelligent+Action" alt="ReAct AI Agent animated introduction" />

<br/>

[![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org/)
[![LangGraph](https://img.shields.io/badge/LangGraph-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)](https://www.langchain.com/langgraph)
[![Groq](https://img.shields.io/badge/Groq-000000?style=for-the-badge&logo=groq&logoColor=white)](https://groq.com/)
[![Tavily](https://img.shields.io/badge/Tavily-00A67E?style=for-the-badge&logoColor=white)](https://tavily.com/)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docker.com/)

<br/>

**[Live AI Agent](https://re-act-agent.vercel.app/) · [Backend API](https://react-agent-awlg.onrender.com) · [API Documentation](https://react-agent-awlg.onrender.com/docs)**

<br/>

<img src="https://img.shields.io/badge/Architecture-ReAct%20Agent-00D9FF?style=flat-square" />
<img src="https://img.shields.io/badge/LLM-Groq-111111?style=flat-square" />
<img src="https://img.shields.io/badge/Orchestration-LangGraph-1C3C3C?style=flat-square" />

</div>

---

## 🧠 What Is ReAct AI Agent?

**ReAct AI Agent** is an intelligent, tool-using AI agent built on the **Reasoning and Acting (ReAct)** paradigm.

It is designed to go beyond conventional prompt-and-response interactions. Instead of simply generating an answer, the agent can reason about a user's request, determine whether an external tool is needed, execute an action, observe the result, and use that information to formulate its response.

The system uses:

- **LangGraph** — orchestrating the agent's reasoning and execution workflow.
- **Groq** — providing large language model inference.
- **Tavily** — enabling external web search.
- **FastAPI** — exposing the agent through backend API endpoints.
- **Next.js and React** — providing the frontend experience.

The result is a full-stack AI agent system connecting LLM reasoning, external tools, backend services, and a user-facing interface.

## 🎯 Core Capabilities

| Capability | Description |
|---|---|
| 🧠 AI Reasoning | Evaluates user requests and determines the next action |
| ⚡ Agent Execution | Follows a structured reasoning-and-action workflow |
| 🔎 Web Search | Uses Tavily to retrieve relevant external search information |
| 🔗 Tool Integration | Connects the language model with external capabilities |
| 🔄 Iterative Workflow | Uses observations to continue the agent's reasoning |
| 💬 Intelligent Responses | Generates responses using the available context |
| 🌐 Full-Stack Interface | Connects a Next.js frontend with a FastAPI backend |

---

## ⚙️ How ReAct Works

The ReAct architecture combines two important concepts:

- **Reasoning:** The model evaluates the user's intent and decides what should happen next.
- **Acting:** The agent executes an appropriate tool when the task requires one.

### The Agent Execution Cycle

<div align="center">

```mermaid
flowchart TD
    A(["👤 User Input"]) --> B["🧠 Reasoning"]
    B --> C{"Tool Required?"}
    C -->|Yes| D["⚡ Select Tool"]
    D --> E["🔎 Execute Action"]
    E --> F["📥 Observe Result"]
    F --> B
    C -->|No| G["💬 Generate Response"]
    G --> H(["✅ Response to User"])
```

</div>

### Execution Stages

1. **User Input:** The agent receives a natural-language request.
2. **Reasoning:** The language model evaluates the request.
3. **Tool Selection:** The agent determines whether a connected tool is necessary.
4. **Action:** The selected tool is executed.
5. **Observation:** The tool result is returned to the agent.
6. **Response:** The agent uses the available information to generate its final answer.

The reasoning and tool-execution cycle can repeat when additional information is required.

---

## 🏗️ System Architecture

The project separates the presentation layer from the AI execution layer.

```mermaid
flowchart TB
    USER(["👤 User"])

    subgraph FRONTEND["FRONTEND — VERCEL"]
        NEXT["Next.js Application"]
        REACT["React Interface"]
        NEXT --- REACT
    end

    subgraph BACKEND["BACKEND — RENDER"]
        API["FastAPI Backend"]
        GRAPH["LangGraph ReAct Agent"]
        GROQ["Groq LLM"]
        TAVILY["Tavily Search"]
    end

    USER --> NEXT
    NEXT <-->|HTTP API Requests| API
    API --> GRAPH
    GRAPH <--> GROQ
    GRAPH <--> TAVILY
    GRAPH --> API
    API --> NEXT
```

### Architecture Breakdown

**Frontend Layer — Next.js**

Responsible for the user-facing experience and communication with the backend API.

**API Layer — FastAPI**

Receives frontend requests, coordinates backend operations, and provides API endpoints for the agent.

**Agent Orchestration Layer — LangGraph**

Manages the ReAct workflow and interactions between the language model and connected tools.

**Intelligence Layer — Groq**

Provides the LLM inference used for reasoning and response generation.

**External Tool Layer — Tavily**

Provides web-search functionality when the agent needs external information.

---

## 🧩 Technical Engineering & Complexity

This project involves several interconnected engineering challenges. Its complexity comes from coordinating an LLM, an agent workflow, external tools, an API service, and a separately deployed frontend.

### 01 — Agent Orchestration

The agent must coordinate reasoning and actions instead of following a simple fixed-response pattern.

Key engineering concerns:

- Managing the agent execution flow.
- Connecting model decisions with tool execution.
- Passing tool observations back into the workflow.
- Determining when to continue reasoning and when to respond.

### 02 — LLM Integration

Groq provides the model inference layer.

Key engineering concerns:

- Configuring provider credentials.
- Handling model requests and responses.
- Managing provider availability and errors.
- Connecting model output with the agent workflow.

### 03 — External Tool Integration

Tavily extends the agent with web-search functionality.

Key engineering concerns:

- Connecting external search capabilities.
- Handling search requests and returned results.
- Making tool results available to the agent.
- Accounting for external service failures.

### 04 — Backend API Engineering

FastAPI provides the communication layer between the frontend and agent.

Key engineering concerns:

- Request and response handling.
- API endpoint organization.
- Backend service configuration.
- API documentation through Swagger UI.

### 05 — Full-Stack Integration

The frontend and backend operate as separate applications.

Key engineering concerns:

- Production API configuration.
- Frontend-to-backend communication.
- CORS and allowed origins.
- Local versus production environments.
- Consistent service connectivity.

### 06 — Containerization & Deployment

Docker packages the backend application, while Render and Vercel host the backend and frontend independently.

Key engineering concerns:

- Docker image construction.
- Dependency installation.
- Runtime configuration.
- Environment-variable management.
- Cloud deployment and service availability.

---

## 🛠️ Technology Ecosystem

<div align="center">

### Artificial Intelligence & Agent Engineering

<a href="https://www.langchain.com/langgraph"><img src="https://img.shields.io/badge/LangGraph-Agent%20Orchestration-1C3C3C?style=for-the-badge&logo=langchain" /></a>
<a href="https://groq.com/"><img src="https://img.shields.io/badge/Groq-LLM%20Inference-000000?style=for-the-badge" /></a>
<a href="https://tavily.com/"><img src="https://img.shields.io/badge/Tavily-Web%20Search-00A67E?style=for-the-badge" /></a>

### Backend Engineering

<a href="https://python.org/"><img src="https://skillicons.dev/icons?i=python" height="48" /></a>
<a href="https://fastapi.tiangolo.com/"><img src="https://skillicons.dev/icons?i=fastapi" height="48" /></a>

### Frontend Engineering

<a href="https://nextjs.org/"><img src="https://skillicons.dev/icons?i=nextjs" height="48" /></a>
<a href="https://react.dev/"><img src="https://skillicons.dev/icons?i=react" height="48" /></a>
<a href="https://www.typescriptlang.org/"><img src="https://skillicons.dev/icons?i=typescript" height="48" /></a>

### DevOps & Deployment

<a href="https://docker.com/"><img src="https://skillicons.dev/icons?i=docker" height="48" /></a>
<a href="https://vercel.com/"><img src="https://skillicons.dev/icons?i=vercel" height="48" /></a>
<a href="https://render.com/"><img src="https://skillicons.dev/icons?i=render" height="48" /></a>
<a href="https://git-scm.com/"><img src="https://skillicons.dev/icons?i=git" height="48" /></a>
<a href="https://github.com/"><img src="https://skillicons.dev/icons?i=github" height="48" /></a>

</div>

---

## 📁 Project Structure

```text
ReAct-Agent/
│
├── Backend/
│   ├── main.py
│   ├── requirements.txt
│   ├── Dockerfile
│   ├── .dockerignore
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Local Setup

### Prerequisites

- Python 3.11+
- Node.js and npm
- Git
- Docker (optional)
- Groq API key
- Tavily API key

### 1. Clone the Repository

```bash
git clone https://github.com/AbdullahAsim07/ReAct-Agent-.git
cd ReAct-Agent-
```

### 2. Configure the Backend

```bash
cd Backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the `Backend` directory:

```env
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
```

**Important:** Keep API credentials private. Never upload `.env` files to GitHub.

### 4. Run the Backend

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Backend:

`http://127.0.0.1:8000`

Swagger API Documentation:

`http://127.0.0.1:8000/docs`

### 5. Run the Frontend

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend:

`https://re-act-agent.vercel.app/`

---

## 🐳 Docker Configuration

The backend includes a Dockerfile for containerization.

Build the backend image from the `Backend` directory:

```bash
docker build -t react-agent-backend .
```

Run the container:

```bash
docker run -d --name react-agent-api -p 8000:8000 --env-file .env react-agent-backend
```

View container logs:

```bash
docker logs react-agent-api
```

---

## 🌍 Deployment

The application uses separate deployment environments for frontend and backend services.

| Component | Platform | Deployment |
|---|---|---|
| Frontend | Vercel | Next.js application |
| Backend | Render | Docker-based FastAPI service |
| API Documentation | Render | FastAPI Swagger UI |

**Live Backend:** https://react-agent-awlg.onrender.com

**API Documentation:** https://react-agent-awlg.onrender.com/docs

**Live Frontend:** Replace https://re-act-agent.vercel.app/ with the actual Vercel deployment URL.

---

## 🔐 Security & Configuration

The project uses environment-based configuration for external service credentials.

Important deployment considerations:

- Keep provider API keys outside source control.
- Use environment variables for production credentials.
- Configure CORS for the intended frontend origin.
- Use HTTPS for production service communication.
- Monitor external API availability and failures.

---

## 🚧 Future Engineering Roadmap

Potential directions for extending the agent:

- [ ] Advanced multi-tool workflows.
- [ ] Persistent conversation history.
- [ ] Agent memory and contextual retrieval.
- [ ] Streaming agent responses.
- [ ] Advanced error handling and retry mechanisms.
- [ ] Execution tracing and observability.
- [ ] Automated testing and CI/CD integration.
- [ ] Additional external tool integrations.

---

## 👨‍💻 Developer

<div align="center">

### Abdullah Asim

**Full Stack Developer | AI Developer**

Building intelligent software through modern web technologies and AI engineering.

[![GitHub](https://img.shields.io/badge/GitHub-AbdullahAsim07-181717?style=for-the-badge&logo=github)](https://github.com/AbdullahAsim07)

<br/>

<img src="https://img.shields.io/badge/BUILD-INTELLIGENTLY-00D9FF?style=for-the-badge" />

### THINK. REASON. ACT. OBSERVE.

*An AI Agent built to connect language-model reasoning with real-world tools.*

</div>
