import { brand } from '@broadsage/tokens/brand';
import { addons } from 'storybook/internal/manager-api';
import { create } from 'storybook/internal/theming/create';

// The manager UI doesn't load the token CSS, so neutrals are derived from brand constants
// as translucent charcoal (Storybook's theming needs concrete colour strings, not var()).
const tint = (hex: string, alpha: number) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
};

const mutedText = tint(brand.charcoal, 0.72);
const hairline = tint(brand.charcoal, 0.12);

const broadsageTheme = create({
  base: 'light',
  brandTitle: 'Broadsage',
  brandUrl: 'https://brand.broadsage.com',
  brandImage: '/logos/broadsage_logo_horizontal_light.svg',
  brandTarget: '_blank',

  colorPrimary: brand.crimson,
  colorSecondary: brand.crimson,

  appBg: brand.alabaster,
  appContentBg: brand.white,
  appPreviewBg: brand.white,
  appBorderColor: hairline,
  appBorderRadius: 8,

  textColor: brand.charcoal,
  textInverseColor: brand.white,
  textMutedColor: mutedText,

  barTextColor: mutedText,
  barSelectedColor: brand.crimson,
  barHoverColor: brand.charcoal,
  barBg: brand.white,

  inputBg: brand.white,
  inputBorder: hairline,
  inputTextColor: brand.charcoal,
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
      background: ${tint(brand.charcoal, 0.06)} !important;
    }
    #storybook-explorer-tree [data-nodetype="component"][aria-expanded="true"],
    #storybook-explorer-tree [data-nodetype="component"][aria-expanded="true"]:hover {
      background: ${tint(brand.crimson, 0.12)} !important;
    }
    #storybook-explorer-tree [data-selected="true"],
    #storybook-explorer-tree [data-selected="true"]:hover,
    #storybook-explorer-tree [data-selected="true"] > a,
    #storybook-explorer-tree [data-selected="true"] > button {
      background: ${brand.crimson} !important;
      color: ${brand.white} !important;
    }
  `;
  document.head.appendChild(style);
}
