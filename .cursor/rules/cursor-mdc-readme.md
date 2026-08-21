# Cursor Rules - Army Portal ServiceNow SDK

**Quick Start**: All files in this directory go in `.cursor/rules/` at your project root.

---

## File Structure

```
.cursor/rules/
├── army-portal-critical-rules.mdc          ← Always loaded (quick ref)
├── army-portal-sdk-patterns.mdc            ← On-demand (detailed patterns)
├── army-portal-code-templates.mdc          ← On-demand (copy-paste templates)
├── army-portal-workflow.mdc                ← On-demand (process & checklists)
└── army-portal-exceptions.mdc              ← On-demand (rule violations tracker)
```

---

## File Purposes

### 1. `army-portal-critical-rules.mdc` (Always Loaded)

**Frontmatter**: `alwaysApply: true`

What it covers:
- Critical NEVER / ALWAYS rules (6 each)
- Service layer pattern (minimum template)
- Directory structure
- Key principle (service-first architecture)

**When used**: Every Cursor session automatically loads this. Keeps rules concise to preserve context budget.

**Token size**: ~200 words (minimal)

---

### 2. `army-portal-sdk-patterns.mdc` (On-Demand)

**Frontmatter**: `agentRequested: true`

What it covers:
- sys_id handling and validation
- Now.ID() vs Now.ref() differences
- Query formatting with .addQuery()
- API endpoint selection (REST vs Table API vs GlideRecord)
- Error handling patterns with examples
- Query building checklist
- Common errors and fixes

**When to reference**: "I need to query records" or "How do I use sys_id?"

Request in chat: `@rule army-portal-sdk-patterns`

---

### 3. `army-portal-code-templates.mdc` (On-Demand)

**Frontmatter**: `agentRequested: true`

What it covers:
- React Component Template (full example)
- Service Layer Template (full example)
- Fluent UI Page Template (full example)
- TypeScript Interfaces Template
- File organization pattern

**When to reference**: When creating new code files

Request in chat: `@rule army-portal-code-templates`

---

### 4. `army-portal-workflow.mdc` (On-Demand)

**Frontmatter**: `agentRequested: true`

What it covers:
- Pre-commit checklist (10 items)
- Query building workflow (step-by-step)
- Error handling review checklist
- SDK update process
- Query limits and best practices
- Common error patterns and fixes
- Code review focus areas
- Testing workflow

**When to reference**: Before finishing a task or during code review

Request in chat: `@rule army-portal-workflow`

---

### 5. `army-portal-exceptions.mdc` (On-Demand)

**Frontmatter**: `agentRequested: true`

What it covers:
- Template for documenting rule violations
- Monthly review checklist
- FAQ about exceptions
- Valid vs invalid reasons for exceptions
- Guidelines for tracking technical debt

**When to reference**: When documenting a necessary rule violation

Request in chat: `@rule army-portal-exceptions`

---

## How to Use These in Cursor

### Option 1: Automatic Loading (Critical Rules)

The critical rules file loads automatically in every Cursor session. No action needed.

### Option 2: Manual Reference in Chat

When working on a specific task, request the relevant rule:

```
@rule army-portal-sdk-patterns

// or

@rule army-portal-code-templates
```

### Option 3: Reference by Section

Ask Cursor to use a specific section:

```
"Follow the React Component Template from @rule army-portal-code-templates"

"Use the query formatting pattern from @rule army-portal-sdk-patterns"
```

### Option 4: Pre-Commit Check

Before finishing work:

```
"Run the pre-commit checklist from @rule army-portal-workflow"
```

---

## File Installation

### Step 1: Create Directory

In your project root, create the directory:

```bash
mkdir -p .cursor/rules
```

### Step 2: Copy Files

Copy all five `.mdc` files into `.cursor/rules/`:

```bash
cp army-portal-*.mdc .cursor/rules/
```

### Step 3: Verify

Check that all files are in place:

```bash
ls -la .cursor/rules/
```

