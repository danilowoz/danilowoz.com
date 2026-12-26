# Typography

Two typefaces, two sizes, two weights. Before adding a variation, try spacing or color first.

| | Value | Used for |
| --- | --- | --- |
| Title typeface | Nokora | Titles only |
| Text typeface | Inter | Everything else, including the share images |
| Title | 2rem (1.5rem on phones), weight 400, line height 1.4 | The hero, section titles, page titles |
| Text | 1rem, line height 1.5 to 1.6 | Everything else, including dates, links, captions, sidenotes and quotes |
| Weights | 400 and 500 | 500 is for item titles, headings inside a post, and emphasis |

Text is the same size on phones and desktop. Only titles shrink.

## Hierarchy without size

- **Near-black** (`--color-0`): titles and the text of a post.
- **Grey** (`--color-1`): what supports it, such as taglines, bylines, captions and sidenotes.
- **Light grey** (`--color-2`): dates, the second half of the hero line and the footer. It is the lightest grey text can use: 4.5:1 contrast on white is the floor.
- **Blue** (`--color-brand`): links in the Projects list, and the glyphs in the margin.
- **Inside a post:** `##` is near-black at weight 500, `###` is grey at weight 500. Don't go deeper.
- **Emphasis** is weight 500. Yellow is only for selected text.
- **Quotes** are set apart by their indent, not their size.
- **Sidenotes** are numbered `[1]` and sit in the margin on desktop. On phones the note itself goes in the brackets, inline. They are never hidden.

## Exceptions

- Code uses the system monospace font, at the size of the text around it.
- `/sans-spam` is a type specimen: it shows its own font and keeps its own sizes, including `--text-size-small`. Nothing else uses that size.
- The code editors in `/ui` keep Sandpack's own type.
