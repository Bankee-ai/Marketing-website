import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Smartphone, Brain, Shield, Zap, Globe, Users } from "lucide-react";
import wearableDevicesImage from "@assets/generated_images/wearable_payment_devices_collection_eab7c67b.png";

export default function Solutions() {
  const solutions = [
    {
      icon: Smartphone,
      title: "Wearable Integration",
      description: "Seamless payment integration for smartwatches, fitness trackers, and IoT wearables",
      features: ["NFC Technology", "Biometric Auth", "Real-time Processing"],
      image: wearableDevicesImage
    },
    {
      icon: Brain,
      title: "AI-Powered Analytics",
      description: "Advanced machine learning algorithms for fraud detection and user behavior analysis",
      features: ["Fraud Detection", "Predictive Analytics", "User Insights"],
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security protocols designed for enterprise-scale wearable deployments",
      features: ["End-to-End Encryption", "Compliance Ready", "Risk Management"],
    }
  ];

  const additionalFeatures = [
    { icon: Zap, title: "Lightning Fast", description: "Sub-second transaction processing" },
    { icon: Globe, title: "Global Scale", description: "Multi-currency, multi-region support" },
    { icon: Users, title: "Enterprise Ready", description: "Built for enterprise deployment" }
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
            From wearable integration to AI-powered analytics, we provide the complete technology stack
            for next-generation payment experiences.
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