import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Bookkeeping",
    description:
      "Complete bookkeeping services to keep your financial records accurate and up-to-date.",
    features: [
      "Processing bank transactions",
      "Bank reconciliation",
      "Processing purchase/sales invoices",
      "Credit control",
      "Financial reporting",
    ],
  },
  {
    title: "VAT Returns",
    description:
      "Ensuring accurate, timely, and compliant submissions with UK tax regulations.",
    features: [
      "Preparation and submission of VAT returns",
      "Making Tax Digital (MTD) compliance",
      "Ensuring accurate, timely submissions",
      "UK tax regulation compliance",
    ],
  },
  {
    title: "Xero Training",
    description:
      "Setting up Xero accounting software and training your staff to use it efficiently.",
    features: [
      "Setting up Xero accounting software",
      "Training staff to use it efficiently",
      "Ensuring smooth financial data management",
      "Ongoing support and guidance",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-semibold tracking-tight lg:text-5xl">
            Our Services
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Comprehensive bookkeeping solutions tailored to your business needs
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <Card
              key={index}
              className="hover-elevate active-elevate-2 transition-all"
              data-testid={`card-service-${index}`}
            >
              <CardHeader>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-sm"
                      data-testid={`feature-${index}-${idx}`}
                    >
                      <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
