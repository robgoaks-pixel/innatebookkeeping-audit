
import { Button } from "@/components/ui/button";
import ContactDialog from "./ContactDialog";
import heroImage from "@assets/generated_images/Casual_SMB_home_office_e4ef2dbe.png";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-background to-secondary py-20 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptMCAxMmMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTEyIDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6IiBmaWxsPSJoc2wodmFyKC0tcHJpbWFyeSkpIiBvcGFjaXR5PSIuMDUiLz48L2c+PC9zdmc+')]"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          <div className="text-center lg:text-left">
          <div className="inline-block mb-6 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
            Xero Certified Advisors
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Clarity. Confidence. Complete Bookkeeping Support.
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Friendly, digital-first experts helping UK businesses stay organised, compliant and in control of their finances.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
            <ContactDialog 
              trigger={
                <Button 
                  size="lg" 
                  className="text-lg px-8 py-6"
                  data-testid="button-free-consultation"
                >
                  Get Your Free Consultation
                </Button>
              }
            />
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 py-6"
              onClick={() => {
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              data-testid="button-explore-services"
            >
              Explore Services
            </Button>
          </div>
            
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 shadow-sm border border-border">
                <div className="text-3xl font-bold text-primary mb-2">19+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 shadow-sm border border-border">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="bg-card/80 backdrop-blur-sm rounded-lg p-6 shadow-sm border border-border">
                <div className="text-3xl font-bold text-primary mb-2">AAT</div>
                <div className="text-muted-foreground">Licensed Practice</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <img 
              src={heroImage} 
              alt="Professional bookkeeping workspace" 
              className="rounded-lg shadow-xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
