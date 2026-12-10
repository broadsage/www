import type { Meta, StoryObj } from '@storybook/react';
import { Toggle } from '@broadsage/ui/toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Forms/Toggle',
  component: Toggle,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Toggle> = {
  args: { children: 'Bold', defaultPressed: true },
};
