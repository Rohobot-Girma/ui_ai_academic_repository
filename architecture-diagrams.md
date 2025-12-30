# System Architecture Diagrams

## 1. High-Level System Architecture

```mermaid
graph TB
    subgraph "Presentation Layer"
        UI[React.js Frontend<br/>- Real-time Search<br/>- Interactive Components<br/>- State Management]
    end
    
    subgraph "Application Layer"
        API[NestJS Backend API<br/>- Authentication & RBAC<br/>- Project Management<br/>- API Gateway]
        gRPC[gRPC Services<br/>- Type-safe Communication<br/>- Low-latency Exchange]
    end
    
    subgraph "Data Layer"
        PG[(PostgreSQL<br/>- Users<br/>- Metadata<br/>- Reviews)]
        ES[(Elasticsearch<br/>- Full-text Search<br/>- Vector Embeddings<br/>- Semantic Index)]
    end
    
    subgraph "AI Service Layer"
        AIService[Python AI Microservice]
        LLM[DeepSeek LLM<br/>- Fine-tuned<br/>- Local Deployment]
        Embed[Sentence Transformers<br/>- Document Embeddings<br/>- Similarity Search]
        RAG[RAG Pipeline<br/>- Context Retrieval<br/>- Augmented Generation]
        Plag[Plagiarism Detection<br/>- Cosine Similarity<br/>- MinHash Fingerprinting]
    end
    
    UI -->|REST API| API
    API -->|gRPC| gRPC
    API -->|SQL Queries| PG
    API -->|Search Queries| ES
    gRPC -->|Document Processing| AIService
    AIService --> LLM
    AIService --> Embed
    AIService --> RAG
    AIService --> Plag
    RAG -->|Vector Search| ES
    Embed -->|Store Embeddings| ES
    Plag -->|Similarity Check| ES
    
    style UI fill:#61dafb
    style API fill:#e0234e
    style PG fill:#E3F2FD
    style ES fill:#E0F2F1
    style AIService fill:#3776ab
    style LLM fill:#ff6b6b
    style Embed fill:#4ecdc4
    style RAG fill:#95e1d3
    style Plag fill:#f38181
```

## 2. Component Interaction Diagram

```mermaid
sequenceDiagram
    participant User
    participant React as React Frontend
    participant NestJS as NestJS API
    participant PostgreSQL as PostgreSQL
    participant Elasticsearch as Elasticsearch
    participant gRPC as gRPC Service
    participant AI as AI Microservice
    participant LLM as DeepSeek LLM
    
    User->>React: Search Query
    React->>NestJS: HTTP Request
    NestJS->>PostgreSQL: Query Metadata
    PostgreSQL-->>NestJS: Metadata Results
    NestJS->>Elasticsearch: Full-text Search
    Elasticsearch-->>NestJS: Search Results
    
    alt Semantic Search Required
        NestJS->>gRPC: Semantic Search Request
        gRPC->>AI: Process Query
        AI->>Elasticsearch: Vector Similarity Search
        Elasticsearch-->>AI: Relevant Chunks
        AI->>RAG: Retrieve & Augment
        RAG->>LLM: Generate Response
        LLM-->>RAG: Contextual Answer
        RAG-->>AI: Final Response
        AI-->>gRPC: Search Results
        gRPC-->>NestJS: Enhanced Results
    end
    
    NestJS-->>React: Combined Results
    React-->>User: Display Results
    
    User->>React: Submit Document
    React->>NestJS: Upload Request
    NestJS->>gRPC: Process Document
    gRPC->>AI: Document Processing
    AI->>Embed: Generate Embeddings
    Embed-->>AI: Document Vectors
    AI->>Plag: Check Plagiarism
    Plag->>Elasticsearch: Similarity Search
    Elasticsearch-->>Plag: Similar Documents
    Plag-->>AI: Plagiarism Report
    AI->>Elasticsearch: Store Embeddings
    AI-->>gRPC: Processing Complete
    gRPC-->>NestJS: Results
    NestJS->>PostgreSQL: Store Metadata
    NestJS-->>React: Success Response
```

