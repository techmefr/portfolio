# ADR 0003 — Independent frontend and CMS deployments with Nidril

Status: direction approved 2026-12-30; migration and Vault implementation remain pending. Supersedes only the future monorepo target, not the existing editorial contract in ADR 0002. Do not split until CMS security, lockfile, integration and recovery gates pass.

## Context and decision

Deploy frontend and backend independently with Nidril. Preserve the existing repository/history, current production routes and editorial assets. Proposed names: keep `techmefr/portfolio` as the frontend (avoids redirect/remote churn); extract `techmefr/gcompi-cms` as a private backend repository. Confirm naming/visibility before repository creation. No repository visibility, hosting or deployed data change is authorized by this ADR itself.

- Front: current Astro source, static editorial content, design-system catalogs, build-only REST client, publishing/release tooling, independent CI/package lock. Serve only immutable generated output via Caddy. No runtime CMS credentials in the public frontend.
- Back: Strapi application, schema/migrations, PostgreSQL and uploads, infrastructure, backups/restore, Dockerfiles and independent CI/package lock. Administrative and API access remain private by default. Separate application role from PostgreSQL administrative role. Keep media publication deliberate; don't expose admin or backups.
- Boundary: version the published FR/EN REST response contract, authentication and event schema; contract fixtures run on both repos. The CMS publishes an authenticated event over a private route to trigger the front build in Nidril. Front uses read-only published content token, fetches data at build and switches static release only after a successful validated build. Retry/reconcile after restart, coalesce events, preserve prior release and prevent duplicate or concurrent writes. No shared source checkout or shared database access from front.

## Secrets Vault

A central secrets manager accessible only by authorized deployment identities, not a public API proxy or shared environment file. Vault product not yet selected (e.g. OpenBao/HashiCorp Vault or an equivalent reviewed Nidril integration); not Vaultwarden. Separate paths/roles for environments and workloads:

| Service identity | Read access | Explicitly excluded |
|---|---|---|
| CMS runtime | Its own app keys, token salts, JWT and encryption secrets, DB app credential, outgoing webhook authentication | DB admin credential, front deployment credentials |
| DB provisioning / backup operator | Separate scoped DB admin or backup credentials as required | Front credentials and CMS runtime secrets unrelated to operation |
| Front build worker | Published-only CMS read token; inbound webhook verification secret via worker identity as required | CMS admin, DB, signing keys, draft tokens |
| Preview (if approved) | Dedicated read-only draft token in private preview worker only | Public/static build and browser |
| Nidril control plane | References/leases and narrowly delegated service policies | No blanket plaintext secret access for every agent |

Use TLS/private connectivity, separate short-lived workload identities where supported, least-privilege ACLs, rotation, access audit/redaction, recovery and health checks. Use existing agent certificate architecture where supported after review; never store bootstrap or unseal/recovery material in repository, artifact or logs. Inject secrets only into required service/process, not Docker build arguments, frontend bundles or public CI. Keep Strapi encryption keys stable across backup restoration unless rotation is explicitly supported. Vault availability, authentication, backup/unseal/recovery and rotation must be tested before a production dependency; no secret values in this ADR.

## Gated migration

1. Finalize current CMS PR, reproducible lockfiles, audit and Node 22/architecture builds, restricted REST access, real FR/EN editorial integration, protected draft preview, webhook and backup restore.
2. Inventory paths, CI/workflows, scripts, media and Git history to extract. Record a known-good commit; test extraction and route parity in disposable private checkouts. Preserve author/history where practical, no force push to existing main, no loss of issues/PRs. Plan compatible REST contract and split CI test fixtures.
3. Build backend and frontend independently against disposable credentials and database. Verify cross-repo contract, publication on publish/unpublish/delete, webhook rejects incorrect credentials, static output contains no tokens/drafts, fallback on failed build, restore and rollback. Validate x64/arm64 as required by target hosts.
4. Configure two Nidril projects against the confirmed repository names and deploy identities. Test Vault access-denial matrix, secret rotation, private networking, Caddy/TLS, data and static rollback in staging. No public activation without approval.
5. Cut over only after both repos pass CI and target-environment acceptance, backups and recovery plan; keep old repository layout/deployment available until verified. Remove obsolete paths only in separate reviewed PRs.

The independent UI registry remains a later project; no UI extraction or animation work blocks CMS. No Vault product installation, new GitHub repository, secret generation or live deployment has been performed by this document.
