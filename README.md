# Neeshan Ismath — Portfolio

A local portfolio built with Next.js App Router, TypeScript, Tailwind CSS, and Motion. No backend, database, or paid service is required.

## Run in VS Code / CMD

```cmd
cd /d "D:\Projects\Portfolio"
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3000
```

Visit http://127.0.0.1:3000. Keep the terminal open. Ctrl+C stops the server. A restart of the PC stops it too.

## Production check

```cmd
npm run build
npm start -- --hostname 127.0.0.1 --port 3000
```

Stop the development server before starting production on the same port.

Turbopack is the default production bundler. `npm run build -- --webpack` is the supported alternative for local builds. The repository keeps Vercel’s standard `npm run build` entry point. A dashboard override can select a different command or Node.js version. [Next.js CLI](https://nextjs.org/docs/app/api-reference/cli/next) · [Vercel build configuration](https://vercel.com/docs/builds/configure-a-build)

## Edit content

- `src/app/projects.ts`: selected project details, technologies, source links.
- `src/app/page.tsx`: homepage, experience, skills, contact links, and project dialogs.
- `src/app/globals.css`: theme, layouts, responsive styles, and CSS motion.
- `src/app/layout.tsx`: page title and description.
- `public/Neeshan-Ismath-CV.pdf`: downloadable original CV.
- `preview/dinescore-desktop.png` and `preview/dinescore-mobile.png`: local screenshots of the featured portfolio card.

DineScore is the featured Full stack project. The portfolio uses a planning-stage label because the available evidence did not establish a development milestone. Its case study describes Neural Interactive’s product plans, and its concept illustration uses fictional restaurant and rating examples.

Contact uses email links and clipboard copy; no form submission service is configured. GitHub and LinkedIn link to the profiles in the CV. Projects without public URLs have a case study and email contact rather than a fabricated demo link.

Motion can be paused in the footer and respects the operating system's reduced-motion preference. Project dialogs support Escape, backdrop closing, native focus trapping, and keyboard controls.

## Production release

Vercel is configured to deploy `main` from `neeshan-ibn-ismath/Portfolio` automatically using Node.js 24.x, the Next.js framework preset, and the default install and build commands at the repository root. The production URL is [neeshan-ismath.vercel.app](https://neeshan-ismath.vercel.app/).

Before the DineScore release, the production site returned HTTP 200 and displayed Clip Studio. GitHub reported a successful Vercel deployment for source commit `6a5fa90997fd58c67ecf45cedeea81364e92e67b`. Use that source commit to identify the known-good deployment when reviewing rollback options. [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback)

## Dependency audit

On 1 December 2026, the full audit reported 10 affected dependency entries (2 critical, 1 high, 7 moderate). The production-only audit reported one affected package, Next.js. npm counts packages and their affected dependents separately from advisory IDs. A clean `npm ci` installed 363 packages after remediation. `npm audit`, `npm audit --json`, and `npm audit --omit=dev` each reported zero findings.

| Package and scope | Patched version installed | Reason |
| --- | --- | --- |
| `next` 16.3.8, direct production | 16.4.6 | Covers all of the Next.js advisories below within the same framework major. |
| `eslint-config-next` 16.3.8, direct development | 16.4.6 | Aligns Next.js lint tooling with the framework. |
| `cross-spawn` 7.0.6, transitive development | 7.1.2 | Fixed in 7.1.0. The issue requires untrusted arguments passed to a Windows batch file. ESLint uses this dependency in development, and the portfolio has no request-to-shell path. [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m) |
| `zod` 4.6.5, transitive development | 4.6.7 | Fixed in 4.6.6. Oversized untrusted collections can consume memory during validation. Here, Zod comes from the React Hooks lint tooling. [GHSA-mrhx-c7xc-m3w5](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5) |
| `minimatch` 10.2.6, transitive development | 11.0.10 | Fixed in 11.0.1. Untrusted glob patterns can consume excessive resources in the affected matching mode. The TypeScript ESLint toolchain owns this dependency. Its update from 8.71.0 to 8.74.0 cleared the related moderate entries for `typescript-eslint`, `@typescript-eslint/eslint-plugin`, `parser`, `type-utils`, `typescript-estree`, and `utils`. The separate 3.1.5 branch is outside the advisory’s affected range. [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) |

### Next.js advisory applicability

The portfolio prerenders its routes. Its optimized portrait and local SVG logo come from checked-in assets, and its configuration defines no remote image sources. It has no Server Actions, Cache Components, upstream response forwarding, or Edge routes setting cookies.

| Advisory | Severity | First patched Next.js 16 release | Condition and portfolio exposure |
| --- | --- | --- | --- |
| [GHSA-2464-fhr4-w9xw](https://github.com/advisories/GHSA-2464-fhr4-w9xw) | Critical | 16.4.1 | Image Optimization on glibc Linux with a vulnerable native image library. The original lockfile already resolved `sharp` 0.35.5, the vendor’s stated mitigation. The framework upgrade also clears the package advisory. |
| [GHSA-673q-mjm6-r5xr](https://github.com/advisories/GHSA-673q-mjm6-r5xr) | Critical | 16.4.1 | Requires a Cache Components function returning multiple typed arrays. The portfolio has no such function. |
| [GHSA-p3m5-59mp-jv5r](https://github.com/advisories/GHSA-p3m5-59mp-jv5r) | High | 16.4.1 | Requires an App Router application with a Server Action. The portfolio uses client-side handlers. |
| [GHSA-mfr8-8qww-v76h](https://github.com/advisories/GHSA-mfr8-8qww-v76h) | Moderate in npm and GitHub, high in the Next.js bulletin | 16.4.5 | Requires a root-parameter-sensitive cached function called directly and through `unstable_cache()`. The portfolio uses neither API. |
| [GHSA-vc7v-qv4w-wrv8](https://github.com/advisories/GHSA-vc7v-qv4w-wrv8) | Moderate | 16.4.5 | Requires nested Cache Components functions with root parameters. The portfolio has no such cache or route. |
| [GHSA-7qx7-33qx-rqx2](https://github.com/advisories/GHSA-7qx7-33qx-rqx2) | Moderate | 16.4.5 | Requires attacker-controlled image bytes from a permitted source on a self-hosted optimizer. The portfolio uses repository assets and accepts no image uploads. |
| [GHSA-f3mh-rxg3-f5g2](https://github.com/advisories/GHSA-f3mh-rxg3-f5g2) | Moderate | 16.4.5 | Requires an Edge route that sets a sensitive cookie. The portfolio has no such route. |
| [GHSA-pc58-hwjq-p385](https://github.com/advisories/GHSA-pc58-hwjq-p385) | Moderate | 16.4.5 | Requires unchanged forwarding of an upstream response on a self-hosted deployment behind a compatible reverse proxy. The portfolio forwards no upstream responses. |
| [GHSA-rhh4-g77r-r9qj](https://github.com/advisories/GHSA-rhh4-g77r-r9qj) | Moderate | 16.4.5 | Requires security-sensitive binary arguments to a shared `use cache` function. The portfolio has no such cache. |

The vendor also fixed shared page-shell cache poisoning in specific self-hosted Cache Components routes in 16.4.5. The portfolio lacks those prerequisites, and 16.4.6 includes the fix. [November 2026 Next.js security bulletin](https://nextjs.org/blog/november-2026-security-release)

## Technical remediation

Starting point was `main` at `6a5fa90997fd58c67ecf45cedeea81364e92e67b` with the accepted DineScore changes in the working tree.

### Production build

- **PASS** outside the Codex sandbox on Windows. A cold default build passed on Next.js 16.3.8. After upgrading to 16.4.6, cold Turbopack builds passed on Node.js 24.22.3 and 26.13.1. The Webpack build also passed.
- **FAIL** inside the Codex sandbox. Both Next.js versions reported that the Node process exited before Turbopack could connect during PostCSS processing. A separate Node parent and child loopback probe reproduced `EACCES` in the sandbox and connected successfully on the Windows host. The earlier host failure did not reproduce in this run, and its cause remains unconfirmed.
- **NOT VERIFIED** on Vercel. The repository has no build command override. Keep the default `npm run build` for production. The Vercel dashboard settings and a hosted build require separate verification.

### Motion

Previously, server HTML used the default motion state while the initial client render read the operating system setting. React reported mismatched attributes and transforms. The motion preference now uses a shared server and hydration snapshot, followed by a live media query subscription. CSS suppresses entrance transforms and animations before hydration for people who prefer reduced motion. The footer preference still applies independently. [React external store and hydration guidance](https://react.dev/reference/react/useSyncExternalStore)

### Local release verification

- **PASS** for the clean install, both audits, ESLint (`npm run lint`), TypeScript (`tsc --noEmit --incremental false`), and `git diff --check`. npm still reports the existing ESLint 9 deprecation and the `unrs-resolver` postinstall script’s missing allowlist entry. These did not affect verification.
- **PASS** in headless Chrome against `npm run dev` and the default production build served with `npm start`. Checked both initial motion settings across reloads, runtime changes, manual pause and resume, and first paint with framework scripts blocked. Neither preview reported a hydration mismatch.
- **PASS** for the four project cards, all filters and project dialogs, navigation, hero animation, portrait, CV response bytes, email links and clipboard copy. Layout and focus checks covered 1440px, 1024px, 768px, 390px, and 320px. The mobile capture matched the saved image pixel for pixel. The desktop capture retained the same layout and dimensions with slight text rasterization differences.

**Technical release readiness — READY.** The production preview was verified locally. Deployment and Vercel settings are outside this verification.

## Earlier validation

- Production build and TypeScript compilation pass.
- Browser reviewed at desktop, 768px tablet, and 390px mobile widths, with no page-level horizontal overflow.
- All project filter and AI/full-stack filter states checked; case study opening and Escape closing verified.
- In-page navigation targets, email copying, and motion pause/resume controls checked.
- CV URL returns a PDF and its SHA-256 matches the supplied original.
- Browser reported no runtime errors during the checks.
