# FoodOS - GitHub Label Taxonomy & Classification System

## Overview
This document specifies the standard GitHub issue and pull request label taxonomy used to manage backlog prioritization and triage across the FoodOS repository.

## Label Taxonomy Matrix

| Category | Label Name | Color | Description |
| :--- | :--- | :--- | :--- |
| **Type** | `type: feature` | `#0E8A16` | New functionality or user feature |
| | `type: bug` | `#D93F0B` | Defect or unexpected system behavior |
| | `type: documentation` | `#0075CA` | Updates to docs, ADRs, or README files |
| | `type: refactor` | `#1D76DB` | Code improvements without behavior changes |
| | `type: security` | `#5319E7` | Security fix, audit, or vulnerability remediation |
| | `type: infra` | `#F9D0C4` | CI/CD, Docker, or Kubernetes infrastructure changes |
| **Component** | `comp: mobile` | `#FBCA04` | Flutter Mobile Client ([`apps/mobile-app`](../apps/mobile-app)) |
| | `comp: admin` | `#FEF2C0` | Next.js Admin Dashboard ([`apps/admin-dashboard`](../apps/admin-dashboard)) |
| | `comp: backend` | `#0052CC` | Node.js Backend API ([`backend`](../backend)) |
| | `comp: database` | `#BFD4F2` | Schema & Migrations ([`database`](../database)) |
| **Priority** | `priority: p0-critical` | `#B60205` | System-blocking issue requiring immediate fix |
| | `priority: p1-high` | `#D93F0B` | Major feature or critical bug for upcoming release |
| | `priority: p2-medium` | `#FBCA04` | Standard feature or minor bug |
| | `priority: p3-low` | `#0E8A16` | Nice-to-have improvement or minor polish |

## Engineering Notes & TODOs
- [ ] Create automated label syncing script using GitHub API via `./scripts/setup.sh`.
