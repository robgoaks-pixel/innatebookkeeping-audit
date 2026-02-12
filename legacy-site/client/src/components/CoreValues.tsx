import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    number: "01",
    title: "Personal Connection",
    description:
      "We build genuine relationships with our clients, taking the time to understand their business and goals so we can deliver support that truly fits their needs.",
  },
  {
    number: "02",
    title: "Professional Integrity",
    description:
      "Confidentiality, honesty, and trust are at the heart of everything we do. You can rely on us to handle your financial information with the utmost care and professionalism.",
  },
  {
    number: "03",
    title: "Precision and Attention to Detail",
    description:
      "We pride ourselves on accuracy and thoroughness — because in bookkeeping, every detail matters. Our meticulous approach ensures clarity and confidence in your numbers.",
  },
  {
    number: "04",
    title: "Continuous Growth",
    description:
      "We're committed to learning, evolving, and helping our clients grow too. Whether it's adopting new technology, refining processes, or expanding our knowledge, we believe progress benefits everyone.",
  },
  {
    number: "05",
    title: "Friendly Expertise",
    description:
      "We combine professionalism with approachability. You'll always receive expert advice and clear communication, delivered in a way that makes managing your finances simple and stress-free.",
  },
];

export default function CoreValues() {
  return (
    <section className="bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-semibold tracking-tight lg:text-5xl">
            Our Core Values
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            The principles that guide everything we do
          </p>
        </div>

        <div className="mx-auto max-w-4xl space-y-6">
          {values.map((value, index) => (
            <Card
              key={index}
              className="hover-elevate active-elevate-2 transition-all border-l-4 border-l-primary"
              data-testid={`card-value-${index}`}
            >
              <CardContent className="p-6 md:p-8">
                <div className="flex items-start gap-6">
                  <div className="shrink-0">
                    <span 
                      className="text-5xl font-bold text-primary/20"
                      data-testid={`number-value-${index}`}
                    >
                      {value.number}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-3 text-2xl font-semibold">{value.title}</h3>
                    <p className="leading-relaxed text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