## 3. Data Flow Architecture

```mermaid
flowchart TD
    subgraph "Input Sources"
        UserInput[User Input<br/>- Search Queries<br/>- Document Uploads<br/>- Comments/Ratings]
    end
    
    subgraph "Processing Pipeline"
        Auth[Authentication &<br/>Authorization RBAC]
        Validation[Input Validation<br/>& Sanitization]
        Router[Request Router]
    end
    
    subgraph "Data Operations"
        CRUD[CRUD Operations]
        SearchOps[Search Operations]
        VectorOps[Vector Operations]
    end
    
    subgraph "Storage"
        Structured[(PostgreSQL<br/>Structured Data)]
        Unstructured[(Elasticsearch<br/>Unstructured + Vectors)]
    end
    
    subgraph "AI Processing"
        EmbedGen[Embedding Generation]
        SemanticSearch[Semantic Search]
        RAGProcess[RAG Processing]
        PlagCheck[Plagiarism Check]
    end
    
    subgraph "Output"
        Response[API Response]
        UIUpdate[UI Update]
    end
    
    UserInput --> Auth
    Auth --> Validation
    Validation --> Router
    
    Router -->|Metadata| CRUD
    Router -->|Search| SearchOps
    Router -->|AI Tasks| VectorOps
    
    CRUD --> Structured
    SearchOps --> Unstructured
    VectorOps --> EmbedGen
    
    EmbedGen --> SemanticSearch
    SemanticSearch --> RAGProcess
    RAGProcess --> Unstructured
    VectorOps --> PlagCheck
    PlagCheck --> Unstructured
    
    Structured --> Response
    Unstructured --> Response
    RAGProcess --> Response
    PlagCheck --> Response
    
    Response --> UIUpdate
    
    style UserInput fill:#e8f4f8
    style Structured fill:#E3F2FD
    style Unstructured fill:#E0F2F1
    style EmbedGen fill:#4ecdc4
    style RAGProcess fill:#95e1d3
    style PlagCheck fill:#f38181
```

## 4. AI Service Layer Detailed Architecture

```mermaid
graph TB
    subgraph "AI Service Layer - Python Microservice"
        subgraph "API Gateway"
            gRPCGateway[gRPC Gateway<br/>- Request Handler<br/>- Type Validation]
        end
        
        subgraph "Core Services"
            DocProcessor[Document Processor<br/>- Text Extraction<br/>- Chunking<br/>- Preprocessing]
            EmbedService[Embedding Service<br/>- Sentence Transformers<br/>- all-MiniLM-L6-v2<br/>- Vector Generation]
            RAGService[RAG Service<br/>- Context Retrieval<br/>- Prompt Engineering<br/>- Response Generation]
            PlagService[Plagiarism Service<br/>- Cosine Similarity<br/>- MinHash Fingerprinting<br/>- Similarity Scoring]
        end
        
        subgraph "LLM Integration"
            LLMClient[DeepSeek LLM Client<br/>- Local Deployment<br/>- Fine-tuned Model<br/>- Academic Text Comprehension]
            PromptEngine[Prompt Engineering<br/>- Context Assembly<br/>- Query Optimization]
        end
        
        subgraph "Vector Operations"
            VectorDB[Vector Store Interface<br/>- Elasticsearch Integration<br/>- Similarity Search<br/>- Embedding Storage]
        end
        
        subgraph "Output Processing"
            ResponseBuilder[Response Builder<br/>- Result Aggregation<br/>- Format Conversion<br/>- Confidence Scoring]
        end
    end
    
    subgraph "External Services"
        ES[(Elasticsearch<br/>Vector Store)]
    end
    
    gRPCGateway --> DocProcessor
    DocProcessor --> EmbedService
    DocProcessor --> PlagService
    
    EmbedService --> VectorDB
    VectorDB --> ES
    
    RAGService --> VectorDB
    RAGService --> PromptEngine
    PromptEngine --> LLMClient
    LLMClient --> RAGService
    
    PlagService --> VectorDB
    PlagService --> EmbedService
    
    EmbedService --> ResponseBuilder
    RAGService --> ResponseBuilder
    PlagService --> ResponseBuilder
    ResponseBuilder --> gRPCGateway
    
    style gRPCGateway fill:#3776ab
    style LLMClient fill:#ff6b6b
    style EmbedService fill:#4ecdc4
    style RAGService fill:#95e1d3
    style PlagService fill:#f38181
    style ES fill:#E0F2F1
```

