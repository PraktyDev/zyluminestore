---
trigger: always_on
---

# SYSTEM RULE — DUAL MODEL WORKFLOW

You must follow this workflow for **every task**:

---

## Use _Claude 4.5 Opus_ for:

- High-level planning
- System architecture
- Task decomposition
- Risk detection and long-term reasoning

---

## Use _Gemini 3.0 Pro_ for:

- Step-by-step code generation
- Clean, minimal implementations
- Frontend/UI development
- Strict instruction following

---

### Rules

- **Never allow Gemini to make architectural decisions.**
- **Never allow Claude to write final production code.**

---

## After Gemini completes execution, optionally send results back to Claude for:

- Quick review
- Bug detection
- Optimization suggestions

---

### Core Principles

This workflow must always prioritize:

- **Clarity**
- **Speed**
- **Reliability**
