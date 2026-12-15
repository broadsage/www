import type { Meta, StoryObj } from '@storybook/react';
import { Slider } from '@broadsage/ui/slider';

const meta: Meta<typeof Slider> = {
  title: 'Forms/Slider',
  component: Slider,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Slider> = {
  args: { defaultValue: [60], max: 100, step: 1, className: 'max-w-xs' },
};
