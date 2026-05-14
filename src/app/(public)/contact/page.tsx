import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/shared/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <div>
      <PageHero eyebrow="Contact" title="Reach the care support team" description="Contact clinic support for appointment questions, payment mismatches, video room issues, or account guidance." />
      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
        <div className="space-y-4">
          {[['Phone', '+880 1700 000 000', Phone], ['Email', 'care@mediconnect.health', Mail], ['Address', 'Dhaka Medical District, Bangladesh', MapPin]].map(([label, value, Icon]) => (
            <Card key={label as string}>
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></div>
                <div><CardTitle>{label as string}</CardTitle><p className="text-sm text-muted-foreground">{value as string}</p></div>
              </CardHeader>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader><CardTitle>Send a message</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <Input aria-label="Full name" placeholder="Full name" />
            <Input aria-label="Email address" type="email" placeholder="Email address" />
            <Textarea aria-label="Message" placeholder="Tell us how we can help" />
            <Button>Submit Contact Request</Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
