import type { Meta, StoryObj } from '@storybook/react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from '@broadsage/ui/carousel';
import { Card, CardContent } from '@broadsage/ui/card';

const meta: Meta<typeof Carousel> = {
  title: 'Data Display/Carousel',
  component: Carousel,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Carousel> = {
  render: () => (
    <div className="px-12 max-w-sm">
      <Carousel>
        <CarouselContent>
          {['Broadsage Brand', 'Design Tokens', 'Portal UI'].map((label) => (
            <CarouselItem key={label}>
              <Card>
                <CardContent className="flex aspect-video items-center justify-center p-6 font-medium">
                  {label}
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};
