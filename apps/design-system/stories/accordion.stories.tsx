import type { Meta, StoryObj } from '@storybook/react';
import { Accordion, AccordionItem } from '@broadsage/ui/accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Navigation/Accordion',
  component: Accordion,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Accordion> = {
  render: () => (
    <Accordion className="max-w-md">
      <AccordionItem title="What is Broadsage UI?" defaultOpen>
        A unified React component library built with Broadsage brand tokens.
      </AccordionItem>
      <AccordionItem title="How do I install it?">
        Add @broadsage/ui and @broadsage/tokens to your workspace dependencies.
      </AccordionItem>
    </Accordion>
  ),
};
