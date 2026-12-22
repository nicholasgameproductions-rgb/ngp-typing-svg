# NGP Typing SVG

[Open the editor](https://ngp-typing-svg.nicholasgameproductions.workers.dev/) · [NGP Hub](https://nicholasgp.lol/)

Make animated typing text for GitHub profiles, websites or Discord. The project includes a web editor, SVG and GIF rendering, and a small HTTP API with no external runtime dependencies.

## Make an animation

1. Enter one phrase per line. Choose **SVG** for a scalable image or **GIF** for a destination that needs an animated bitmap.
2. Select **Fit canvas** if the preview clips your text. **Undo fit** restores the previous size.
3. Copy the embed code or download the image. **Copy edit link** includes the phrases and settings in the link, so share it only with people who should see them.

**Undo** and **Redo** keep the last 30 edits, including resets and format changes. For a checkpoint that survives reloading the tab, use **Save draft** and **Restore**. The [Hub editor](https://nicholasgp.lol/typingsvg/) has its own tab storage.

## Quick example

```markdown
![Typing text](https://ngp-typing-svg.nicholasgameproductions.workers.dev/api?lines=hello+world%3Bbuilding+something&color=E5B6CB&center=true&width=600)
```

![Typing text](https://ngp-typing-svg.nicholasgameproductions.workers.dev/api?lines=hello+world%3Bbuilding+something&color=E5B6CB&center=true&width=600)

## Deploy

In [Cloudflare Workers & Pages](https://dash.cloudflare.com/), create a Worker by connecting this repository. Use `npx wrangler deploy` as the deploy command; no build command is required. Alternatively run `npx wrangler login` then `npm run deploy` locally.

## Discord and GIFs

Choose **Discord / GIF URL** in the editor or use `/typing.gif?lines=Hello+world&center=true&color=e5a7bb`. The `/api?format=gif&lines=Hello+world` form works too. Paste the direct URL in Discord, or download and upload the GIF if Discord does not unfurl it.

GIFs use a built-in pixel font (ASCII plus a few extra characters), binary transparency, a maximum canvas of 1200×300, up to 100 sampled frames and a maximum animation duration of 120 seconds. Font family, font weight and fractional alpha are SVG-only. Original SVG URLs are unchanged.

## Local development

Node.js 20 or newer is required. Run `npm test` to check the generator, and `npm start` to serve it on http://localhost:8787. Set PORT to override the default.

## API and embed options

Open your deployed Worker URL to customize your SVG, copy the Markdown/HTML embed or download the animated image.

```markdown
![NGP Typing SVG](https://YOUR-WORKER.workers.dev/api?lines=Nicholas+Game+Productions%3BBuilding+cool+stuff&color=A9C7FF&center=true&width=600)
```

The API is available at `/api`, `/svg`, `/typing.svg`, and `/?lines=...`.

| Option | Default | Meaning |
|---|---|---|
| lines | NGP sample text | Text separated by semicolons |
| separator | ; | Custom separator |
| width | 500 | Canvas width or semicolon-separated widths |
| height | 64 | Canvas height |
| size | 24 | Font size |
| font | monospace | Local SVG font family |
| color | E6EDF3 | Hex text color |
| background | 00000000 | Hex background |
| duration | 3500 | Per-line duration in ms |
| pause | 500 | Extra hold in ms |
| delay | 0 | Delay before lines in ms |
| center | false | Horizontal centering |
| vCenter | true | Vertical centering |
| repeat | true | Loop |
| multiline | false | Stack lines |
| groups | none | Comma-separated group sizes |
| widthSpeed | false | Scale duration by width |
| letterSpacing | normal | Numeric spacing |
| padding | 8 | Padding |
| weight | 500 | Font weight |

The generator supports up to 16 lines, 100 graphemes per line, 2400×1200 dimensions, and 30 seconds per timing setting. SVG animation support and font availability vary by viewer. No external fonts are fetched. Static GitHub Pages alone cannot serve the dynamic API.

Nicholas Game Productions · NGP Typing SVG

`/admin/` opens the typing service section of the existing protected NGP administration hub. No admin credentials are accepted by the public image generator.
