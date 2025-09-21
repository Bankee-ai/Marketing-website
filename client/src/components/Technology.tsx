import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Cpu, Network, Lock, TrendingUp, Code, Database } from "lucide-react";
import aiVisualizationImage from "@assets/generated_images/AI_neural_network_technology_visualization_09524d17.png";

export default function Technology() {
  const technologies = [
    {
      icon: Cpu,
      title: "Agentic Payment Solutions",
      description: "Autonomous AI agents that independently manage payment workflows with open banking integration",
      capabilities: ["Autonomous Transaction Management", "Open Banking Orchestration", "Self-Learning Payment Optimization"]
    },
    {
      icon: Network,
      title: "Neural Networks",
      description: "Deep learning models optimized for payment processing and fraud detection",
      capabilities: ["Real-time Processing", "Anomaly Detection", "Behavioral Analysis"]
    },
    {
      icon: Lock,
      title: "European Sovereign Security",
      description: "EU-compliant security protocols ensuring data sovereignty and regulatory compliance",
      capabilities: ["GDPR Compliance", "European Data Residency", "PSD2 Security Standards"]
    },
    {
      icon: TrendingUp,
      title: "Predictive Analytics",
      description: "Machine learning models that predict and prevent fraudulent activities",
      capabilities: ["Risk Scoring", "Fraud Prevention", "User Profiling"]
    }
  ];

  const techSpecs = [
    { icon: Code, label: "APIs", value: "Open Banking & PSD2" },
    { icon: Database, label: "Processing", value: "<100ms latency" },
    { icon: Lock, label: "Compliance", value: "GDPR & PSD2 Ready" },
    { icon: TrendingUp, label: "Coverage", value: "EU Sovereign Infrastructure" }
  ];

  return (
    <section id="technology" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" data-testid="badge-technology">Technology</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
                Powered by Advanced AI & Machine Learning
              </h2>
              <p className="text-lg text-muted-foreground">
                Our proprietary technology stack combines Agentic payment solutions, open banking APIs, 
                and sovereign European infrastructure to deliver secure, autonomous payment experiences 
                for wearable devices while ensuring complete data sovereignty.
              </p>
            </div>

            {/* Technology Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {technologies.map((tech, index) => (
                <Card key={index} className="hover-elevate" data-testid={`card-technology-${index}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-primary/10 rounded-md flex items-center justify-center">
                        <tech.icon className="h-4 w-4 text-primary" />
                      </div>
                      <CardTitle className="text-base">{tech.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-sm mb-3">{tech.description}</CardDescription>
                    <div className="space-y-1">
                      {tech.capabilities.map((capability, capIndex) => (
                        <div key={capIndex} className="text-xs text-muted-foreground flex items-center gap-2">
                          <div className="h-1 w-1 bg-primary rounded-full"></div>
                          {capability}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Tech Specs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t">
              {techSpecs.map((spec, index) => (
                <div key={index} className="text-center space-y-2" data-testid={`spec-${index}`}>
                  <div className="h-8 w-8 bg-muted rounded-md flex items-center justify-center mx-auto">
                    <spec.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs font-medium text-muted-foreground">{spec.label}</div>
                    <div className="text-sm font-semibold">{spec.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <Button 
              size="lg" 
              className="w-full sm:w-auto"
              data-testid="button-explore-technology"
              onClick={() => console.log('Explore Technology clicked')}
            >
              Explore Our Technology
            </Button>
          </div>

          {/* AI Visualization Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src={aiVisualizationImage}
                alt="AI neural network visualization"
                className="w-full h-auto rounded-lg shadow-lg"
                data-testid="img-ai-visualization"
              />
            </div>
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-bl from-accent/20 to-transparent rounded-lg transform -rotate-2 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
}