import type { Meta, StoryObj } from '@storybook/react';
import { RadioGroup, RadioGroupItem } from '@broadsage/ui/radio-group';

const meta: Meta<typeof RadioGroup> = {
  title: 'Forms/RadioGroup',
  component: RadioGroup,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof RadioGroup> = {
  render: () => (
    <RadioGroup defaultValue="pro">
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="free" /> Free
      </label>
      <label className="flex items-center gap-2 text-sm">
        <RadioGroupItem value="pro" /> Pro
      </label>
    </RadioGroup>
  ),
};
