# Layer map

Read this when you are unsure *where* a piece of code belongs. Paths are examples; use the
repository's own layout.

## 1. Domain core
Pure functions, entities and business rules. No I/O: no database, filesystem, network or
framework. Side effects arrive as injected interfaces, so the same code can run in a server, a
CLI or a test.

## 2. Ports / contracts
Interfaces the inner layers depend on. Name *what the application needs* (`PaymentGateway`),
never a vendor (`StripeClient`). A port with a vendor's types in its shape is a leak.

## 3. Application / services
Orchestrates a use case: resolves inputs, calls ports, persists through a repository, emits
events. Gets its dependencies by injection and never constructs adapters itself.

## 4. Infrastructure
**Adapters** wrap one SDK or external system and implement a port. **Repositories** own all
schema access and ORM queries and return domain objects. Neither knows which feature calls it.

## 5. Composition root
The single place that binds ports to adapters. Reads configuration and secrets, constructs
implementations, and lets tests override them. Also home to cross-cutting setup.

## 6. Transport
Routes, controllers, consumers. Declare input and output schemas, call a service, map the
result and errors. No business logic, no DB, no SDK.

## Cheatsheet

| Task | Goes in |
|------|---------|
| Calling a third-party API, LLM, git or a CLI | adapter behind a port |
| A SQL or ORM query | repository |
| "When X happens, do Y then Z" | application service |
| Parsing a request, shaping a response | route / controller |
| A calculation or business rule with no I/O | domain core |
| "Feature A needs something feature B owns" | B's public interface, wired at the root |
