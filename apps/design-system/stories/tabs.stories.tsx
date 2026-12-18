import type { Meta, StoryObj } from '@storybook/react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@broadsage/ui/tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Navigation/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Layered content sections that let users switch views without leaving the page. Supports ArrowLeft/ArrowRight keyboard navigation.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Default: Story = {
  render: () => (
    <Tabs defaultValue="overview" className="max-w-md">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="tokens">Tokens</TabsTrigger>
        <TabsTrigger value="usage">Usage</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">
        <p className="text-sm opacity-80">Broadsage UI component overview.</p>
      </TabsContent>
      <TabsContent value="tokens">
        <p className="text-sm opacity-80">Rose-Crimson &amp; Deep Nocturne tokens.</p>
      </TabsContent>
      <TabsContent value="usage">
        <p className="text-sm opacity-80">Import from @broadsage/ui/tabs.</p>
      </TabsContent>
    </Tabs>
  ),
};
