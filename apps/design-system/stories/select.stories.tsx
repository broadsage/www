import type { Meta, StoryObj } from '@storybook/react';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from '@broadsage/ui/select';

const meta: Meta<typeof Select> = {
  title: 'Forms/Select',
  component: Select,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Select> = {
  render: () => (
    <Select defaultValue="prod">
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Select environment" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="prod">Production</SelectItem>
        <SelectItem value="staging">Staging</SelectItem>
        <SelectItem value="dev">Development</SelectItem>
      </SelectContent>
    </Select>
  ),
};
