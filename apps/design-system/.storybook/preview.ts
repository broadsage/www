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
        document.documentElement.classList.toggle('dark', theme === 'dark');
        document.documentElement.classList.toggle('light', theme !== 'dark');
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
    backgrounds: {
      default: 'alabaster',
      values: [
        { name: 'alabaster', value: '#FAFAFA' },
        { name: 'white', value: '#FFFFFF' },
        { name: 'charcoal', value: '#151515' },
        { name: 'nocturne', value: '#19122F' },
      ],
    },
  },
};

export default preview;
