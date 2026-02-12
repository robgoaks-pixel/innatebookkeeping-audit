import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Why do I need a professional bookkeeper for my small business?",
    answer:
      "A professional bookkeeper like Innate Bookkeeping ensures that your financial records are accurate, up-to-date, and compliant with regulations. This not only saves you time but also gives you peace of mind knowing your finances are in expert hands, allowing you to focus on what you do best—running your business.",
  },
  {
    question: "How does Innate Bookkeeping ensure accuracy in my financial records?",
    answer:
      "Our AAT licensed and regulated practice follows rigorous processes and uses industry-leading tools like Xero to ensure every transaction is recorded accurately. Our attention to detail and commitment to precision means you can rely on us to keep your financial records spotless.",
  },
  {
    question:
      "I'm worried about keeping up with Making Tax Digital (MTD). How can you help?",
    answer:
      "As Xero-certified advisors, we ensure that your bookkeeping processes are fully aligned with MTD requirements. We handle the setup, manage your records digitally, and submit your VAT returns on time, making compliance effortless and stress-free for you.",
  },
  {
    question:
      "What if I don't have time to meet regularly—how flexible are your services?",
    answer:
      "We understand the demands of running a business, which is why we offer flexible, remote services. Using cloud-based tools like Xero, we can manage your finances from anywhere, anytime. We tailor our services to your schedule, ensuring that your bookkeeping is always up-to-date without disrupting your day-to-day operations.",
  },
];

export default function FAQ() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-semibold tracking-tight lg:text-5xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Everything you need to know about our services
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                data-testid={`faq-item-${index}`}
              >
                <AccordionTrigger className="text-left font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
