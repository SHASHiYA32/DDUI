# DD/UI

Soft UI (neumorphic) React components in the shadcn style: one Tailwind file each, copied into your project. 60 components, 6 page templates, 13 decorative effects, light and dark modes, five color themes.

Requires Tailwind CSS v4.

## Use

```bash
npx ddui-cli@latest init            # adds the theme to your global CSS
npx ddui-cli@latest add button      # adds only the button
```

## Develop

```bash
npm install
npm run dev        # website on http://localhost:3000
npm run build      # static site in web/out
```

## Publish a new version

```bash
npm run registry
npm publish -w ddui-cli             # or: npm stage publish, then approve it
```

## Folders

| Path | Contents |
| --- | --- |
| `registry/ui/` | One file per component. Edit here only. |
| `registry/theme.css` | Tokens and animations written into the user's CSS |
| `registry/lib/` | Shared helpers |
| `packages/cli/` | The `ddui-cli` npm package |
| `web/` | Website and docs |
| `web/public/brand/` | Logo files (SVG and PNG) |
| `web/examples/<component>/` | Live examples. Each file is both the preview and the sample code. Start it with `// title:` and `// description:` lines. |
