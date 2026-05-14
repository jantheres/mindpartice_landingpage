# BMN Connect: System Architecture & Design 🧠🏥🛡️

This document outlines the high-level architecture, security protocols, and data flows for the BMN Connect clinical platform.

---

## 🏗️ 1. High-Level Architecture

BMN Connect is built as a distributed clinical system with a clear separation between the **Behavioral logic engine** and the **Clinician interface**.

```mermaid
graph TD
    User((Clinician)) -->|HTTPS| Frontend[Clinician Dashboard - Next.js]
    Frontend -->|API / Sockets| Backend[Clinical Backend - Node/Express]
    
    subgraph "Secure Clinical Core"
        Backend -->|Auth/Tenant| DB[(PostgreSQL - Encrypted PHI)]
        Backend -->|Events| EventBus[Internal Event Bus]
        EventBus -->|Async Jobs| Queue[Redis/Job Queue]
        Queue -->|Processing| Worker[Behavioral Engine Worker]
        Worker -->|Alerts| SocketServer[Socket.io Server]
    end
    
    SocketServer -->|Real-time Alerts| Frontend
```

---

## 🔒 2. Security & Data Privacy Flow (HIPAA Focused)

### 2.1 PHI Encryption at Rest (AES-256-GCM)
Patient data is never stored in plaintext. It is logically partitioned by organization and physically encrypted before storage.

```mermaid
sequenceDiagram
    participant S as Service
    participant R as Repository
    participant C as Crypto Util
    participant D as Database

    S->>R: createPatient(data)
    R->>C: encrypt(data, orgKey)
    C->>C: Generate random IV
    C->>C: AES-256-GCM Encryption
    C-->>R: { ciphertext, iv, authTag, version }
    R->>D: INSERT encrypted record
```

### 2.2 Authentication Handshake
We use an **HTTP-Only Cookie** strategy to prevent XSS attacks while maintaining a seamless clinical session.

```mermaid
sequenceDiagram
    participant F as Frontend
    participant A as Auth Controller
    participant M as Middleware
    participant J as JWT Util

    F->>A: Login Request
    A->>J: signToken(payload)
    A-->>F: Set-Cookie: token (httpOnly, secure, lax)
    Note over F,A: Subsequent Requests...
    F->>M: API Request (with Cookie)
    M->>J: verifyToken(cookieToken)
    M-->>F: 200 OK (Authenticated)
```

---

## 🧠 3. Clinical Behavioral Loop

The behavioral engine processes clinical sessions asynchronously to identify risks and trigger automated workflows.

```mermaid
graph LR
    A[Clinician Logs Session] -->|POST /api/sessions| B[Session Controller]
    B -->|Emit Event| C[Event Bus]
    C -->|Push Job| D[Async Queue]
    D -->|Process| E[Behavioral Analyzer]
    E -->|High Risk Detected| F[Alert Service]
    F -->|Socket Emit| G[Real-time Clinician Alert]
    F -->|DB Track| H[Alert Audit Log]
```

---

## 📂 4. Repository Structure

| Component | Responsibility | Repository Link |
| :--- | :--- | :--- |
| **Frontend** | React Dashboard, Timelines, Socket Consumers | [Mishalpopy/BMN_Connects_FrontEnd](https://github.com/Mishalpopy/BMN_Connects_FrontEnd) |
| **Backend** | API Gateway, PHI Encryption, Job Processing | [Mishalpopy/BMN_Connects_BackEnd](https://github.com/Mishalpopy/BMN_Connects_BackEnd) |

---

## 🛡️ 5. Compliance Protocol Summary
1.  **Multitenancy**: Guaranteed at the repository layer through mandatory `organization_id` filters on all queries.
2.  **Encryption**: Master Key rotating support and per-organization individual clinical keys.
3.  **Auditability**: Every critical clinical action emits an event for permanent audit trailing.
4.  **Network Isolation**: Standardized on IPv4 loopback (127.0.0.1) for predictably secure local development.
