import type { Meta, StoryObj } from '@storybook/react';
import { Select } from '@broadsage/ui/select';

const meta: Meta<typeof Select> = {
  title: 'Forms/Select',
  component: Select,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Select> = {
  render: () => (
    <Select className="max-w-xs">
      <option value="prod">Production</option>
      <option value="staging">Staging</option>
      <option value="dev">Development</option>
    </Select>
  ),
};
