import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from '@broadsage/ui/avatar';

const meta: Meta<typeof Avatar> = {
  title: 'Data Display/Avatar',
  component: Avatar,
  tags: ['autodocs'],
};
export default meta;
export const Fallback: StoryObj<typeof Avatar> = {
  args: { fallback: 'BS' },
};
