# Limits

- **The HTML is that of REST framework.** That includes what it lacks: labels are not connected with their fields, and
  some icons have no text for screen readers. A stylesheet cannot change that.
- **Errors at choices.** REST framework up to 3.18 does not mark a list of radio buttons or checkboxes with an error,
  so the text below it is grey. In other fields it does not tell errors from help texts, and both are red.
- **Errors on admin pages.** The box that shows them can stay closed in Chrome and Safari, with and without the theme:
  the script of REST framework may start too late for it. The browsable API shows the same errors below its fields.
- **No switch between light and dark on the page.** `COLOR_SCHEME` sets one look for all visitors.
- **The pages of `include_docs_urls` and Swagger UI** have stylesheets of their own and stay as they are.
- **`BrowsableAPIRenderer.code_style`** (Pygments) has the colours that you choose there, in light and dark.
- **Content Security Policy.** REST framework itself has inline scripts and styles. The theme adds none.
- **Not from Cloudflare.** This project is not affiliated with, endorsed by or supported by Cloudflare. "Cloudflare" and
  "Kumo" name the design that it follows and the library that it takes it from. It contains no logo of Cloudflare.

Some colours differ from Kumo, because text needs a contrast of 4.5 to be read easily:

- Grey and yellow text is a little darker in light mode.
- The line around an empty checkbox is a little darker.
- The gloss of filled buttons ends above their text, and the red of buttons is darker.
- Hints in empty fields are darker, and lighter in dark mode.

Tested are the engines of Chrome, Firefox and Safari in their current versions on Linux. The stylesheets use
`light-dark()`, `oklch()` and `color-mix()`, which browsers have since May 2024.
