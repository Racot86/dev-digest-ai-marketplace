---
name: onion-architecture
description: "Onion / ports-and-adapters layering for backend code. Use when adding or reviewing a backend module — placing routes, services, repositories and adapters, deciding where a DB query or an external SDK call may live, wiring dependency injection, or defining a new port. Enforces the dependency rule (imports point inward) and shows how to gate it with dependency-cruiser. NOT for frontend code (use frontend-architecture)."
version: "1.0.0"
---

# Onion Architecture — backend layering

## Repository rules come first

Before applying anything here, read the target repository's own architecture documentation
(`CLAUDE.md`, `AGENTS.md`, `docs/`, ADRs, and the guides nearest the code you touch). Where it
differs from this skill — layer names, folder layout, allowed exceptions — the repository wins.
This skill is the fallback for what the repository does not specify. Folder names below are
examples; map each ring onto the folders the repository actually uses.

For sources and further reading, see [README.md](README.md).

## The one rule

**All imports point inward.** A file may depend on layers more central than itself, never on a
layer further out. This is the Dependency Inversion Principle: inner layers declare interfaces
(ports), outer layers implement them, and a composition root wires them together.

```
  Transport (HTTP routes, CLI, queue consumers)      ← outermost
    Infrastructure (adapters, repositories, DB)
      Application (services, use cases)
        Ports (interfaces)
          Domain core (pure logic)                   ← innermost

  Composition root: binds ports to adapters
```

The composition root is the **only** place allowed to know both a port and its concrete
adapter, because its job is to bind them.

## Layer map

| Layer | Typical location | May import | Must NOT import |
|-------|------------------|-----------|-----------------|
| Domain core | `domain/`, a pure engine package | itself, shared types | web framework, ORM, DB driver, vendor SDKs, filesystem, network |
| Ports | `ports/`, shared contracts | other shared types | anything concrete |
| Application | `services/`, `use-cases/` | domain, ports, own repository interface | concrete adapters |
| Infrastructure | `adapters/`, `repositories/`, `db/` | ports, domain, drivers, SDKs | feature services and routes |
| Composition root | `container.ts`, `main.ts` | everything | — |
| Transport | `routes/`, `controllers/` | application services, request/response schemas | adapters, DB schema |

Details and a "where does it go?" cheatsheet: **[layer-map.md](layer-map.md)**.

## Decision framework

Apply in order:

1. **External call** (HTTP, DB, git, an LLM, a CLI)? Put it behind a **port**, implemented by
   an **adapter**. Never call an SDK from a service or a route.
2. **DB query?** It lives in a repository, the only code that touches the schema and the ORM.
   Return domain objects, not query builders.
3. **Business orchestration?** It lives in an application service that depends on interfaces,
   never on a concrete adapter class.
4. **HTTP wiring?** Routes only: validate input → call one service → map the result.
5. **Pure domain logic?** It lives in the core, with side effects injected.
6. **Cross-module need?** Go through a public interface or the composition root, never through
   another module's internal files.

## Adding a new external dependency

1. **Define the port first**, in the application's language, with no vendor name in it.
2. **Implement the adapter** that wraps the SDK.
3. **Add a fake** for tests.
4. **Wire it in the composition root**, with a way for tests to override it.
5. Services consume the port; they never see the SDK.

## Enforcement

A rule that is only remembered erodes. In TypeScript/JavaScript repositories the dependency
rule can be checked with `dependency-cruiser`; see **[enforcement.md](enforcement.md)** for a
starting config. If the repository already has an architecture gate (script, lint rule, CI
job), run that one. Do not add new tooling or dependencies without being asked.

## Existing violations

Report them; do not silently "fix" drift outside the scope of your task, and do not treat it as
permission to add more. Record legitimate exceptions explicitly, with the reason.