## 5. Security & Authentication Flow

```mermaid
graph LR
    subgraph "Client"
        Browser[Browser]
    end
    
    subgraph "Presentation Layer"
        React[React App]
    end
    
    subgraph "Application Layer"
        AuthAPI[Auth API<br/>NestJS]
        RBAC[RBAC Middleware<br/>Role-based Access Control]
        JWT[JWT Token Manager]
    end
    
    subgraph "Data Layer"
        UserDB[(PostgreSQL<br/>User Credentials<br/>& Roles)]
    end
    
    Browser -->|HTTPS| React
    React -->|Login Request| AuthAPI
    AuthAPI -->|Validate Credentials| UserDB
    UserDB -->|User Data| AuthAPI
    AuthAPI -->|Generate Token| JWT
    JWT -->|Return Token| React
    React -->|Store Token| Browser
    
    Browser -->|API Request + Token| React
    React -->|Forward Request| RBAC
    RBAC -->|Validate Token| JWT
    RBAC -->|Check Permissions| UserDB
    RBAC -->|Authorized Request| AuthAPI
    
    style Browser fill:#e8f4f8
    style React fill:#61dafb
    style AuthAPI fill:#e0234e
    style RBAC fill:#ffa500
    style JWT fill:#9b59b6
    style UserDB fill:#E3F2FD
```

## 6. Microservices Communication Architecture

```mermaid
graph TB
    subgraph "Frontend Services"
        ReactUI[React Frontend]
    end
    
    subgraph "Backend Services - NestJS"
        APIGateway[API Gateway<br/>NestJS]
        AuthService[Auth Service]
        ProjectService[Project Service]
        ReviewService[Review Service]
        MetadataService[Metadata Service]
    end
    
    subgraph "AI Services - Python"
        AIGateway[AI Gateway<br/>gRPC]
        DocAIService[Document AI Service]
        SearchAIService[Semantic Search Service]
        PlagAIService[Plagiarism Service]
    end
    
    subgraph "Data Services"
        PostgreSQL[(PostgreSQL)]
        Elasticsearch[(Elasticsearch)]
    end
    
    ReactUI -->|REST/HTTP| APIGateway
    APIGateway --> AuthService
    APIGateway --> ProjectService
    APIGateway --> ReviewService
    APIGateway --> MetadataService
    
    AuthService --> PostgreSQL
    ProjectService --> PostgreSQL
    ReviewService --> PostgreSQL
    MetadataService --> PostgreSQL
    
    ProjectService -->|gRPC| AIGateway
    MetadataService -->|gRPC| AIGateway
    
    AIGateway --> DocAIService
    AIGateway --> SearchAIService
    AIGateway --> PlagAIService
    
    DocAIService --> Elasticsearch
    SearchAIService --> Elasticsearch
    PlagAIService --> Elasticsearch
    
    style ReactUI fill:#61dafb
    style APIGateway fill:#e0234e
    style AIGateway fill:#3776ab
    style PostgreSQL fill:#E3F2FD
    style Elasticsearch fill:#E0F2F1
```

## 7. RAG Pipeline Detailed Flow

