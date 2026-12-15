# HealthTech Global (HTG) — Telehealth Platform Security Overhaul

**Course:** TTTN3133 Secure Programming (Semester I 2026/2027) — Universiti Kebangsaan Malaysia (UKM)  
**Group:** SPARK (`A214088` YANG WENQIANG, `A207541` ZHOUHESHENG, `A207542` LIMINGSONG)  
**Live Interactive HTML Demo:** https://a214088.github.io/htg-telehealth-secure-overhaul/

---

## Project Overview

This repository contains the vulnerable baseline code, exploit Proof-of-Concepts (PoCs), refactored secure code, SAST verification logs, and interactive HTML sandbox for **Case Study 1: HealthTech Global (HTG) Telehealth Platform Overhaul**.

### Repository Structure
```text
htg-telehealth-secure-overhaul/
├── index.html                  # Interactive HTML Live Demo (Vulnerable vs. Secure Mode toggle)
├── README.md                   # Setup instructions and vulnerability walkthrough
├── .env.example                # Environment variable template (.env ignored in .gitignore)
├── vulnerable-app/             # Original vulnerable routes (Flaws 1–6)
├── secure-app/                 # Refactored secure routes with input validation & RBAC fixes
└── sast-results/               # Semgrep SAST scan summary before and after remediation
```

## Summary of Remediated Flaws (Topics C3–C10)

| Flaw # | Vulnerability | Course Topic | OWASP / CWE | Remediation Implemented |
| :--- | :--- | :--- | :--- | :--- |
| **Flaw 1** | BOLA / IDOR | C3 (Access Control) | API1:2023 / CWE-639 | Enforce object-level ownership (`req.user.id === targetId`) & role verification |
| **Flaw 2** | Dynamic SQL Injection | C4 (SQL Injection) | A03:2021 / CWE-89 | Parameterized prepared statements (`$1, $2`) + alphanumeric input allowlist |
| **Flaw 3** | Stored XSS & Insecure Cookie | C5 & C6 | A03:2021 / CWE-79 | Server-side HTML tag stripping + `.textContent` rendering + `HttpOnly` cookie flag |
| **Flaw 4** | Unrestricted Upload & Path Traversal | C8 (Secure File Handling) | A04:2021 / CWE-434, CWE-22 | `%PDF-` magic-byte check + `crypto.randomUUID()` renaming + private vault directory |
| **Flaw 5** | Stack Trace Leaks & Hardcoded Secrets | C7 & C9 | A05:2021 / CWE-209, CWE-798 | Move credentials to `.env` + generic client error handler with reference ID |
| **Flaw 6** | Unauthenticated API & Wildcard CORS | C6 & C10 | API2:2023 / CWE-306, CWE-942 | Strict CORS origin allowlist + JWT authentication & doctor RBAC check |
