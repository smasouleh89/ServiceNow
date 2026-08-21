# Claude Rules Guide - Army Portal Project

This directory contains AI agent guidance files for the Army Portal ServiceNow SDK project.

## Overview

This project previously split agent guidance across a 3-file rule structure (`.cursorrules` / `.clauderules`, plus `.exceptions` and `.sdk-patterns` companions). Those files have been removed and their content consolidated into `.claude/CLAUDE.md`, which is now the single source of truth for development rules.

### File Structure

```
Project Root
├── .claude/
│   ├── README.md                   ← This file
│   └── CLAUDE.md                   ← Primary agent guidance (all rules & patterns)
└── llms.txt                        ← Agent routing index
```

---

## File Purposes

### 1. `.claude/CLAUDE.md` (Primary Reference)

**What it is**: The complete development guide for AI agents — project context, critical rules, architecture, coding standards, SDK-specific patterns, templates, known exceptions, and FAQ.
**When to use**: First (and usually only) reference for any question about project standards.

**Contains**:
- Project context and critical rules (NEVER / ALWAYS)
- Architecture guidelines and coding standards
- SDK-specific patterns (sys_id handling, Now.ID/Now.ref, query formatting, error handling)
- Code templates (service layer, React component, Fluent UI page)
- Known exceptions & technical debt tracking
- Pre-commit checklist
- FAQ

**Best for**: Quick reference, design decisions, code patterns — start here for everything.

---

### 2. `llms.txt` (Agent Routing Index)

**What it is**: Structured index for multi-agent workflows, pointing agents at the relevant section of `CLAUDE.md` for a given task.
**When to use**: Coordinating multiple agents on different tasks, or quickly locating a section by task type.

**Contains**:
- Project metadata
- Task-to-section routing guide
- Critical rules at a glance
- Common code templates
- Multi-agent role recommendations

---

## How Agents Use These Files

### Typical Agent Workflow

```
1. Agent starts working on task
   ↓
2. Agent reads .claude/CLAUDE.md for general guidance
   ↓
3. Agent finds the relevant section (e.g., "SDK-Specific Patterns")
   ↓
4. Agent implements following patterns from examples
   ↓
5. Agent checks the pre-commit checklist before finishing
```

### Example Scenarios

**Scenario 1: Create new service method**
1. Read `CLAUDE.md` → "Critical Rules" (Service Layer Pattern) and "Coding Standards & Templates" → Service Layer Template
2. Follow the pre-commit checklist in "Development Workflow"
3. Generate code

**Scenario 2: Debug sys_id issue**
1. Read `CLAUDE.md` → "SDK-Specific Patterns" → sys_id Handling
2. Check "Known Exceptions & Technical Debt" for known violations
3. Implement fix using the pattern provided

**Scenario 3: Add Fluent UI page**
1. Read `CLAUDE.md` → "Coding Standards & Templates" → Fluent UI Page Template
2. Follow the pre-commit checklist in "Development Workflow"
3. Generate page code

---

## For Team Members

### Why One File Instead of Three?

The original 3-file split (main rules / exceptions / SDK patterns) was meant to avoid overwhelming agents with one huge document. In practice it created duplicate upkeep across `CLAUDE.md`, `llms.txt`, and the rule files, and the rule files themselves were never committed to git. Consolidating into `CLAUDE.md` means:

- ✅ One place to update, no risk of the files drifting out of sync
- ✅ Nothing to lose by not committing a separate rules file
- ✅ `llms.txt` still gives agents fast task-based routing without needing the extra files

If `CLAUDE.md` grows too large to be useful, consider re-splitting — but only with a plan to keep every file in git and in sync.

### Adding New Exceptions

When code intentionally violates a rule:

1. **Document it in `CLAUDE.md` → "Known Exceptions & Technical Debt"**:
   - File location and line number
   - Which rule is violated
   - Why it's necessary (business justification)
   - Exact remediation steps
   - Target resolution date

2. **Comment in code**:
   ```typescript
   // TODO(EXCEPTION): Fix by 2025-03-15 - See .claude/CLAUDE.md "Known Exceptions"
   const hardcodedValue = 'abc123';
   ```

3. **Review monthly**: Either fix it or extend the target date (max 2 months).

### Updating Rules

If you find a rule is:
- ❌ Too strict (prevents reasonable code)
- ❌ Too loose (allows problematic patterns)
- ❌ Unclear (causes agent confusion)
- ❌ Incomplete (missing important pattern)

**Action**: Edit `CLAUDE.md` directly, or open a GitHub issue with what's wrong, why it matters, and a proposed fix.

---

## SDK Version & Tool Compatibility

### ServiceNow SDK Version

**Current**: 4.10.1
**AI Agent Support**: ✅ Enabled (included in SDK 4.6.0+)
**Update Process**:
1. Update package.json with new SDK version
2. Run build → keys.ts auto-updates
3. Commit keys.ts to version control
4. Review `CLAUDE.md` for SDK-version-specific notes and update if needed

### Tool Compatibility

These docs work with:
- ✅ Cursor IDE
- ✅ Claude Code
- ✅ GitHub Copilot
- ✅ VS Code extensions
- ✅ Any Markdown reader

**Why**: Files use universal Markdown format with no tool-specific syntax.

---

## Quick Lookup

### By Task Type

| Task | Start Here |
|------|-----------|
| Create new React component | `CLAUDE.md` → Coding Standards & Templates → React Component Template |
| Add service method | `CLAUDE.md` → Coding Standards & Templates → Service Layer Template |
| Debug sys_id issue | `CLAUDE.md` → SDK-Specific Patterns → sys_id Handling |
| Query formatting help | `CLAUDE.md` → Development Workflow → Query Formatting |
| Fluent UI page | `CLAUDE.md` → Coding Standards & Templates → Fluent UI Page Template |
| Review code for compliance | `CLAUDE.md` → Critical Rules |

### By Question

| Question | Reference |
|----------|-----------|
| "Where should this logic go?" | `CLAUDE.md` → Critical Rules → ALWAYS #2 |
| "Which API endpoint?" | `CLAUDE.md` → SDK-Specific Patterns → API Endpoint Selection |
| "Do I need error handling?" | `CLAUDE.md` → Critical Rules → ALWAYS #1 |
| "Module or Now.include()?" | `CLAUDE.md` → Critical Rules → NEVER #4 |
| "How do I use sys_ids?" | `CLAUDE.md` → SDK-Specific Patterns → sys_id Handling / Now.ID vs Now.ref() |

---

## File Maintenance

### Regular Review Schedule

- **Monthly**: Review "Known Exceptions & Technical Debt" in `CLAUDE.md`, extend or resolve entries
- **Quarterly**:
  - Check for SDK version updates
  - Scan `CLAUDE.md` for outdated patterns
  - Gather agent feedback (common confusion points)

### When SDK Updates

1. Update package.json
2. Run build (keys.ts updates automatically)
3. Commit keys.ts
4. Check SDK changelog for breaking changes
5. Update `CLAUDE.md` if needed

---

## Questions?

- **About rules and patterns**: See `.claude/CLAUDE.md`
- **About task routing**: See `llms.txt`

---

**Last Updated**: 2026-08-19
**Maintainer**: See project CODEOWNERS file
