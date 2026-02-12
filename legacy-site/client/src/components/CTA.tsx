import { Card } from "@/components/ui/card";
import ContactDialog from "@/components/ContactDialog";

export default function CTA() {
  return (
    <section className="bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Card className="overflow-hidden bg-primary text-primary-foreground">
          <div className="p-12 text-center">
            <h2 className="mb-4 text-4xl font-semibold tracking-tight lg:text-5xl">
              Ready to Get Started?
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
              Get in touch for a free bookkeeping health check and fully costed
              proposal. We'll assess where you are and help you get to where you
              want to be.
            </p>
            <ContactDialog variant="secondary" />
          </div>
        </Card>
      </div>
    </section>
  );
}
