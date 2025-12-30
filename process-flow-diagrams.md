# Process Flow Diagrams

This document contains detailed process flow diagrams for all major workflows in the AI-Powered Academic Repository System. Each diagram includes:
- **Main Steps (Happy Path)** - Normal execution flow
- **Decision Nodes (YES/NO)** - Conditional branching points
- **Failure Paths** - Error handling and alternative flows

---

## FLOW 1: User Authentication (Login)

```mermaid
flowchart TD
    Start([User Opens Login Page]) --> EnterCred[User Enters Email & Password]
    EnterCred --> SendRequest[UI Sends POST /auth/login]
    SendRequest --> Validate{Validate Credentials}
    
    Validate -->|NO| CheckAttempts{Too Many Attempts?}
    CheckAttempts -->|YES| RateLimit[Show Rate Limit Message]
    CheckAttempts -->|NO| InvalidCred[Show Error Message]
    InvalidCred --> CheckVerified{Account Verified?}
    CheckVerified -->|NO| VerifyPage[Redirect to Verification Page]
    CheckVerified -->|YES| EnterCred
    
    Validate -->|YES| GenerateJWT[Generate JWT Tokens<br/>Access + Refresh]
    GenerateJWT --> StoreTokens[UI Stores Tokens]
    StoreTokens --> Redirect[Redirect to Dashboard]
    Redirect --> End([User Authenticated])
    
    RateLimit --> End
    VerifyPage --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style Validate fill:#FFF9C4
    style CheckAttempts fill:#FFF9C4
    style CheckVerified fill:#FFF9C4
    style GenerateJWT fill:#C8E6C9
    style InvalidCred fill:#FFCDD2
    style RateLimit fill:#FFCDD2
    style VerifyPage fill:#FFCDD2
```

---

## FLOW 2: Role-Based Access Control (RBAC Check)

```mermaid
flowchart TD
    Start([UI Sends Request with JWT]) --> ExtractToken[Extract JWT from Header]
    ExtractToken --> ValidateToken{Token Valid?}
    
    ValidateToken -->|NO| CheckExpired{Token Expired?}
    CheckExpired -->|YES| RedirectLogin[Redirect to Login]
    CheckExpired -->|NO| CheckTampered{Token Tampered?}
    CheckTampered -->|YES| ForceLogout[Force Logout User]
    CheckTampered -->|NO| InvalidToken[Return 401 Unauthorized]
    
    ValidateToken -->|YES| ExtractRole[Extract User Role]
    ExtractRole --> CheckPermission{Role Authorized?}
    
    CheckPermission -->|NO| AccessDenied[Return 403 Forbidden<br/>Access Denied]
    CheckPermission -->|YES| Proceed[Request Proceeds]
    Proceed --> End([Request Completed])
    
    RedirectLogin --> End
    ForceLogout --> End
    InvalidToken --> End
    AccessDenied --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style ValidateToken fill:#FFF9C4
    style CheckExpired fill:#FFF9C4
    style CheckTampered fill:#FFF9C4
    style CheckPermission fill:#FFF9C4
    style Proceed fill:#C8E6C9
    style RedirectLogin fill:#FFCDD2
    style ForceLogout fill:#FFCDD2
    style InvalidToken fill:#FFCDD2
    style AccessDenied fill:#FFCDD2
```

---

## FLOW 3: Project Upload & Processing

