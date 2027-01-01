// Renders the React components of Kumo once and makes one class for each part of them, such as `.kumo-button-primary`.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { compile } from 'tailwindcss';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { Badge, Banner, Button, Checkbox, Input, InputArea, LayerCard, Link, Radio, Select, Table } from '@cloudflare/kumo';

const modules = fileURLToPath(new URL('node_modules/', import.meta.url));
const read = (path) => readFileSync(modules + path, 'utf8');

const field = h(Input, { label: 'Name', description: 'Help' });
const invalid = h(Input, { label: 'Name', error: { message: 'Wrong', match: true } });
const card = h(LayerCard, null, h(LayerCard.Secondary, null, 'Title'), h(LayerCard.Primary, null, 'Text'));
const radio = h(Radio.Group, { legend: 'Status', defaultValue: 'a' }, h(Radio.Item, { value: 'a', label: 'A' }));
const button = (variant, size = 'base') => [h(Button, { variant, size }, 'Save'), /^<button/, 'emphasis'];
const each = (name, variants, look) => Object.fromEntries(variants.map((variant) => [`${name}-${variant}`, look(variant)]));

// The class of this theme: a component and, if it is not the first, its element
const LOOKS = {
  ...each('kumo-button', ['primary', 'destructive', 'secondary', 'secondary-destructive', 'ghost'], (variant) => button(variant)),
  ...each('kumo-button-sm', ['primary', 'secondary', 'secondary-destructive', 'ghost'], (variant) => button(variant, 'sm')),
  'kumo-input': [field, /^<input/],
  'kumo-input-invalid': [invalid, /^<input/],
  'kumo-textarea': [h(InputArea, { label: 'Name' }), /^<textarea/],
  'kumo-select': [h(Select, { label: 'Name', value: 'a', items: { a: 'A' } }), /role="combobox"/],
  'kumo-checkbox': [h(Checkbox, { label: 'Active' }), /role="checkbox"/],
  'kumo-radio': [radio, /role="radio"/],
  'kumo-label': [field, /^<label/],
  'kumo-description': [field, /^<p/],
  'kumo-error': [invalid, /text-kumo-danger col-span/],
  'kumo-card': [card],
  'kumo-card-title': [card, /-my-2/],
  'kumo-card-body': [card, /p-4 pr-3/],
  ...each('kumo-banner', ['default', 'alert', 'error'], (variant) => [h(Banner, { variant, title: 'Saved' })]),
  ...each('kumo-badge', ['primary', 'secondary', 'outline', 'success', 'warning'], (variant) => [h(Badge, { variant }, 'New')]),
  'kumo-table': [h(Table, null, h(Table.Body))],
  'kumo-link': [h(Link, { href: '#' }, 'More')],
};
const DRAWN_LATER = {
  'kumo-menu': ['group/menu overflow-hidden bg-kumo-control text-kumo-default outline-hidden', 'rounded-lg shadow-lg ring ring-kumo-line'],
  'kumo-menu-item': [
    'relative flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-base outline-hidden select-none',
    'data-highlighted:bg-kumo-tint',
  ],
  'kumo-dialog': ['overscroll-contain rounded-xl bg-kumo-base text-kumo-default duration-150'],
};

// What only works in the markup of Kumo
const LEFT_OUT = [/^group(\/|$)/, /^kumo-/, /^\[a:/, /^(\*|after|before|forced-colors):/, /group-/, /^has-/, /^data-\[state/, /^link-current$/];
const RENAMED = [
  [/^data-\[?(checked|indeterminate|disabled)\]?:/, '$1:'],
  [/^not-disabled:hover:/, 'hover:not-disabled:'],
  [/^data-highlighted:(.*)/, 'hover:$1 focus:$1'],
];
const translate = (classes) =>
  classes
    .replaceAll('&amp;', '&')
    .split(' ')
    .filter((name) => name && !LEFT_OUT.some((pattern) => pattern.test(name)))
    .map((name) => RENAMED.reduce((result, [from, to]) => result.replace(from, to), name))
    .join(' ');

function apply(classes) {
  const [strong, plain] = [true, false].map((is) => classes.split(' ').filter((name) => name.includes('!') === is));
  return [plain, strong].filter((names) => names.length).map((names) => `& { @apply ${names.join(' ').replaceAll('!', '')}; }`).join(' ');
}

function rule(name, [element, pick = /^</, emphasis]) {
  const html = renderToStaticMarkup(element);
  const tag = html.match(/<[a-z][^>]*>/g).find((text) => pick.test(text));
  if (!tag) throw new Error(`Kumo renders nothing for ${name}`);
  let classes = translate(tag.match(/ class="([^"]*)"/)[1]);
  let style = tag.match(/ style="([^"]*)"/)?.[1] ?? '';
  if (emphasis && style) {
    const [, inner] = html.match(/<span aria-hidden="true" class="([^"]*)"/);
    const wanted = inner.split(' ').filter((text) => /^(bg|from|to)-/.test(text)).join(' ');
    classes += ` ${wanted} to-25% inset-shadow-[0_1px_0_0_var(--kumo-button-emphasis-bg)] hover:from-(--kumo-button-emphasis-bg)`;
    style = style.replaceAll('var(--color-kumo-danger)', 'color-mix(in oklch, var(--color-kumo-danger), black 10%)');
  }
  return `.${name} { ${style && `${style};`} ${apply(classes)} }`;
}

// An icon of Kumo, for elements that can only have a picture
function icon(element, colour) {
  const [svg] = renderToStaticMarkup(element).match(/<svg.*?<\/svg>/s);
  const box = svg.match(/viewBox="([^"]*)"/)[1];
  const paths = svg.match(/<path[^>]*>(<\/path>)?/g).join('');
  const text = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${box}' fill='${colour}'>${paths.replaceAll('"', "'")}</svg>`;
  return `url("data:image/svg+xml,${text.replaceAll('%', '%25').replaceAll('#', '%23').replaceAll('<', '%3C').replaceAll('>', '%3E')}")`;
}

