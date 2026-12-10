import type { Meta, StoryObj } from '@storybook/react';
import { DropdownMenu, DropdownMenuItem } from '@broadsage/ui/dropdown-menu';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof DropdownMenu> = {
  title: 'Overlays/DropdownMenu',
  component: DropdownMenu,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof DropdownMenu> = {
  render: () => (
    <DropdownMenu trigger={<Button variant="outline">Actions</Button>}>
      <DropdownMenuItem>Profile</DropdownMenuItem>
      <DropdownMenuItem>Billing</DropdownMenuItem>
      <DropdownMenuItem>Settings</DropdownMenuItem>
    </DropdownMenu>
  ),
};
