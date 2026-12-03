import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

const archiTheme = create({
  base: 'light',
  brandTitle: 'Archi Foundation 1.0.0',
  brandImage: './archi-brand.svg',
  brandTarget: '_self',

  // Typography
  fontBase: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
  fontCode: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',

  // Brand & UI colors matching Archi Foundation + clean Storybook shell
  colorPrimary: '#00a1c2',
  colorSecondary: '#00a1c2',

  appBg: '#ffffff',
  appContentBg: '#ffffff',
  appPreviewBg: '#fdfdfd',
  appBorderColor: '#e7e7e7',
  appBorderRadius: 8,

  textColor: '#393939',
  textInverseColor: '#ffffff',
  textMutedColor: '#6d6d6d',

  barTextColor: '#4f4f4f',
  barSelectedColor: '#00a1c2',
  barHoverColor: '#00a1c2',
  barBg: '#ffffff',

  inputBg: '#ffffff',
  inputBorder: '#d1d1d1',
  inputTextColor: '#393939',
  inputBorderRadius: 6,
});

addons.setConfig({
  theme: archiTheme,
  sidebar: {
    showRoots: true,
  },
});
