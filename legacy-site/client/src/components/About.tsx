import { Card } from "@/components/ui/card";
import teamPhoto from "@assets/family-innate_1763124745903.jpg";

export default function About() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-semibold tracking-tight lg:text-5xl">
            Make the Smart Choice
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col justify-center">
            <p className="mb-6 text-lg leading-relaxed">
              Running a small business is challenging enough without the added
              stress of managing your finances. At Innate Bookkeeping, we
              specialise in taking the burden of bookkeeping off your shoulders,
              allowing you to concentrate on what you do best.
            </p>

            <p className="mb-6 text-lg leading-relaxed">
              We are fully qualified bookkeepers and our practice is also
              licensed by the AAT. We are based in Chester, but serve clients
              all across the UK.
            </p>

            <Card className="p-6">
              <p className="leading-relaxed text-muted-foreground">
                With <strong className="text-foreground">19 years</strong> of
                dedicated experience in serving small and medium-sized
                businesses (SMBs), we at Innate Bookkeeping pride ourselves on
                delivering accurate and reliable bookkeeping services. As AAT
                certified bookkeepers, we ensure the highest standards of
                professionalism and compliance in managing your financial
                records.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                What sets us apart is the personal touch of our{" "}
                <strong className="text-foreground">husband-and-wife team</strong>
                , who are deeply committed to understanding your unique business
                needs and providing a friendly, personalised service.
              </p>
            </Card>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <img
                src={teamPhoto}
                alt="Rob and Caroline - Innate Bookkeeping Team"
                className="h-full w-full object-cover"
                data-testid="img-team-photo"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
