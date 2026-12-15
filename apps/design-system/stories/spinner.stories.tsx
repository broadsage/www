import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from '@broadsage/ui/spinner';

const meta: Meta<typeof Spinner> = {
  title: 'Feedback/Spinner',
  component: Spinner,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Spinner> = {};
