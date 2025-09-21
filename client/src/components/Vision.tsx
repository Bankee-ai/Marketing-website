import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GitBranch, Server, Network, Zap } from "lucide-react";

export default function Vision() {
  const principles = [
    {
      icon: Server,
      title: "Privately Hosted AI",
      description: "We believe the future of AI is sovereign and under complete organizational control",
      details: "No cloud dependencies, no data sharing, complete autonomy over your payment intelligence."
    },
    {
      icon: GitBranch,
      title: "Open Source Innovation",
      description: "Transparency and collaboration drive the most robust and secure financial systems",
      details: "Open source architecture enables community-driven security audits and collaborative innovation."
    },
    {
      icon: Network,
      title: "Edge-Distributed Systems",
      description: "Processing at the network edge reduces latency and increases resilience",
      details: "Distributed systems operating closer to users for faster, more reliable payment experiences."
    },
    {
      icon: Zap,
      title: "Technology Revolution",
      description: "We're at the beginning of a fundamental shift in how AI and payments work together",
      details: "This convergence of sovereign AI, edge computing, and autonomous systems will redefine finance."
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" data-testid="badge-vision">Our Vision</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Pioneering the Next Technology Revolution
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We believe we're witnessing the dawn of a new era where AI becomes sovereign, systems become 
            distributed, and innovation becomes open. This technological revolution will fundamentally 
            reshape how we think about payments, privacy, and digital autonomy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {principles.map((principle, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-principle-${index}`}>
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <principle.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-xl">{principle.title}</CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <CardDescription className="text-base">{principle.description}</CardDescription>
                <p className="text-sm text-muted-foreground">{principle.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center bg-card/50 rounded-lg p-8 border">
          <h3 className="text-2xl font-bold mb-4">Join the Revolution</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We're not just building payment solutions - we're architecting the infrastructure for a new era 
            of sovereign, distributed, and open financial technology. The future is being built today, and 
            it starts with taking control of our AI systems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              data-testid="button-learn-more-vision"
              onClick={() => console.log('Learn More clicked')}
            >
              Learn More About Our Vision
            </Button>
            <Button 
              variant="outline"
              size="lg"
              data-testid="button-open-source"
              onClick={() => console.log('Open Source clicked')}
            >
              Explore Our Open Source
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}