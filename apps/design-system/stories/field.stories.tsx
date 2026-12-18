import type { Meta, StoryObj } from '@storybook/react';
import { Field, FieldLabel, FieldDescription, FieldError } from '@broadsage/ui/field';
import { Input } from '@broadsage/ui/input';

const meta: Meta<typeof Field> = {
  title: 'Forms/Field',
  component: Field,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Wraps form controls (`Input`, `Textarea`, `Select`, `Combobox`) with consistent `FieldLabel`, `FieldDescription`, and `FieldError` spacing.',
      },
    },
  },
};
export default meta;
export const Default: StoryObj<typeof Field> = {
  render: () => (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="slug">Workspace Slug</FieldLabel>
      <Input id="slug" placeholder="broadsage-cloud" />
      <FieldDescription>Used in your Broadsage portal URL.</FieldDescription>
    </Field>
  ),
};
export const WithError: StoryObj<typeof Field> = {
  render: () => (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="email">Email</FieldLabel>
      <Input id="email" defaultValue="invalid-email" />
      <FieldError>Please enter a valid Broadsage email.</FieldError>
    </Field>
  ),
};
