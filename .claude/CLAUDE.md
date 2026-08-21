# Army Portal - ServiceNow SDK Project

## Project Overview

**Name**: Army Portal
**Type**: ServiceNow NOW SDK Application
**SDK Version**: 4.10.1 (with AI agent support enabled)
**Scope**: `x_snc_army_portal`
**Primary Use Case**: Incident management via React frontend with ServiceNow backend

---

## Quick Start for AI Agents

### You Are Working On

A ServiceNow application with:
- **Frontend**: React + TypeScript client-side application
- **Backend**: TypeScript server with Fluent DSL (infrastructure-as-code)
- **SDK**: ServiceNow NOW SDK 4.10.1 (full TypeScript support)
- **Authentication**: ServiceNow instance at demoalectriallwfaa157475.service-now.com

This file is the single source of truth for development rules on this project (it replaces the old separate `.cursorrules` / `.clauderules` files, which have been removed).

---

## Critical Rules (Read First)

**NEVER**:
1. Fabricate sys_ids (always use `Now.ID['descriptive-key']`) — a common LLM hallucination is a made-up 32-char hex string
2. Hardcode instance-specific values (URLs, user IDs) — use `Now.ref()` with coalesce keys instead
3. Import the `Now` global — it's only available in `.now.ts` files; use it directly, don't import it
4. Mismatch module vs `Now.include()` — check the API signature type (function vs string) before choosing

**ALWAYS**:
1. Use try/catch for async operations
2. Follow the Service Layer pattern (services/ directory for business logic, components only handle UI)
3. Use TypeScript strict mode (explicit types on all functions)
4. Keep components pure (use `setState`, not direct mutations)

---

## Project Structure

```
demoalectriallwfaa157475_apps/
├── .env                          # Instance credentials (not in git)
├── .claude/
│   ├── CLAUDE.md                 # This file — primary agent guidance
│   └── README.md                 # How to use this file / doc structure
│
├── src/
│   ├── client/                   # React frontend
│   │   ├── components/           # React components (PascalCase)
│   │   │   ├── IncidentList.tsx
│   │   │   ├── IncidentForm.tsx
│   │   │   └── IncidentDetail.tsx
│   │   ├── services/             # API services (IncidentService pattern)
│   │   │   ├── IncidentService.ts
│   │   │   ├── UserService.ts
│   │   │   └── types.ts
│   │   ├── utils/                # Utility functions
│   │   │   └── apiHelper.ts
│   │   └── App.tsx               # Root component
│   │
│   ├── server/                   # TypeScript server
│   │   ├── controllers/          # Request handlers
│   │   └── utils/                # Server utilities
│   │
│   ├── fluent/                   # ServiceNow Fluent DSL
│   │   ├── ui-pages/             # UI pages (.now.ts files)
│   │   │   └── incident-manager.now.ts
│   │   ├── generated/
│   │   │   └── keys.ts           # Auto-generated sys_id map (COMMIT TO GIT)
│   │   └── index.ts
│   │
│   └── types/
│       └── index.ts              # Shared TypeScript interfaces
│
├── docs/                         # Documentation
├── tests/                        # Test files
├── package.json                  # Dependencies and SDK version
├── tsconfig.json                 # TypeScript config (strict mode enabled)
└── now.config.json               # ServiceNow SDK configuration
```

---

## ServiceNow Instance

**URL**: https://demoalectriallwfaa157475.service-now.com/
**Scope**: `x_snc_army_portal` (internal prefix: `x_snc_`)
**Admin User**: (From .env file)
**Auth Token Access**: Via `window.g_ck` in browser context

### API Endpoints

All endpoints use pattern: `/api/now/v2/table/{table}`

**Common tables**:
- `incident` — Main incident records
- `sys_user` — User records
- `change_request` — Change management (if implemented)

**Authentication**:
- Header: `X-UserToken: <value of window.g_ck>`
- Content-Type: `application/json`

---

## Key Files & Their Purposes

### Must Know

| File | Purpose |
|------|---------|
| `src/client/services/IncidentService.ts` | Service layer for incident API calls (IncidentService pattern) |
| `src/fluent/ui-pages/incident-manager.now.ts` | Fluent UI page definition; owns `Now.ID()` definitions |
| `src/fluent/generated/keys.ts` | **COMMIT TO GIT** - Auto-generated sys_id map |
| `package.json` | SDK version (currently 4.10.1); TypeScript config |
| `tsconfig.json` | **strict: true** required |

---

## Known Exceptions & Technical Debt

Rule violations that currently exist for a documented reason belong here, so agents don't "fix" them without context.

