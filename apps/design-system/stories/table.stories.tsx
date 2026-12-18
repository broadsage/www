import type { Meta, StoryObj } from '@storybook/react';
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from '@broadsage/ui/table';
import { Badge } from '@broadsage/ui/badge';

const meta: Meta<typeof Table> = {
  title: 'Data Display/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Responsive data table for portals, dashboards, and structured lists. Pair with `Pagination` for large datasets and `Empty` when zero rows match.',
      },
    },
  },
};
export default meta;
export const Default: StoryObj<typeof Table> = {
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>App</TableHead>
          <TableHead>Status</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">Brand Portal</TableCell>
          <TableCell><Badge variant="default">Live</Badge></TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">Design System</TableCell>
          <TableCell><Badge variant="secondary">Storybook</Badge></TableCell>
        </TableRow>
      </TableBody>
    </Table>
  ),
};
