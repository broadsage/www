import type { Meta, StoryObj } from '@storybook/react';
import { Text } from '@broadsage/ui/text';

const meta: Meta<typeof Text> = {
  title: 'Foundations/Text',
  component: Text,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'body', 'muted', 'mono'],
    },
  },
};
export default meta;
export const Default: StoryObj<typeof Text> = {
  args: { variant: 'h2', children: 'Broadsage Typography' },
};