### Hardcoded sys_id in IncidentService.ts

- **Location**: `src/client/services/IncidentService.ts`, line 83
- **Violation**: Hardcoded sys_id instead of using `Now.ref()` / `Now.ID()`
- **Current code**: `const incident = { caller_id: '6816f79cc0a8016401c5a33be04be441' };`
- **Rationale**: Initial development; quick prototype for testing API connectivity
- **Correct pattern**:
  ```typescript
  // Use coalesce keys for environment-independent lookups
  const incident = {
    caller_id: Now.ref('sys_user', { user_name: 'admin' })
  };
  ```
- **Target date to fix**: 2025-03-15
- **Priority**: HIGH (breaks in other instances)

When you discover a new violation that must exist temporarily, add an entry here with: exact file/line, which rule it violates, why it's necessary (business justification, not laziness), the fix, and a target date. Mark it fixed once resolved. Review this list monthly — exceptions shouldn't stay open more than ~2 months without either being fixed or explicitly re-justified.

---

## Development Workflow

### Adding a New Feature (Example: New Service Method)

1. **Create service method** in `src/client/services/IncidentService.ts`
   - Use existing pattern (try/catch, error messages, auth headers)
   - Add explicit TypeScript types

2. **Add React component** to use the service (if UI needed)
   - Import service at top
   - Use useState/useEffect for async operations
   - Add error handling in component

3. **Pre-commit checklist**
   - [ ] Method has explicit parameter and return types
   - [ ] Error messages are user-friendly (not technical jargon)
   - [ ] No hardcoded sys_ids, URLs, or user IDs
   - [ ] Try/catch on every async operation
   - [ ] No `console.error` left in
   - [ ] TypeScript compiles with no errors
   - [ ] Tests written (if applicable)

4. **Commit & push**

### Query Formatting

ServiceNow uses special query syntax — exact formatting matters; spaces or natural-language operators cause failures.

```typescript
// ✗ WRONG — spaces, natural English syntax
const query = 'priority = 1 AND state = "new"';

// ✓ CORRECT — caret-separated, exact syntax
const query = 'state=1^priority=1';                    // Condition
const query = 'priority=1^ORDERBY updated_on^DESC';    // With ordering
```

For simple filters, prefer `URLSearchParams` over hand-built query strings:

```typescript
const params = new URLSearchParams({
  sysparm_query: 'state=1^priority=1',
  sysparm_display_value: 'true',
  sysparm_limit: '100',
});
```

---

## SDK-Specific Patterns

### sys_id Handling

**Key Point**: sys_id is sometimes a **string**, sometimes an **object** `{value, displayValue}` (depends on whether `sysparm_display_value` was requested).

```typescript
// Always extract safely:
function extractSysId(field: any): string {
  if (typeof field === 'string') return field;
  if (field && typeof field === 'object' && 'value' in field) return field.value;
  throw new Error(`Invalid sys_id format: ${JSON.stringify(field)}`);
}
```

### Now.ID vs Now.ref() vs Hardcoded sys_ids

| Scenario | Use | Example |
|----------|-----|---------|
| Defining a record you own (in Fluent) | `Now.ID()` | `Now.ID('incident-manager-page')` |
| Referencing an existing record | `Now.ref()` | `Now.ref('sys_user', { user_name: 'admin' })` |
| Querying by sys_id you already have | Extracted string | `fetch('/api/.../INC123')` |
| Never | Fabricated hex string | ~~`'a1b2c3d4e5f6...'`~~ |

```typescript
// For defining new records (in Fluent):
$id: Now.ID('incident-manager-page')

// For referencing existing records:
const admin = Now.ref('sys_user', { user_name: 'admin' })
```

`keys.ts` auto-generates the map from descriptive `Now.ID()` names to actual sys_ids — it must be committed to git so every environment resolves the same IDs.

### Authentication

```typescript
// Get auth token (window doesn't declare g_ck, so a type assertion is needed):
const token = (window as any).g_ck;

// Use in headers:
const headers = {
  'X-UserToken': token,
  'Content-Type': 'application/json',
};
```

### API Endpoint Selection

Prefer the **v2** table API (`/api/now/v2/table/{table}`) over v1 — v2 has improved error messages and response format.

### Error Response Format

```typescript
// Success response
{ result: { /* data */ }, status: 'success' }

// Error response
{ error: { message: 'Invalid query: bad query', detail: '...' }, status: 'failure' }
```

Parse defensively — check `data.error` before trusting `response.ok`:

