# AGENTS.md — Mandatory Workflow & Project Guardrails

Every future session working in this repository **must** follow this workflow without exception.

---

## 1. Mandatory 3-Step Process

### Step 1: Read Project & Memory Files First
Before proposing work, inspecting code, or making decisions, read:
- [PROJECT.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/PROJECT.md)
- [MEMORY.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/MEMORY.md)
- [TASKS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/TASKS.md)
- Relevant specifications: [DESIGN_SYSTEM.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/DESIGN_SYSTEM.md), [PAGE_LAYOUTS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/PAGE_LAYOUTS.md), [ANIMATION_SPEC.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/ANIMATION_SPEC.md), [ASSETS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/ASSETS.md).

### Step 2: Propose Next Task & Get Explicit Approval
- Propose the next task (from [TASKS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/TASKS.md) or user request) with its exact scope, target files, asset/credit cost (if any), and acceptance criteria.
- **STOP and wait for explicit user approval** before:
  - Creating, editing, or deleting source code files
  - Changing visual design, layout, or motion behavior
  - Generating images/videos or spending credits/quota (e.g. Google Flow)
  - Installing, upgrading, or removing npm dependencies or CLI tools
  - Starting a new phase or expanding scope

### Step 3: Execute Within Approved Scope, Verify & Update Docs
- Work **strictly** within the approved task scope.
- Verify changes after the final edit:
  - Run `npm run build` (`tsc --noEmit && vite build`)
  - Verify rendered desktop (`1440×900`) and mobile (`390×844`) layouts, zero horizontal overflow, zero console errors, and interactive states in a browser when UI/motion/assets change.
- Update all affected Markdown files ([TASKS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/TASKS.md), [MEMORY.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/MEMORY.md), [PROJECT.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/PROJECT.md), [DESIGN_SYSTEM.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/DESIGN_SYSTEM.md), [PAGE_LAYOUTS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/PAGE_LAYOUTS.md), [ANIMATION_SPEC.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/ANIMATION_SPEC.md), [ASSETS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/ASSETS.md)) with completed progress, timestamp references, decisions, and any remaining issues.

---

## 2. Non-Negotiable Rules

1. **Separate Facts from Guesses**: Never present inferred fonts, unseen mobile layouts, or unmeasured animation timings as verified reference observations; always cite timestamps (`V1`/`V2`) when documenting video observations.
2. **Never Bypass Access Controls**: Never attempt to bypass Cloudflare, CAPTCHAs, or anti-bot checks on `preview.themeforest.net` or any external site.
3. **Preserve Original Reference Media**: Never modify or delete original reference videos under `C:\Users\admin\Documents\PRC_SURGICAL`.
4. **Ignore Non-Site Recording UI**: Never recreate ChatGPT UI, Chrome browser chrome, or Envato preview bars from reference recordings.
5. **Preserve Reusability**: Keep branding, colors, typography, layout widths, and motion tokens parameterized via CSS custom properties (`tokens.css`, `motion.css`), `ThemeProvider`, and `siteConfig.ts`.
6. **Original or Licensed Assets Only**: Never scrape or redistribute copyrighted ThemeForest images; record every asset's source, prompt, and license in [ASSETS.md](file:///c:/Users/admin/Documents/PRC_SURGICAL/herbal%20products/ASSETS.md).
