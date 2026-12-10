import type { Meta, StoryObj } from '@storybook/react';
import { TextLink } from '@broadsage/ui/text-link';

const meta: Meta<typeof TextLink> = {
  title: 'Foundations/TextLink',
  component: TextLink,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof TextLink> = {
  args: {
    href: 'https://brand.broadsage.com',
    external: true,
    children: 'Broadsage Brand Guidelines',
  },
};
