import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Outsourcing my bookkeeping to Innate bookkeeping has been a game changer for my business! They've saved me countless hours of admin each week and the up to date financials have been invaluable for making decisions within the business. Rob and Caroline have been incredibly efficient and always able to answer my questions, I can't recommend them enough!",
    author: "Jen S",
    role: "Small Business Owner",
    initials: "JS",
  },
  {
    quote:
      "Have been using Rob for a while now and he is extremely good at what he does. Puts in a lot of time, is very attentive. Certainly knows his trade, thank you Rob!",
    author: "Stavros N",
    role: "Business Owner",
    initials: "SN",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-semibold tracking-tight lg:text-5xl">
            What Our Clients Say
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Trusted by businesses across the UK
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              data-testid={`card-testimonial-${index}`}
            >
              <CardContent className="p-8">
                <Quote className="mb-4 h-8 w-8 text-primary/30" />
                <blockquote className="mb-6 text-lg leading-relaxed">
                  {testimonial.quote}
                </blockquote>
                <div className="flex items-center">
                  <Avatar className="mr-4 h-10 w-10">
                    <AvatarImage src="/avatars/01.png" alt="@shadcn" />
                    <AvatarFallback>{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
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