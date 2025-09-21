import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Users, Trophy, Target } from "lucide-react";
import partnershipImage from "@assets/generated_images/enterprise_partnership_handshake_scene_e325cc3a.png";

export default function Partners() {
  // Mock partner logos (in a real app, these would be actual partner logos)
  const partners = [
    { name: "TechCorp", category: "Wearables" },
    { name: "SmartDevice Inc", category: "IoT" },
    { name: "PayFlow", category: "Fintech" },
    { name: "WearableTech", category: "Hardware" },
    { name: "AI Systems", category: "Software" },
    { name: "GlobalPay", category: "Payments" }
  ];

  const partnerTypes = [
    {
      icon: Building2,
      title: "Technology Manufacturers",
      description: "Leading hardware manufacturers integrating our payment solutions into their wearable devices",
      count: "25+ Partners"
    },
    {
      icon: Users,
      title: "Enterprise Clients",
      description: "Fortune 500 companies deploying our solutions across their employee ecosystems",
      count: "15+ Enterprises"
    },
    {
      icon: Trophy,
      title: "Platform Partners",
      description: "Strategic partnerships with major platforms and payment processors",
      count: "10+ Platforms"
    }
  ];

  const achievements = [
    { metric: "$2.5B+", label: "Transaction Volume" },
    { metric: "50M+", label: "Devices Enabled" },
    { metric: "99.9%", label: "System Reliability" },
    { metric: "24/7", label: "Global Support" }
  ];

  return (
    <section id="partners" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" data-testid="badge-partners">Partners</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We collaborate with leading technology manufacturers and enterprise clients to deliver 
            cutting-edge payment solutions at scale.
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
          <h3 className="text-xl font-semibold text-center">Our Technology Partners</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center">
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
            <h3 className="text-2xl font-bold">Partnership Impact</h3>
            <p className="text-muted-foreground">
              Real results from our collaborative approach to innovation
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