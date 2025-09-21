import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Brain, Shield, Zap, Globe, Users } from "lucide-react";
import wearableDevicesImage from "@assets/generated_images/wearable_payment_devices_collection_eab7c67b.png";

export default function Solutions() {
  const solutions = [
    {
      icon: Smartphone,
      title: "Agentic Payment Solutions",
      description: "Autonomous AI-driven payment systems with open banking integration for wearable devices",
      features: ["Open Banking APIs", "Agentic AI", "EU Compliance"],
      image: wearableDevicesImage
    },
    {
      icon: Brain,
      title: "European Payment Infrastructure",
      description: "Sovereign European payment solutions ensuring data privacy and regulatory compliance",
      features: ["GDPR Compliant", "European Data Centers", "PSD2 Integration"],
    },
    {
      icon: Shield,
      title: "Open Banking Integration",
      description: "Seamless integration with European banking systems through standardized APIs",
      features: ["PSD2 APIs", "Bank-Grade Security", "Real-time Settlements"],
    }
  ];

  const additionalFeatures = [
    { icon: Zap, title: "Lightning Fast", description: "Sub-second open banking transactions" },
    { icon: Globe, title: "European Focus", description: "Sovereign EU payment infrastructure" },
    { icon: Users, title: "Agentic AI", description: "Autonomous payment intelligence" }
  ];

  return (
    <section id="solutions" className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="secondary" className="mb-4" data-testid="badge-solutions">Our Solutions</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Comprehensive Payment Solutions
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From Agentic payment solutions to sovereign European infrastructure, we provide the complete 
            technology stack for next-generation wearable payment experiences with open banking integration.
          </p>
        </div>

        {/* Main Solutions Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {solutions.map((solution, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-solution-${index}`}>
              <CardHeader>
                <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <solution.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{solution.title}</CardTitle>
                <CardDescription>{solution.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {solution.image && (
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-48 object-cover rounded-md mb-4"
                    data-testid={`img-solution-${index}`}
                  />
                )}
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-muted-foreground">Key Features:</h4>
                  <div className="flex flex-wrap gap-2">
                    {solution.features.map((feature, featureIndex) => (
                      <Badge key={featureIndex} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features */}
        <div className="grid sm:grid-cols-3 gap-6">
          {additionalFeatures.map((feature, index) => (
            <div key={index} className="text-center space-y-2" data-testid={`feature-${index}`}>
              <div className="h-10 w-10 bg-primary rounded-full flex items-center justify-center mx-auto">
                <feature.icon className="h-5 w-5 text-primary-foreground" />
              </div>
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}