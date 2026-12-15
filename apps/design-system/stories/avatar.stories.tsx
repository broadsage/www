import type { Meta, StoryObj } from '@storybook/react';
import { Avatar, AvatarFallback } from '@broadsage/ui/avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Iconography/Avatar',
  component: Avatar,
  tags: ['autodocs'],
};
export default meta;
export const Fallback: StoryObj<typeof Avatar> = {
  render: () => (
    <Avatar>
      <AvatarFallback>BS</AvatarFallback>
    </Avatar>
  ),
};
