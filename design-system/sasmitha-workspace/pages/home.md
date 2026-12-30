# Sasmitha’s developer workspace

The portfolio uses a white canvas in both system themes, Geist for copy and headings, and Geist Mono for technical annotations. The text color is #111111. Interactive blue is #205DE1. Orange, green and lavender belong to the four pixel assistants and project illustrations.

The desktop grid is 1192px wide at most. The name occupies 53% of the hero grid. The unedited 400px portrait has a white inset and technical corner markers. Below 801px, the name and role precede the portrait and actions. Target sizes start at 44px.

Use native links for all primary destinations. The command dialog supports Ctrl+K or Cmd+K, arrows, Enter and Escape. Each toolkit group has one Tab stop and supports Left, Right, Home and End. The motion setting is stored locally and honors reduced motion by default.

## Build and review

Run from the project root with the npm registry available.

```sh
npm ci --legacy-peer-deps
npm run effects
npm run dev
```

Run the static export and checks separately.

```sh
npm run lint
npm run build
node scripts/check-export.mjs
npm run review
```

The review script uses Google Chrome Stable. Set CHROME to an alternative Chromium executable if necessary. It serves the export on loopback and saves eight screenshots in review/. The Pages workflow installs the WebGL and scroll dependencies before building. Without those packages, local builds use CSS gradients and Lenis with a native scroll timeline. Motion handles component interactions in both configurations.

Edit app/data.ts for content and links. Project illustrations are original concepts, not screenshots of the products.
