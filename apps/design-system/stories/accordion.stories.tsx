import type { Meta, StoryObj } from '@storybook/react';
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from '@broadsage/ui/accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Navigation/Accordion',
  component: Accordion,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Accordion> = {
  render: () => (
    <Accordion type="single" collapsible defaultValue="item-1" className="max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>What is Broadsage UI?</AccordionTrigger>
        <AccordionContent>
          A unified React component library built with official shadcn/ui and Broadsage tokens.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How do I install it?</AccordionTrigger>
        <AccordionContent>
          Add @broadsage/ui and @broadsage/tokens to your workspace dependencies.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
