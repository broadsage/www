import type { Meta, StoryObj } from '@storybook/react';
import { Field } from '@broadsage/ui/field';
import { Input } from '@broadsage/ui/input';

const meta: Meta<typeof Field> = {
  title: 'Forms/Field',
  component: Field,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<typeof Field> = {
  render: () => (
    <Field
      label="Workspace Slug"
      htmlFor="slug"
      description="Used in your Broadsage portal URL."
      required
      className="max-w-sm"
    >
      <Input id="slug" placeholder="broadsage-cloud" />
    </Field>
  ),
};
export const WithError: StoryObj<typeof Field> = {
  render: () => (
    <Field
      label="Email"
      htmlFor="email"
      error="Please enter a valid Broadsage email."
      className="max-w-sm"
    >
      <Input id="email" defaultValue="invalid-email" />
    </Field>
  ),
};
