# Build Sasmitha Liyanage’s portfolio

Implement a complete, responsive personal portfolio in this repository. Work through design, code, browser review, fixes and production build in this session. Give me a short plan, then proceed. Write the site copy in English, in my voice. A recruiter should understand who I am, open my strongest project and find my email within seconds.

## Start in the actual project

- Inspect AGENTS.md, git status, source, assets, fonts, package manifests, lockfile and deployment configuration. Preserve unrelated changes, existing skills and user files. Keep the current stack and package manager if present. For an empty project use Next.js App Router, TypeScript, static export and CSS custom properties with CSS Modules. Keep deployment compatible with GitHub Pages if already configured. Do not push, publish or replace an existing deployment.
- Explicitly load $ui-ux-pro-max, $cinematic-scroll-storytelling and $figma-3d-transforms from their installed SKILL.md files. Use their actual instructions and references. If a resource is missing, explain the precise fallback and continue the independent work. Never claim you ran unavailable tools.
- Before styling, run the installed UI/UX search script from its skill directory. Use the absolute project root for output. For example, after setting PROJECT_ROOT to the project’s absolute path, run

  ```sh
  python3 scripts/search.py "developer portfolio cinematic dark" --design-system --persist -p "Sasmitha Portfolio" --output-dir "$PROJECT_ROOT"
  ```

  Inspect any existing MASTER.md first. Preserve it without forcing an overwrite. Verify the result fits, then read the generated design system. Run focused searches for keyboard focus, reduced motion and the detected stack as needed. If no verified match is available, use the supplied priority rules and the direction below. Review quick-reference.md and pro-rules.md before delivery.
- Build the static page first. Apply the cinematic skill to pacing and the 3D skill to spatial composition. This assignment is a working website. Use real browser perspective and depth for the web implementation. No Figma document edit is requested. Never invent Figma access or report Figma changes.

## Art direction — Night Train through Sri Lanka

Take the night-train detail from my GitHub profile and turn it into one memorable interaction. Keep my name and my work dominant. Use a dark editorial layout with the restraint of a printed railway timetable and the movement of a landscape seen through a carriage window.

Use near-black #0B0F0C, soft white #F5FFF8, muted sage #B5C7BC and signal green #50CE88 as semantic tokens. Use dark ink on solid green buttons. Start with a distinctive sans such as Space Grotesk for large type, a readable system sans for body copy and a restrained mono for stop numbers. Reuse suitable local fonts. Aim for a 12-column desktop grid, a 1200–1360px content area and 20–24px mobile gutters. Use fluid typography and deliberate line breaks. No profile photo, generic astronaut, fake terminal, purple neon, endless logo marquee, glass panels everywhere or decorative cursor replacement.

### Opening frame

Use a small original SL monogram, Work, About, Toolkit and Contact links, and an accessible motion toggle. Place the following in the first viewport, visible before any canvas loads.

- H1 “Sasmitha Liyanage” set large across two deliberate lines on desktop.
- “Full Stack Developer · Sri Lanka”
- “I build web apps from the first screen to the database.”
- A clear green “View selected work” anchor and a quiet “GitHub ↗” link.

On the right, draw an original layered SVG night landscape with misty hill contours, an arched railway bridge and a small train with warm windows. Let the landscape extend to the viewport edge. Use the animated gradient as the sky. Keep the left text field calm and dark. On phones place a shorter panoramic crop below the actions. Never overlay body text on bright moving pixels.

As the hero scrolls away, move the train along the bridge with scroll position. Echo the rail as a thin progress line beside the three project titles. Its active stop aligns with the project in view. Clicking a stop jumps directly to that project. Give each a real anchor, accessible name and visible current state. On phones simplify to numbered headings and normal document flow. At the footer, repeat a short stretch of the track and the lit windows. Keep this a subtle visual thread. Use plain navigation labels throughout.

### Selected work

Show the first project immediately after the hero. Use three wide editorial spreads with dominant imagery, readable descriptions, a short stack line and a direct “View repository” link. Give each a stable fragment ID. Use a sticky stack on sufficiently wide and tall screens. As each new spread arrives, let the preceding spread recede to roughly 0.94 scale. Keep links accessible by keyboard and remove stacking whenever it could obscure focus or clip content.

1. **CeylonAdvisor** — Lead with this project. “Travelers can find places to stay, book tables, rent cars and find guides across Sri Lanka. Partners manage listings and bookings from their own dashboard.” React, Vite, Tailwind CSS, Spring Boot, MongoDB. https://github.com/SasmithaLiyanage/ceylonadvisor
2. **Design Agency POS** — “A checkout and order management tool for a graphic design agency. It brings clients, projects and monthly revenue into one place.” JavaScript, React, Vite. https://github.com/SasmithaLiyanage/pos-system
3. **Gym Management System** — “An academic project for registering members, tracking memberships, managing trainers and scheduling workouts.” PHP, MySQL, HTML, CSS, JavaScript. https://github.com/SasmithaLiyanage/gym-management-system

