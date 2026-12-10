import type { Meta, StoryObj } from '@storybook/react';
import { Carousel } from '@broadsage/ui/carousel';

const meta: Meta<typeof Carousel> = {
  title: 'Data Display/Carousel',
  component: Carousel,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Carousel> = {
  args: {
    items: [
      <div key="1" className="text-center font-medium">Slide 1 — Broadsage Brand</div>,
      <div key="2" className="text-center font-medium">Slide 2 — Design Tokens</div>,
      <div key="3" className="text-center font-medium">Slide 3 — Portal UI</div>,
    ],
  },
};