```mermaid
flowchart TD
    Start([User Selects PDF File]) --> Submit[User Submits Upload]
    Submit --> SendUpload[UI Sends Multipart Upload]
    SendUpload --> ValidateFormat{File Format Valid?}
    
    ValidateFormat -->|NO| RejectUpload[Reject Upload<br/>Show Error]
    ValidateFormat -->|YES| CheckSize{File Size Within Limit?}
    
    CheckSize -->|NO| SizeError[Show Size Limit Error]
    CheckSize -->|YES| SaveMetadata[Save Metadata in DB]
    SaveMetadata --> StoreFile[Store File in MinIO]
    
    StoreFile --> StorageSuccess{Storage Success?}
    StorageSuccess -->|NO| Rollback[Rollback Metadata<br/>Delete Partial File]
    StorageSuccess -->|YES| TriggerAI[Trigger AI Processing]
    
    TriggerAI --> SetProcessing[Set Status: Processing]
    SetProcessing --> AIProcess[AI Service Processes Document]
    
    AIProcess --> AISuccess{AI Processing Success?}
    AISuccess -->|NO| SetFailed[Set Status: processing_failed]
    AISuccess -->|YES| CheckTimeout{Processing Timeout?}
    
    CheckTimeout -->|YES| RetryOrNotify[Retry or Notify User]
    CheckTimeout -->|NO| SetComplete[Set Status: Processed]
    SetComplete --> NotifyUser[Notify User on Completion]
    NotifyUser --> End([Upload Complete])
    
    RejectUpload --> End
    SizeError --> End
    Rollback --> End
    SetFailed --> End
    RetryOrNotify --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style ValidateFormat fill:#FFF9C4
    style CheckSize fill:#FFF9C4
    style StorageSuccess fill:#FFF9C4
    style AISuccess fill:#FFF9C4
    style CheckTimeout fill:#FFF9C4
    style SetComplete fill:#C8E6C9
    style NotifyUser fill:#C8E6C9
    style RejectUpload fill:#FFCDD2
    style SizeError fill:#FFCDD2
    style Rollback fill:#FFCDD2
    style SetFailed fill:#FFCDD2
    style RetryOrNotify fill:#FFCDD2
```

---

## FLOW 4: Project Status Transition

```mermaid
flowchart TD
    Start([Project Uploaded]) --> SetSubmitted[Status: Submitted]
    SetSubmitted --> FacultyReview[Faculty Reviews Project]
    FacultyReview --> SubmitReview[Review Submitted]
    SubmitReview --> CheckReviews{Enough Reviews Submitted?}
    
    CheckReviews -->|NO| UnderReview[Remains: Under Review]
    UnderReview --> FacultyReview
    
    CheckReviews -->|YES| CalculateScore[Calculate Average Score]
    CalculateScore --> CheckThreshold{Average Score ≥ Threshold?}
    
    CheckThreshold -->|NO| CheckConflict{Conflicting Scores?}
    CheckConflict -->|YES| Escalate[Escalate to Admin]
    CheckConflict -->|NO| UnderReview
    
    CheckThreshold -->|YES| SetPublished[Status: Published]
    SetPublished --> End([Project Published])
    
    Escalate --> AdminAction{Admin Action}
    AdminAction -->|Approve| SetPublished
    AdminAction -->|Reject| SetRejected[Status: Rejected]
    AdminAction -->|Manual Review| UnderReview
    
    SetRejected --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style CheckReviews fill:#FFF9C4
    style CheckThreshold fill:#FFF9C4
    style CheckConflict fill:#FFF9C4
    style AdminAction fill:#FFF9C4
    style SetPublished fill:#C8E6C9
    style UnderReview fill:#FFF3E0
    style Escalate fill:#FFCDD2
    style SetRejected fill:#FFCDD2
```

---

## FLOW 5: Semantic Search

```mermaid
flowchart TD
    Start([User Submits Query]) --> CheckEmpty{Query Empty?}
    
    CheckEmpty -->|YES| ValidationError[Show Validation Error]
    CheckEmpty -->|NO| SendQuery[Backend Receives Query]
    
    SendQuery --> GenerateEmbedding[Generate Query Embedding]
    GenerateEmbedding --> EmbeddingSuccess{Embedding Generation Successful?}
    
    EmbeddingSuccess -->|NO| AIServiceDown{AI Service Available?}
    AIServiceDown -->|NO| FallbackSearch[Fallback to Keyword Search]
    AIServiceDown -->|YES| RetryEmbedding[Retry Embedding Generation]
    RetryEmbedding --> GenerateEmbedding
    
    EmbeddingSuccess -->|YES| VectorSearch[Execute Vector Search in Elasticsearch]
    VectorSearch --> RankResults[Rank Results]
    RankResults --> CheckResults{Results Found?}
    
    CheckResults -->|NO| NoResults[Display: No Results Found]
    CheckResults -->|YES| DisplayResults[UI Displays Results]
    DisplayResults --> End([Search Complete])
    
    ValidationError --> End
    FallbackSearch --> DisplayResults
    NoResults --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style CheckEmpty fill:#FFF9C4
    style EmbeddingSuccess fill:#FFF9C4
    style AIServiceDown fill:#FFF9C4
    style CheckResults fill:#FFF9C4
    style DisplayResults fill:#C8E6C9
    style ValidationError fill:#FFCDD2
    style FallbackSearch fill:#FFF3E0
    style NoResults fill:#FFCDD2
```

