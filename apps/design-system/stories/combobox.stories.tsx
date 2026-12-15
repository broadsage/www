import type { Meta, StoryObj } from '@storybook/react';
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from '@broadsage/ui/combobox';

const meta: Meta<typeof Combobox> = {
  title: 'Forms/Combobox',
  component: Combobox,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Combobox> = {
  render: () => (
    <Combobox>
      <ComboboxInput placeholder="Select app..." className="max-w-xs" />
      <ComboboxContent>
        <ComboboxEmpty>No apps found.</ComboboxEmpty>
        <ComboboxList>
          <ComboboxItem value="brand">Brand Portal</ComboboxItem>
          <ComboboxItem value="ds">Design System</ComboboxItem>
          <ComboboxItem value="docs">Docs Site</ComboboxItem>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
};
