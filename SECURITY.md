# Security Policy & Vulnerability Disclosure

## Supported Versions
We actively release security updates for the following FoodOS releases:

| Version | Supported |
| :--- | :--- |
| `v1.x` (Main / Active Develop) | :white_check_mark: Yes |
| `< 1.0` (Experimental builds) | :x: No |

## Reporting a Vulnerability

**Do NOT report security vulnerabilities through public GitHub issues.**

If you discover a potential security flaw, vulnerability, or exposure in FoodOS:

1. Send a detailed report to security@foodos.app (or directly contact repository maintainer via GitHub security advisory).
2. Include the following details in your report:
   - Vulnerability type and affected component (`backend`, `mobile-app`, `admin-dashboard`, `database`).
   - Step-by-step instructions or proof-of-concept script to reproduce the issue.
   - Potential impact and severity assessment.

## Vulnerability Handling SLA
- **Initial Acknowledgment:** Within 24 hours.
- **Triage & Assessment:** Within 48 hours.
- **Patch Resolution:** Within 7 business days for critical vulnerabilities.

## Security Practices
- Automated static code security analysis (CodeQL & Snyk).
- Dependency vulnerability tracking via GitHub Dependabot.
- Secrets detection scanning on every pull request.
