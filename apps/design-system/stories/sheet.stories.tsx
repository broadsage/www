import type { Meta, StoryObj } from '@storybook/react';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@broadsage/ui/sheet';
import { Button } from '@broadsage/ui/button';

const meta: Meta<typeof Sheet> = {
  title: 'Overlays/Sheet',
  component: Sheet,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Sheet> = {
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open Sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Portal Settings</SheetTitle>
          <SheetDescription>Manage your Broadsage workspace.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  ),
};