// What Kumo builds from several elements, for those of a browser
const nativeControls = () => {
  const check = (colour) => icon(h(Checkbox, { label: 'Active', checked: true }), colour);
  return `
.kumo-checkbox, .kumo-radio { appearance: none; cursor: pointer; background-position: center; background-repeat: no-repeat; }
:is(.kumo-checkbox, .kumo-radio):not(:checked, :focus) { --tw-ring-color: color-mix(in srgb, var(--text-color-kumo-subtle) 60%, transparent); }
.kumo-checkbox { background-size: 0.75rem; }
.kumo-checkbox:checked { background-image: ${check('#fff')}; }
.kumo-dark .kumo-checkbox:checked { background-image: ${check('#171717')}; }
.kumo-radio:checked { background-image: radial-gradient(circle, var(--color-kumo-base) 0.25rem, transparent calc(0.25rem + 0.5px)); }
.kumo-select:not([multiple]) {
  appearance: none;
  padding-inline-end: 2rem;
  background-image: ${icon(h(Select, { label: 'Name', value: 'a', items: { a: 'A' } }), '#757575')};
  background-repeat: no-repeat;
  background-position: right 0.625rem center;
  background-size: 1rem;
}
.kumo-select:not([multiple]):dir(rtl) { background-position: left 0.625rem center; }
:is(.kumo-input, .kumo-input-invalid, .kumo-textarea)::placeholder { color: var(--text-color-kumo-subtle); opacity: 1; }
@media (forced-colors: active) {
  :is(${Object.keys(LOOKS).filter((name) => /button|input|textarea|select|checkbox|radio|card$/.test(name)).map((name) => `.${name}`).join(', ')}) { border: 1px solid; }
  .kumo-checkbox, .kumo-radio { appearance: auto; }
}`;
};

const READABLE = [
  ['--text-color-kumo-subtle', 'var(--color-neutral-500, oklch(55.6% 0 0))', 'var(--color-kumo-neutral-550, oklch(52% 0 0))'],
  ['--text-color-kumo-warning', 'oklch(59.7% 0.144 57.5)', 'oklch(54% 0.144 57.5)'],
];
function tokens(css) {
  const blocks = css.match(/@theme \{[^}]*\}/g).join('\n');
  const readable = READABLE.reduce((text, [token, from, to]) => {
    const start = text.indexOf(`${token}:`);
    if (start < 0) return text;
    const old = text.slice(start, text.indexOf(';', start));
    if (!old.includes(from)) throw new Error(`${token} is another colour in Kumo now, look at it again: ${old}`);
    return text.replace(old, old.replace(from, to));
  }, blocks);
  return readable.replace(/(--text-\w+): (\d+)px;/g, (_, name, size) => `${name}: ${size / 16}rem;`);
}

export async function stylesheet() {
  const folder = '@cloudflare/kumo/dist/chunks/';
  const chunks = readdirSync(modules + folder).filter((name) => name.endsWith('.js')).map((name) => read(folder + name)).join('');
  const unknown = Object.values(DRAWN_LATER).flat().filter((classes) => !chunks.includes(classes));
  if (unknown.length) throw new Error(`Kumo no longer has these classes, look at kumo.mjs:\n${unknown.join('\n')}`);
  const rules = Object.entries(LOOKS).map(([name, look]) => rule(name, look));
  const later = Object.entries(DRAWN_LATER).map(([name, classes]) => `.${name} { ${apply(translate(classes.join(' ')))} }`);
  const compiler = await compile(
    `${read('tailwindcss/theme.css')}
${tokens(read('@cloudflare/kumo/dist/styles/kumo-binding.css'))}
${tokens(read('@cloudflare/kumo/dist/styles/theme-kumo.css'))}
@theme { --font-sans: Inter, ui-sans-serif, system-ui, sans-serif; }
@custom-variant dark (.kumo-dark &);
${read('tailwindcss/preflight.css')}
body {
  background-color: var(--color-kumo-canvas);
  color: var(--text-color-kumo-default);
  font-family: var(--font-sans);
  font-size: var(--text-base);
  accent-color: var(--color-kumo-brand);
}
code { background-color: var(--color-kumo-recessed); font-family: var(--font-mono); }
${[...rules, ...later].join('\n')}
${nativeControls()}`,
  );
  return compiler.build([]);
}

// Inter, the font of Kumo: one file for each script.
const FONT = '@fontsource-variable/inter';
const faces = read(`${FONT}/wght.css`).match(/@font-face \{[^}]*\}/g);
const fileOf = (face) => face.match(/files\/([\w-]+\.woff2)/)[1];
export const FONTS = Object.fromEntries(faces.map((face) => [fileOf(face).replace('-wght-normal', ''), `${FONT}/files/${fileOf(face)}`]));
export const FACES = faces
  .map((face) => face.replace("'Inter Variable'", 'Inter').replace(/url\([^)]*\) format\([^)]*\)/, `url("../fonts/${fileOf(face).replace('-wght-normal', '')}") format("woff2")`))
  .join('\n');

export const NOTICES = [
  { name: 'Kumo', dir: '@cloudflare/kumo', used: 'The classes and colours of its components' },
  { name: 'Tailwind CSS', dir: 'tailwindcss', used: 'The rules of these classes' },
  { name: 'Phosphor Icons', dir: '@phosphor-icons/react', used: 'The mark of a checkbox and the arrow of a select' },
  { name: 'Inter', dir: FONT, used: 'The font' },
];
