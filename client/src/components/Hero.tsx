import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroImage from "@assets/generated_images/smartwatch_contactless_payment_scene_4f1444ca.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary/5 to-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              AI-Powered Payments for{" "}
              <span className="text-primary">Wearable Technology</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl">
              Revolutionizing the payments ecosystem with sovereign, privately-hosted AI and open source 
              distributed systems. We're building the future of autonomous payment intelligence that operates 
              at the edge of the network - this is just the start of a new technological revolution.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              size="lg" 
              className="flex items-center gap-2"
              data-testid="button-hero-get-started"
              onClick={() => console.log('Get Started clicked')}
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="flex items-center gap-2"
              data-testid="button-hero-watch-demo"
              onClick={() => console.log('Watch Demo clicked')}
            >
              <Play className="h-4 w-4" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t">
            <div className="text-center sm:text-left">
              <div className="text-2xl font-bold text-primary" data-testid="stat-partners">5+</div>
              <div className="text-sm text-muted-foreground">Early Partners</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-2xl font-bold text-primary" data-testid="stat-pilots">3</div>
              <div className="text-sm text-muted-foreground">Pilot Programs</div>
            </div>
            <div className="text-center sm:text-left">
              <div className="text-2xl font-bold text-primary" data-testid="stat-focus">100%</div>
              <div className="text-sm text-muted-foreground">AI-Focused</div>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="relative z-10">
            <img
              src={heroImage}
              alt="Smartwatch making contactless payment"
              className="w-full h-auto rounded-lg shadow-xl"
              data-testid="img-hero"
            />
          </div>
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-lg transform rotate-3 -z-10"></div>
        </div>
      </div>
    </section>
  );
}