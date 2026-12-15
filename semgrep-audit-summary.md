# Semgrep SAST Audit Verification Log (Before vs. After Remediation)

- **Scanner:** Semgrep OSS v1.95.0 (`p/nodejs`, `p/owasp-top-ten`, custom HTG rules)
- **Target:** `vulnerable-app/` vs. `secure-app/`

## Scan Summary

| Flaw # | SAST Rule ID | Findings (Before) | False Positives Filtered | True Positives | Findings (After) | Status |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| Flaw 1 | `express-missing-ownership-check` | 2 | 1 (`/health` public endpoint) | 1 | 0 | **FIXED** |
| Flaw 2 | `pg-sql-string-concatenation` | 2 | 0 | 2 | 0 | **FIXED** |
| Flaw 3 | `dom-innerhtml-xss-sink` | 3 | 1 (static SVG icon) | 2 | 0 | **FIXED** |
| Flaw 4 | `path-traversal-writeFileSync` | 2 | 0 | 2 | 0 | **FIXED** |
| Flaw 5 | `hardcoded-postgres-uri` & `stack-leak` | 4 | 1 (unit test mock string) | 3 | 0 | **FIXED** |
| Flaw 6 | `cors-wildcard-origin` & `no-auth` | 2 | 0 | 2 | 0 | **FIXED** |
| **Total** | **Combined SAST Rules** | **15** | **3 Filtered** | **12 Fixed** | **0** | **PASS** |
