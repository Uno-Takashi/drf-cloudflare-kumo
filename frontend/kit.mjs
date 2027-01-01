// What is particular to Kumo: where its rules go, its stylesheet, font and licences.
import { FACES, FONTS, NOTICES, stylesheet } from './kumo.mjs';

export { FACES, FONTS, NOTICES };

export const map = {
  dark: ['.kumo-dark'],
  map: {
    '.kumo-button-primary': '.btn-primary',
    '.kumo-button-secondary': '.-button',
    '.kumo-button-destructive': '.btn-danger',
    '.kumo-button-sm-ghost': '.-page-ghost',
    '.kumo-button-sm-secondary': '.-page-active',
    '.kumo-input': '.-input',
    '.kumo-input-invalid': '.-invalid',
    '.kumo-textarea': '.-textarea',
    '.kumo-select': '.-select',
    '.kumo-checkbox': '.-check:not([type="radio"])',
    '.kumo-radio': '.-check[type="radio"]',
    '.kumo-label': ['.-label', '.-side-label', 'form.form label'],
    '.kumo-description': '.-help',
    '.kumo-error': '.-error',
    '.kumo-card-body': ['.-card', '.tab-content'],
    '.kumo-dialog': '.modal-content',
    '.kumo-menu': '.dropdown-menu',
    '.kumo-menu-item': '.-menu-item',
    '.kumo-banner-error': '.-login-error',
    '.kumo-table': '.table',
  },
};

export async function sheets(read) {
  const { version } = JSON.parse(read('@cloudflare/kumo/package.json'));
  return [{ name: 'cloudflare-kumo', title: `Kumo ${version}`, source: await stylesheet() }];
}
