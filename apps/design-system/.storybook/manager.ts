import { addons } from 'storybook/internal/manager-api';
import { create } from 'storybook/internal/theming/create';

const broadsageTheme = create({
  base: 'light',
  brandTitle: 'Broadsage',
  brandUrl: 'https://brand.broadsage.com',
  brandImage: '/broadsage-logo.svg',
  brandTarget: '_blank',

  colorPrimary: '#E11D48',
  colorSecondary: '#E11D48',

  appBg: '#FAFAFA',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#E4E4E7',
  appBorderRadius: 8,

  textColor: '#151515',
  textInverseColor: '#FFFFFF',
  textMutedColor: '#52525B',

  barTextColor: '#52525B',
  barSelectedColor: '#E11D48',
  barHoverColor: '#151515',
  barBg: '#FFFFFF',

  inputBg: '#FFFFFF',
  inputBorder: '#E4E4E7',
  inputTextColor: '#151515',
  inputBorderRadius: 6,
});

addons.setConfig({
  theme: broadsageTheme,
});

if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    #storybook-explorer-tree a:hover,
    #storybook-explorer-tree button:hover,
    #storybook-explorer-tree [data-nodetype]:hover {
      background: rgba(59, 130, 246, 0.12) !important;
    }
    #storybook-explorer-tree [data-nodetype="component"][aria-expanded="true"],
    #storybook-explorer-tree [data-nodetype="component"][aria-expanded="true"]:hover {
      background: rgba(225, 29, 72, 0.12) !important;
    }
    #storybook-explorer-tree [data-selected="true"],
    #storybook-explorer-tree [data-selected="true"]:hover {
      background: #E11D48 !important;
      color: #FFFFFF !important;
    }
  `;
  document.head.appendChild(style);
}
