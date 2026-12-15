import type { Meta, StoryObj } from '@storybook/react';
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from '@broadsage/ui/command';

const meta: Meta<typeof Command> = {
  title: 'Navigation/Command',
  component: Command,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Command> = {
  render: () => (
    <Command className="max-w-md rounded-lg border shadow-md">
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Apps">
          <CommandItem>Brand Guidelines</CommandItem>
          <CommandItem>Design System</CommandItem>
          <CommandItem>Color Tokens</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  ),
};
