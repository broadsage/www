import type { Preview } from '@storybook/react';
import './preview.css';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Broadsage theme',
      toolbar: {
        title: 'Theme',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (Story, context) => {
      const theme = context.globals.theme ?? 'light';
      if (typeof document !== 'undefined') {
        // Theme the whole iframe: tokens recompute on <html>, and the base layer paints
        // <body> with bg-background / text-foreground; bg-signature adds the brand canvas.
        document.documentElement.classList.toggle('dark', theme === 'dark');
        document.documentElement.classList.toggle('light', theme !== 'dark');
        document.body.classList.add('bg-signature', 'min-h-screen');
      }
      return Story();
    },
  ],
  parameters: {
    options: {
      storySort: {
        order: [
          'Docs Overview',
          ['Introduction', 'Design Principles', 'Voice and Tone', 'Accessibility'],
          'Foundations',
          ['TextLink', 'Text', 'Theme', 'Typography'],
          'Iconography',
          ['Icon', 'Avatar', 'BroadsageEmblem'],
          'Primitives',
          'Forms',
          'Data Display',
          'Feedback',
          'Navigation',
          'Overlays',
          'Layout',
          'Controls',
        ],
      },
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // Canvas colour comes from the theme global via tokens, not the backgrounds addon.
    backgrounds: { disable: true },
  },
};

export default preview;
