import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Users, Trophy, Target } from "lucide-react";
import partnershipImage from "@assets/generated_images/enterprise_partnership_handshake_scene_e325cc3a.png";

export default function Partners() {
  // Early-stage partnerships (realistic for a startup)
  const partners = [
    { name: "Beta Partner A", category: "Wearables" },
    { name: "Beta Partner B", category: "IoT" },
    { name: "Pilot Client C", category: "Fintech" }
  ];

  const partnerTypes = [
    {
      icon: Building2,
      title: "Technology Manufacturers",
      description: "Working with innovative hardware manufacturers to integrate payment solutions into wearable devices",
      count: "Early Stage"
    },
    {
      icon: Users,
      title: "Pilot Programs",
      description: "Running pilot programs with forward-thinking companies exploring wearable payment solutions",
      count: "Active Pilots"
    },
    {
      icon: Trophy,
      title: "Platform Integration",
      description: "Building integrations with payment platforms and developing strategic partnerships",
      count: "In Development"
    }
  ];

  const achievements = [
    { metric: "AI-First", label: "Technology Approach" },
    { metric: "Security", label: "Bank-Grade Protocols" },
    { metric: "Innovation", label: "Cutting-Edge Research" },
    { metric: "Partnership", label: "Focused Growth" }
  ];

  return (
    <section id="partners" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" data-testid="badge-partners">Partners</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Building the Future Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We're working with innovative technology manufacturers and forward-thinking companies 
            to pioneer the next generation of wearable payment solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Partnership Image */}
          <div className="relative">
            <img
              src={partnershipImage}
              alt="Enterprise partnership handshake"
              className="w-full h-auto rounded-lg shadow-lg"
              data-testid="img-partnership"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-lg"></div>
          </div>

          {/* Partner Types */}
          <div className="space-y-6">
            {partnerTypes.map((type, index) => (
              <Card key={index} className="hover-elevate" data-testid={`card-partner-type-${index}`}>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <type.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{type.title}</CardTitle>
                      <Badge variant="outline" className="mt-1">{type.count}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription>{type.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Partner Logos Grid */}
        <div className="space-y-8 mb-16">
          <h3 className="text-xl font-semibold text-center">Early Partners & Pilots</h3>
          <div className="grid grid-cols-3 gap-8 items-center justify-center">
            {partners.map((partner, index) => (
              <Card key={index} className="hover-elevate p-6 text-center" data-testid={`card-partner-${index}`}>
                <div className="space-y-2">
                  <div className="h-8 w-8 bg-muted rounded-md mx-auto flex items-center justify-center">
                    <Target className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="text-sm font-medium">{partner.name}</div>
                  <Badge variant="secondary" className="text-xs">{partner.category}</Badge>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-primary/5 rounded-lg p-8">
          <div className="text-center space-y-4 mb-8">
            <h3 className="text-2xl font-bold">Our Foundation</h3>
            <p className="text-muted-foreground">
              Built on innovation, security, and strategic partnerships
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center space-y-2" data-testid={`achievement-${index}`}>
                <div className="text-3xl font-bold text-primary">{achievement.metric}</div>
                <div className="text-sm text-muted-foreground">{achievement.label}</div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button 
              size="lg"
              data-testid="button-become-partner"
              onClick={() => console.log('Become a Partner clicked')}
            >
              Become a Partner
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}