```typescript
async function safeApiCall<T>(url: string, options?: RequestInit): Promise<T> {
  try {
    const response = await fetch(url, { ...options, headers: getAuthHeaders() });
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return data.result;
  } catch (error) {
    throw new Error(`Failed to fetch data: ${(error as Error).message}`);
  }
}
```

---

## Coding Standards & Templates

### Service Layer Template

```typescript
import type { Incident } from '../types';

export class IncidentService {
  private apiBase = '/api/now/v2/table/incident';

  async list(params?: Record<string, string>): Promise<Incident[]> {
    try {
      const query = new URLSearchParams(params).toString();
      const response = await fetch(
        `${this.apiBase}?${query}`,
        { headers: this.getHeaders() }
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      return data.result || [];
    } catch (error) {
      throw new Error(`Failed to list incidents: ${(error as Error).message}`);
    }
  }

  private getHeaders(): Record<string, string> {
    return {
      'X-UserToken': (window as any).g_ck,
      'Content-Type': 'application/json',
    };
  }
}
```

### React Component Template

```typescript
import { useState, useEffect } from 'react';
import { IncidentService } from '../services/IncidentService';
import type { Incident } from '../types';

export function IncidentList(): JSX.Element {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadIncidents = async (): Promise<void> => {
      try {
        setLoading(true);
        const data = await IncidentService.list();
        setIncidents(data);
      } catch (err) {
        setError((err as Error).message);
      } finally {
        setLoading(false);
      }
    };
    loadIncidents();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {incidents.map((incident) => (
        <li key={incident.sys_id}>{incident.short_description}</li>
      ))}
    </ul>
  );
}
```

### Fluent UI Page Template

```typescript
// incident-manager.now.ts
const form = new Form({
  $id: Now.ID('incident-form'),
  // ... form definition
});

const page = new UiPage({
  $id: Now.ID('incident-manager-page'),
  label: 'Incident Manager',
  type: 'form_view',
  form: form,
  condition: 'javascript:gs.hasRole("incident_manager")',
});

export default page;
```

---

## Common Tasks

### I need to...

**...debug a sys_id error**
→ See "SDK-Specific Patterns → sys_id Handling" above

**...add error handling to a service**
→ See "Critical Rules → ALWAYS #1" + "SDK-Specific Patterns → Error Response Format" above

**...decide where logic should go**
→ Services folder (`src/client/services/`) for business logic; components only handle UI

**...format a query correctly**
→ See "Development Workflow → Query Formatting" above

**...understand what violated a rule**
→ Check "Known Exceptions & Technical Debt" above

**...create a Fluent UI page**
→ See "Coding Standards & Templates → Fluent UI Page Template" above

---

## TypeScript & Strict Mode

**All TypeScript code requires**:
- Explicit parameter types
- Explicit return types
- `tsconfig.json` has `"strict": true`
- No `any` types (use specific types instead)

**Example**:
```typescript
// ✗ WRONG
function getUser(id) {
  return fetch(`/api/users/${id}`);
}

// ✓ CORRECT
async function getUser(id: string): Promise<User> {
  const response = await fetch(`/api/users/${id}`);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  return data.result;
}
```

---

## Tools & References

### For Agents

- **This file**: Primary development guide (START HERE)
- **Doc structure guide**: `.claude/README.md`
- **Agent routing index**: `llms.txt`

### External References

- **ServiceNow SDK Docs**: https://servicenow.github.io/sdk/
- **SDK Examples**: https://github.com/servicenow/sdk-examples
- **TypeScript Docs**: https://www.typescriptlang.org/
- **React Hooks**: https://react.dev/reference/react

---

## Frequently Asked Questions

**Q: Can I import Now?**
A: No. `Now` is only available in `.now.ts` files and shouldn't be imported.

**Q: Why use keys.ts?**
A: It auto-generates a map of human-readable names to sys_ids. Must be committed to git so all environments have same IDs.

**Q: What if I need to reference a ServiceNow record?**
A: Use `Now.ref()` with coalesce keys (field-based lookup) instead of hardcoding sys_ids.

**Q: Where should I put business logic?**
A: Services folder (`src/client/services/`). Components only handle UI.

**Q: How do I handle errors?**
A: Try/catch on every async operation. Throw user-friendly error messages (not technical jargon).

---

## Getting Help

- **Read first**: This file, all sections
- **For agent routing / multi-agent coordination**: `llms.txt`
- **For understanding the doc structure**: `.claude/README.md`
- **External help**: ServiceNow SDK documentation

---

**Last Updated**: 2026-08-19
**SDK Version**: 4.10.1
**Project Scope**: x_snc_army_portal