---

## FLOW 6: RAG-Based Chatbot Query

```mermaid
flowchart TD
    Start([User Asks Question]) --> SendQuestion[UI Sends Question to Backend]
    SendQuestion --> RetrieveContext[Retrieve Relevant Context from Elasticsearch]
    RetrieveContext --> CheckContext{Relevant Context Found?}
    
    CheckContext -->|NO| InformUser[Inform User: No Context Available]
    CheckContext -->|YES| ConstructPrompt[Construct Prompt with Context]
    
    ConstructPrompt --> CheckPromptSize{Prompt Size OK?}
    CheckPromptSize -->|NO| TruncateContext[Truncate Context]
    TruncateContext --> ConstructPrompt
    
    CheckPromptSize -->|YES| CallLLM[Call DeepSeek LLM]
    CallLLM --> CheckLLMResponse{LLM Response Valid?}
    
    CheckLLMResponse -->|NO| CheckTimeout{LLM Timeout?}
    CheckTimeout -->|YES| RetryOrError[Retry or Show Error Message]
    CheckTimeout -->|NO| InvalidResponse[Handle Invalid Response]
    
    CheckLLMResponse -->|YES| AttachCitations[Attach Citations and Sources]
    AttachCitations --> DisplayResponse[UI Displays Response]
    DisplayResponse --> End([Query Complete])
    
    InformUser --> End
    RetryOrError --> End
    InvalidResponse --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style CheckContext fill:#FFF9C4
    style CheckPromptSize fill:#FFF9C4
    style CheckLLMResponse fill:#FFF9C4
    style CheckTimeout fill:#FFF9C4
    style DisplayResponse fill:#C8E6C9
    style InformUser fill:#FFCDD2
    style RetryOrError fill:#FFCDD2
    style InvalidResponse fill:#FFCDD2
```

---

## FLOW 7: Peer Review Submission

```mermaid
flowchart TD
    Start([Faculty Opens Assigned Project]) --> ViewProject[View Project Details]
    ViewProject --> SubmitReview[Submit Score & Comments]
    SubmitReview --> ValidateReviewer{User Authorized Reviewer?}
    
    ValidateReviewer -->|NO| AccessDenied[Access Denied: 403]
    ValidateReviewer -->|YES| CheckDuplicate{Already Reviewed?}
    
    CheckDuplicate -->|YES| RejectSubmission[Reject: Duplicate Review]
    CheckDuplicate -->|NO| SaveReview[Save Review to Database]
    
    SaveReview --> CheckConcurrent{Concurrent Update?}
    CheckConcurrent -->|YES| RetryLock[Retry with Optimistic Lock]
    RetryLock --> SaveReview
    
    CheckConcurrent -->|NO| UpdateStatus[Update Project Status if Needed]
    UpdateStatus --> End([Review Submitted])
    
    AccessDenied --> End
    RejectSubmission --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style ValidateReviewer fill:#FFF9C4
    style CheckDuplicate fill:#FFF9C4
    style CheckConcurrent fill:#FFF9C4
    style UpdateStatus fill:#C8E6C9
    style AccessDenied fill:#FFCDD2
    style RejectSubmission fill:#FFCDD2
```

---

## FLOW 8: Comment & Discussion

