import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  FieldLabel,
  Input,
  Textarea,
} from '@broadsage/ui';

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <Card>
          <CardHeader className="space-y-2">
            <Badge variant="secondary" className="w-fit font-mono text-xs">
              Enterprise &amp; Cloud
            </Badge>
            <CardTitle className="text-3xl font-black tracking-tight">
              Talk to Broadsage
            </CardTitle>
            <CardDescription>
              Questions about Managed Cloud, VPC deployments, or Enterprise SLAs? Send us a note.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Field>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <Input id="name" placeholder="Jane Doe" />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Work Email</FieldLabel>
              <Input id="email" type="email" placeholder="jane@company.com" />
            </Field>
            <Field>
              <FieldLabel htmlFor="message">How can we help?</FieldLabel>
              <Textarea id="message" placeholder="Tell us about your infrastructure or team..." />
            </Field>
            <Button className="w-full">Send Message</Button>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
