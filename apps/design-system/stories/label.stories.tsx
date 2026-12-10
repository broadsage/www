import type { Meta, StoryObj } from '@storybook/react';
import { Label } from '@broadsage/ui/label';

const meta: Meta<typeof Label> = {
  title: 'Forms/Label',
  component: Label,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Label> = {
  args: { children: 'Workspace Name' },
};
