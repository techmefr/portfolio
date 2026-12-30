## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Gcompi autonomous execution handoff

Read [docs/handoff/README.md](docs/handoff/README.md) and [docs/handoff/TASKS.md](docs/handoff/TASKS.md) before resuming the project. Execute tasks in dependency order, CMS first; inspect existing PRs and exact CI heads, preserve work, use small branches/PRs. The handoff includes CMS security, independent front and back migration, Vault/Nidril, UI registry, templates and the 23 motion patterns. Keep the task journal current with evidence and report any genuine blocker. Do not weaken tests/audit, overwrite unrelated changes or deploy/publish without the explicitly required approval. Distinguish prototypes from validated targets. Use the existing architecture and original design, not copied proprietary code/assets.