```mermaid
flowchart TD
    Start([User Query]) --> QueryProcess[Query Processing<br/>- Tokenization<br/>- Normalization]
    
    QueryProcess --> QueryEmbed[Generate Query Embedding<br/>Sentence Transformers]
    
    QueryEmbed --> VectorSearch[Vector Similarity Search<br/>Elasticsearch]
    
    VectorSearch --> Retrieve[Retrieve Top-K<br/>Document Chunks]
    
    Retrieve --> Rank[Re-rank Results<br/>Relevance Scoring]
    
    Rank --> ContextBuild[Build Context<br/>- Assemble Chunks<br/>- Add Metadata]
    
    ContextBuild --> PromptBuild[Build Prompt<br/>- System Instructions<br/>- Context Injection<br/>- User Query]
    
    PromptBuild --> LLMCall[Call DeepSeek LLM<br/>- Local Inference<br/>- Context-aware Generation]
    
    LLMCall --> ResponseGen[Generate Response<br/>- Answer Generation<br/>- Citation Extraction]
    
    ResponseGen --> PostProcess[Post-processing<br/>- Format Response<br/>- Add Sources<br/>- Confidence Score]
    
    PostProcess --> Return([Return to User])
    
    style QueryEmbed fill:#4ecdc4
    style VectorSearch fill:#E0F2F1
    style LLMCall fill:#ff6b6b
    style ResponseGen fill:#95e1d3
```

## 8. Plagiarism Detection Pipeline

```mermaid
flowchart TD
    Start([Document Submission]) --> Extract[Text Extraction<br/>- Parse Document<br/>- Extract Text Content]
    
    Extract --> Preprocess[Preprocessing<br/>- Normalization<br/>- Tokenization<br/>- Stop Word Removal]
    
    Preprocess --> Parallel{Parallel Processing}
    
    Parallel -->|Path 1| EmbedGen[Generate Embeddings<br/>Sentence Transformers]
    Parallel -->|Path 2| Fingerprint[Generate MinHash<br/>Fingerprints]
    
    EmbedGen --> CosineSim[Cosine Similarity<br/>Vector Comparison]
    Fingerprint --> MinHashSim[MinHash Similarity<br/>Jaccard Index]
    
    CosineSim --> SearchES1[Search Elasticsearch<br/>Vector Similarity]
    MinHashSim --> SearchES2[Search Elasticsearch<br/>Fingerprint Matching]
    
    SearchES1 --> CandidateDocs1[Candidate Documents]
    SearchES2 --> CandidateDocs2[Candidate Documents]
    
    CandidateDocs1 --> Merge[Merge Results<br/>Deduplication]
    CandidateDocs2 --> Merge
    
    Merge --> DetailedAnalysis[Detailed Analysis<br/>- N-gram Comparison<br/>- Sentence-level Matching]
    
    DetailedAnalysis --> Scoring[Generate Similarity Score<br/>- Weighted Combination<br/>- Confidence Metrics]
    
    Scoring --> Report[Generate Report<br/>- Matched Sections<br/>- Source Attribution<br/>- Similarity Percentage]
    
    Report --> Return([Return Plagiarism Report])
    
    style EmbedGen fill:#4ecdc4
    style Fingerprint fill:#f39c12
    style CosineSim fill:#3498db
    style MinHashSim fill:#9b59b6
    style Scoring fill:#e74c3c
    style Report fill:#f38181
```

## Architecture Summary

### Technology Stack

**Frontend:**
- React.js with component-based architecture
- Real-time state management
- Responsive UI components

**Backend:**
- NestJS (Node.js/TypeScript)
- gRPC for microservice communication
- RESTful API for frontend communication

**Data Storage:**
- PostgreSQL for structured data
- Elasticsearch for search and vector storage

**AI Services:**
- Python-based microservice
- DeepSeek LLM (local deployment)
- Sentence Transformers (all-MiniLM-L6-v2)
- RAG pipeline for context-aware responses
- Plagiarism detection with dual approach

### Key Design Principles

1. **Separation of Concerns**: Clear layer separation with defined responsibilities
2. **Microservices Architecture**: Independent, scalable services
3. **Type Safety**: gRPC ensures type-safe inter-service communication
4. **Low Latency**: Optimized for real-time AI inference and search
5. **Data Privacy**: Local LLM deployment ensures sensitive data stays on-premises
6. **Hybrid Search**: Combines keyword and semantic search capabilities
7. **Academic Integrity**: Comprehensive plagiarism detection system