```mermaid
flowchart TD
    Start([User Posts Comment]) --> CheckAuth{User Authenticated?}
    
    CheckAuth -->|NO| CheckSession{Session Expired?}
    CheckSession -->|YES| RedirectLogin[Redirect to Login]
    CheckSession -->|NO| AuthError[Authentication Error]
    
    CheckAuth -->|YES| ValidateContent[Validate Comment Content]
    ValidateContent --> CheckOffensive{Offensive Content?}
    
    CheckOffensive -->|YES| RejectComment[Reject Comment]
    CheckOffensive -->|NO| StoreComment[Store Comment in Database]
    
    StoreComment --> UpdateThread[UI Updates Thread]
    UpdateThread --> End([Comment Posted])
    
    RedirectLogin --> End
    AuthError --> End
    RejectComment --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style CheckAuth fill:#FFF9C4
    style CheckSession fill:#FFF9C4
    style CheckOffensive fill:#FFF9C4
    style UpdateThread fill:#C8E6C9
    style RedirectLogin fill:#FFCDD2
    style AuthError fill:#FFCDD2
    style RejectComment fill:#FFCDD2
```

---

## FLOW 9: Plagiarism Detection

```mermaid
flowchart TD
    Start([Trigger Plagiarism Check]) --> CheckAIService{AI Service Available?}
    
    CheckAIService -->|NO| RetryLater[Mark for Retry Later]
    CheckAIService -->|YES| ExecuteMinHash[Execute MinHash Fingerprinting]
    
    ExecuteMinHash --> ShortlistCandidates[Shortlist Potential Matches]
    ShortlistCandidates --> SemanticCompare[Semantic Comparison with Embeddings]
    SemanticCompare --> CheckPartial{Partial Comparison?}
    
    CheckPartial -->|YES| MarkIncomplete[Mark Report as Incomplete]
    CheckPartial -->|NO| CalculateSimilarity[Calculate Similarity Score]
    
    CalculateSimilarity --> CheckThreshold{Similarity Above Threshold?}
    CheckThreshold -->|YES| FlagPlagiarism[Flag as Potential Plagiarism]
    CheckThreshold -->|NO| NoPlagiarism[No Plagiarism Detected]
    
    FlagPlagiarism --> GenerateReport[Generate Plagiarism Report]
    GenerateReport --> CheckAccess{User Authorized?}
    
    CheckAccess -->|NO| HideReport[Hide Report from User]
    CheckAccess -->|YES| StoreReport[Store Report & Link to Project]
    
    StoreReport --> End([Plagiarism Check Complete])
    RetryLater --> End
    MarkIncomplete --> End
    NoPlagiarism --> End
    HideReport --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style CheckAIService fill:#FFF9C4
    style CheckPartial fill:#FFF9C4
    style CheckThreshold fill:#FFF9C4
    style CheckAccess fill:#FFF9C4
    style StoreReport fill:#C8E6C9
    style RetryLater fill:#FFCDD2
    style MarkIncomplete fill:#FFF3E0
    style HideReport fill:#FFCDD2
```

---

## FLOW 10: Project Download

```mermaid
flowchart TD
    Start([User Requests Download]) --> CheckPermission{User Authorized?}
    
    CheckPermission -->|NO| AccessDenied[Access Denied: 403]
    CheckPermission -->|YES| CheckFileExists{File Exists in MinIO?}
    
    CheckFileExists -->|NO| FileMissing[File Missing Error]
    FileMissing --> AlertAdmin[Alert Administrator]
    
    CheckFileExists -->|YES| GenerateURL[Generate Presigned URL]
    GenerateURL --> DownloadFile[File Downloaded]
    DownloadFile --> End([Download Complete])
    
    AccessDenied --> End
    AlertAdmin --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style CheckPermission fill:#FFF9C4
    style CheckFileExists fill:#FFF9C4
    style DownloadFile fill:#C8E6C9
    style AccessDenied fill:#FFCDD2
    style FileMissing fill:#FFCDD2
    style AlertAdmin fill:#FFCDD2
```

---

## FLOW 11: Admin Moderation

```mermaid
flowchart TD
    Start([Admin Reviews Flagged Project]) --> ViewProject[View Project Details]
    ViewProject --> SelectAction[Select Action: Approve/Reject/Reprocess]
    SelectAction --> ValidateAction{Action Allowed?}
    
    ValidateAction -->|NO| RejectAction[Reject Invalid Action]
    ValidateAction -->|YES| CheckConcurrent{Concurrent Change?}
    
    CheckConcurrent -->|YES| ReloadData[Reload Project Data]
    ReloadData --> ViewProject
    
    CheckConcurrent -->|NO| ExecuteAction[Execute Selected Action]
    ExecuteAction --> UpdateState[Update System State]
    UpdateState --> RecordAudit[Record Audit Log]
    RecordAudit --> End([Moderation Complete])
    
    RejectAction --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style ValidateAction fill:#FFF9C4
    style CheckConcurrent fill:#FFF9C4
    style RecordAudit fill:#C8E6C9
    style RejectAction fill:#FFCDD2
```

