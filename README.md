# Slidev Theme (GCE)

Custom Slidev theme used for the “Ecological Data Management” presentations.

## Features

- **Markdown-based**: Write your slides in Markdown.
- **Customizable**: Easily customize themes, layouts, and styles.
- **Developer-friendly**: Built with developers in mind.

## Getting Started

1. Install dependencies
   ```bash
   pnpm i
   ```
2. Run the main deck
   ```bash
   slidev slides.md --open
   ```

## Customization

- Edit `slides.md` (or other decks) to change content.
- Use `themeConfig` in the frontmatter to set `logo`, `author`, `avatar`, and `showProgressBar`.
- Layouts: `cover`, `default`, `section`, `image-left`, `image-right`, `two-cols`.

### Extra Components

- `<Badge variant="accent|neutral|success|warning|danger|info" :outline="false" :pill="true">Text</Badge>`
- `<StatCard value="123" label="Datasets" icon="mdi:database" />`
- `<CodeTabs :tabs="['R','Python']">
   <template #tab-0>
   ```r
   # R code
   ```
   </template>
   <template #tab-1>
   ```python
   # Python code
   ```
   </template>
</CodeTabs>`

### New Layouts

- `layout: center` — Centered content; props: `maxWidth`
- `layout: quote` — Large quote; props: `author`, `maxWidth`
- `layout: grid-3` — Three equal columns with responsive stacking; props: `gap`, `maxWidth`
- `layout: hero` — Full-bleed image background with overlay; props: `image`, `overlayColor`, `overlayOpacity`, `align`, `vertical`, `maxWidth`

Cover and section layouts also support background images.

Cover options (frontmatter):

- `overlayColor` (default `#000000`) and `overlayOpacity` (default `0.18`) to control contrast on the cover image
- `showCoverMeta: true` to display `author`/`avatar` from `themeConfig` (off by default to avoid duplicating custom avatars added directly in slides)

## Credits

- The **admonition** and **sticky notes** are inspired by the [Neversink Theme](https://github.com/gureckis/slidev-theme-neversink).

## License

This project is licensed under the MIT License.
