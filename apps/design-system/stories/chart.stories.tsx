import type { Meta, StoryObj } from '@storybook/react';
import { Chart } from '@broadsage/ui/chart';

const meta: Meta<typeof Chart> = {
  title: 'Data Display/Chart',
  component: Chart,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Chart> = {
  args: {
    data: [
      { label: 'Jan', value: 40 },
      { label: 'Feb', value: 65 },
      { label: 'Mar', value: 52 },
      { label: 'Apr', value: 88 },
      { label: 'May', value: 74 },
    ],
  },
};
