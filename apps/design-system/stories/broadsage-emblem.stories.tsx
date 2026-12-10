import type { Meta, StoryObj } from '@storybook/react';
import BroadsageEmblem from '@broadsage/ui/broadsage-emblem';

const meta: Meta<typeof BroadsageEmblem> = {
  title: 'Iconography/BroadsageEmblem',
  component: BroadsageEmblem,
  tags: ['autodocs'],
  argTypes: {
    size: { control: { type: 'range', min: 16, max: 128, step: 4 } },
    variant: {
      control: 'select',
      options: ['default', 'monochrome-white', 'monochrome-black'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof BroadsageEmblem>;

export const Default: Story = {
  args: { size: 48, variant: 'default' },
};

export const MonochromeWhite: Story = {
  args: { size: 48, variant: 'monochrome-white' },
};

export const MonochromeBlack: Story = {
  args: { size: 48, variant: 'monochrome-black' },
  parameters: { backgrounds: { default: 'alabaster' } },
};