Inspect local assets and public repository documentation for genuine screenshots. If none are suitable, create original editorial illustrations using SVG and HTML. Give CeylonAdvisor a two-sided traveler and partner composition, the POS a perforated order slip and the gym a weekly training schedule. Clearly distinguish concept illustrations from actual product screens. Avoid invented performance figures, customer names, live demos, sales data or testimonials. Never expose private repository material. Omit a self-referential portfolio card.

### About, toolkit and contact

- Introduce me as a BSc (Hons) Computer Science undergraduate in Sri Lanka. Use my line “Minimal UI. Thoughtful code. Constant motion.” once. Connect the design agency checkout and travel platform to my interest in following a feature from interface to database.
- Use a separate “Currently learning” section with three concise topics covering cloud deployment, small machine learning models and automated releases with DevOps. Avoid proficiency scores and expert claims.
- Present a typographic toolkit with understated SVG icons and visible labels. Group frontend (JavaScript, TypeScript, React, HTML, CSS, Tailwind CSS), backend (Java, Spring Boot, PHP, Laravel, Python, C#, .NET), data (MySQL, MongoDB), infrastructure (AWS, Docker, Vercel, PowerShell) and workflow (Git, GitHub, Figma, Postman, VS Code, Visual Studio, IntelliJ IDEA). Prioritize tools used in the featured work.
- End with “Have an interesting idea? Let’s connect.” Show the full email as a mailto link and include a working copy button with accessible success and failure feedback. Add GitHub, LinkedIn, Holopin and Back to top. No nonfunctional form, fake availability status, hardcoded contribution counters or missing résumé link.
- Keep content and URLs in one editable data module. Use these public details even if network access is unavailable during development. Verify any additional claims against the public profile or public repositories.

  - Email — sasmithaliyanage@gmail.com
  - GitHub — https://github.com/SasmithaLiyanage
  - LinkedIn — https://www.linkedin.com/in/sasmitha-liyanage-a58068202
  - Holopin — https://holopin.io/@sasmithaliyanage
  - Existing portfolio — https://sasmithaliyanage.github.io/ (reference only, verify deployment before setting canonical metadata)

## Animation implementation

- **Motion** — https://motion.dev/docs/react. Use the actual motion package. In React import from motion/react. Use Motion for masked hero lines, menu transitions, active navigation, button feedback and fine-pointer tilt. Keep the entrance under one second. Use gentle ease-out timing with about 80ms between lines. Avoid blocking preloaders and fake loading percentages.
- **GSAP ScrollTrigger and Lenis** — Follow the installed cinematic skill for the train, route progression and sticky project stack. Use one Lenis instance driven by one ticker, with native touch scrolling. Preserve hash links, history, keyboard and browser scroll restoration. Refresh after fonts and media settle. Remove listeners, animations, ticker callbacks and instances on unmount. Use separate wrappers for scroll scale and pointer tilt. Never let two engines animate the same property on the same element.
- **3D** — Place perspective around 1200px on the media parent, use a transparent preserve-3d inner wrapper and separate foreground, middle and background layers by about 12–36px in Z. Keep tilt within 3–5 degrees on fine pointers and return smoothly to neutral on exit. Keep project text and actions flat. Disable tilt on touch and reduced motion.
- **ShaderGradient** — https://shadergradient.co/ and https://github.com/ruucm/shadergradient. Use the official renderer and check peer versions against the project. In React use ShaderGradient inside ShaderGradientCanvas from @shadergradient/react with compatible @react-three/fiber, three, three-stdlib and camera-controls. Use the corresponding supported integration for other frameworks. Start with a slow plane in #07110E, #105344 and #50CE88, using uSpeed around 0.12. Tune it in the browser. One decorative canvas only, client-lazy-loaded, aria-hidden and pointer-events none. Cap pixel density around 1–1.5. Stop rendering when offscreen or hidden. Provide a matching static CSS sky during load, WebGL failure, context loss and reduced motion. No iframe or dependence on a remote editor.
- Respect prefers-reduced-motion at startup and when it changes. Default to static for reduced motion. The motion toggle should persist the visitor’s choice. When motion is off, disable smooth scrolling, loops, scrubbing, pinning, transforms and animated shaders. All content should remain readable with JavaScript disabled.

## Finish and verify

Add semantic landmarks, one H1, a skip link, visible focus, keyboard-operable mobile navigation with Escape and focus return, 44px targets, readable contrast, reserved image space and responsive assets. Include a descriptive page title, meta description, favicon and original static social preview. Keep the shader and animation bundles out of the critical text-rendering path.

Run the available lint, type checks, tests and production build. Inspect the running site at 360, 390, 768, 1024 and 1440px widths plus a short laptop viewport. Check the hero crop, every project anchor, reverse scrolling, mobile menu, copy-email failure, keyboard traversal, reduced motion, no WebGL, JavaScript disabled and console errors. Take desktop and mobile screenshots when supported. Review them, fix issues, then rerun affected checks.

Deliver the working files, a concise change summary, exact run/build commands, the content file location, screenshots if available, and any checks that could not be completed. Be explicit about any substituted artwork or unavailable integrations. Finish the implementation before replying.