You should see:
- `army-portal-critical-rules.mdc`
- `army-portal-sdk-patterns.mdc`
- `army-portal-code-templates.mdc`
- `army-portal-workflow.mdc`
- `army-portal-exceptions.mdc`

### Step 4: Commit to Git

```bash
git add .cursor/rules/
git commit -m "Add Cursor rules for Army Portal SDK project"
```

---

## Understanding .mdc File Format

### Frontmatter (YAML Header)

Each `.mdc` file starts with YAML frontmatter:

```yaml
---
alwaysApply: true
description: "What this rule file covers"
---
```

### Frontmatter Options

| Key | Value | Meaning |
|-----|-------|---------|
| `alwaysApply` | `true` | Load in every Cursor session (token-expensive) |
| `agentRequested` | `true` | Load only when agent requests with `@rule` |
| `description` | string | Tooltip shown when selecting the rule |

### Why Split Into Multiple Files?

**Token Efficiency**: Cursor has a context window. Loading all rules in every session wastes tokens. By splitting:

- `alwaysApply: true` = Only critical rules (~200 words) always load
- `agentRequested: true` = Detailed patterns load only when needed

**Result**: Faster sessions + more context for your actual work.

---

## Which File Should I Reference?

### "I'm creating a React component"
→ `@rule army-portal-code-templates` → React Component Template

### "I need to query records"
→ `@rule army-portal-sdk-patterns` → Query Formatting

### "How do I use sys_id?"
→ `@rule army-portal-sdk-patterns` → sys_id Handling

### "I need a service method"
→ `@rule army-portal-code-templates` → Service Layer Template

### "Is my code ready to merge?"
→ `@rule army-portal-workflow` → Pre-Commit Checklist

### "I need to violate a rule"
→ `@rule army-portal-exceptions` → Exception Template

### "What are the critical rules?"
→ Already loaded automatically in every session

---

## Maintenance

### Monthly Review

- Review `.cursor/rules/army-portal-exceptions.mdc` for open violations
- Either fix them or extend the target date (max 2 months)
- Update status (OPEN / IN-PROGRESS / BLOCKED)

### On SDK Update

- Update ServiceNow SDK version in `package.json`
- Run build to auto-update `keys.ts`
- Check SDK changelog for breaking changes
- If new patterns needed, update relevant `.mdc` file
- Commit changes to `.cursor/rules/`

### Quarterly Review

- Scan all files for outdated patterns
- Check for new rules that should be added
- Gather Cursor feedback (common errors/questions)
- Update frontmatter if token usage changes

---

## Troubleshooting

### "Cursor isn't loading my rules"

**Check**:
1. Files are in `.cursor/rules/` (not `.cursor/` directly)
2. Files have `.mdc` extension (not `.md`)
3. Files have correct YAML frontmatter
4. Restart Cursor IDE

### "I can't find a specific pattern"

Use Cursor's search:
1. `Cmd+K` (or `Ctrl+K`)
2. Type `@rule`
3. See list of all available rules
4. Select the one you need

### "My file is too long / too short"

- If `alwaysApply: true` file > 300 words → Move content to `agentRequested: true` file
- If `agentRequested: true` file < 50 words → Maybe combine with related file

### "I want to disable a rule temporarily"

Don't. Instead:
1. Document the exception in `army-portal-exceptions.mdc`
2. Add TODO comment in code with target fix date
3. This keeps your intent transparent

---

## Team Sharing

These files are version-controlled in `.cursor/rules/`. When you commit:

1. **All team members** get the same rules
2. **New developers** have instant context on your standards
3. **Code reviews** reference the same patterns
4. **Onboarding** is faster

---

## References

- **Cursor Docs**: https://cursor.sh/docs/custom-instructions
- **MDC Format**: Cursor's `.mdc` format for project-scoped rules

---

**Setup Complete**: You're ready to use these rules in Cursor!

Next step: Open Cursor, start a chat, and reference a rule:
```
@rule army-portal-code-templates

Help me create a new React component following the template.
```

---

**Last Updated**: 2026-08-19
