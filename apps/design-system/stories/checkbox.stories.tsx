import type { Meta, StoryObj } from '@storybook/react';
import { Checkbox } from '@broadsage/ui/checkbox';

const meta: Meta<typeof Checkbox> = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Checkbox> = {
  args: { defaultChecked: true, 'aria-label': 'Accept terms' },
};
