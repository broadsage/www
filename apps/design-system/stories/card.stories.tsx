import type { Meta, StoryObj } from '@storybook/react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@broadsage/ui/card';

const meta: Meta<typeof Card> = {
  title: 'Primitives/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Surface: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Broadsage Identity</CardTitle>
        <CardDescription>Rose-Crimson &amp; Deep Nocturne</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm opacity-80">
          Glassmorphic surface with crisp structural hairlines.
        </p>
      </CardContent>
    </Card>
  ),
};
