import type { Meta, StoryObj } from '@storybook/react';
import SectionHeader from '@broadsage/ui/section-header';

const meta: Meta<typeof SectionHeader> = {
  title: 'Layout/SectionHeader',
  component: SectionHeader,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SectionHeader>;

export const Default: Story = {
  args: {
    eyebrow: '01 / Overview',
    title: 'Design System',
    description: 'Shared Broadsage components and design tokens.',
  },
};