---

## FLOW 12: Token Refresh

```mermaid
flowchart TD
    Start([Access Token Expires]) --> DetectExpiry[UI Detects Token Expiry]
    DetectExpiry --> SendRefresh[UI Sends Refresh Token]
    SendRefresh --> ValidateRefresh{Refresh Token Valid?}
    
    ValidateRefresh -->|NO| CheckRevoked{Token Revoked?}
    CheckRevoked -->|YES| LogoutUser[Logout User]
    CheckRevoked -->|NO| CheckExpired{Refresh Token Expired?}
    
    CheckExpired -->|YES| LoginRequired[Require User Login]
    CheckExpired -->|NO| InvalidToken[Invalid Token Error]
    
    ValidateRefresh -->|YES| IssueTokens[Issue New Access & Refresh Tokens]
    IssueTokens --> UpdateTokens[UI Updates Stored Tokens]
    UpdateTokens --> ContinueSession[Continue User Session]
    ContinueSession --> End([Session Refreshed])
    
    LogoutUser --> End
    LoginRequired --> End
    InvalidToken --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style ValidateRefresh fill:#FFF9C4
    style CheckRevoked fill:#FFF9C4
    style CheckExpired fill:#FFF9C4
    style ContinueSession fill:#C8E6C9
    style LogoutUser fill:#FFCDD2
    style LoginRequired fill:#FFCDD2
    style InvalidToken fill:#FFCDD2
```

---

## FLOW 13: System Failure & Recovery (Global)

```mermaid
flowchart TD
    Start([Any UI Request to Backend]) --> CheckService{Service Available?}
    
    CheckService -->|NO| CheckTransient{Transient Failure?}
    CheckTransient -->|YES| RetryRequest[Retry Request]
    RetryRequest --> CheckRetries{Retry Allowed?}
    
    CheckRetries -->|NO| ShowError[Show Error Message]
    CheckRetries -->|YES| CheckService
    
    CheckTransient -->|NO| CheckPersistent{Persistent Failure?}
    CheckPersistent -->|YES| MaintenancePage[Show Maintenance Page]
    
    CheckService -->|YES| ProcessRequest[Process Request]
    ProcessRequest --> CheckPartial{Partial Success?}
    
    CheckPartial -->|YES| CompensatingAction[Execute Compensating Action]
    CompensatingAction --> CheckRecovery{Recovery Successful?}
    
    CheckRecovery -->|YES| CompleteRequest[Complete Request]
    CheckRecovery -->|NO| Rollback[Rollback Transaction]
    
    CheckPartial -->|NO| CompleteRequest
    CompleteRequest --> End([Request Handled])
    
    ShowError --> End
    MaintenancePage --> End
    Rollback --> End
    
    style Start fill:#E3F2FD
    style End fill:#E3F2FD
    style CheckService fill:#FFF9C4
    style CheckTransient fill:#FFF9C4
    style CheckRetries fill:#FFF9C4
    style CheckPersistent fill:#FFF9C4
    style CheckPartial fill:#FFF9C4
    style CheckRecovery fill:#FFF9C4
    style CompleteRequest fill:#C8E6C9
    style ShowError fill:#FFCDD2
    style MaintenancePage fill:#FFCDD2
    style Rollback fill:#FFCDD2
```

---

## Color Legend

- **Light Blue (#E3F2FD)**: Start/End nodes
- **Light Yellow (#FFF9C4)**: Decision nodes (YES/NO questions)
- **Light Green (#C8E6C9)**: Success/Completion steps
- **Light Red (#FFCDD2)**: Error/Failure paths
- **Light Orange (#FFF3E0)**: Warning/Retry paths

## Shape Legend

- **Rounded Rectangle**: Start/End points
- **Rectangle**: Process steps
- **Diamond (Rhombus)**: Decision nodes
- **Arrows**: Flow direction with YES/NO labels



