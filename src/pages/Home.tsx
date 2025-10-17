import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, Lock, QrCode, Database, Users, FileCheck } from "lucide-react";
import { Link } from "react-router-dom";
import heroBanner from "@/assets/hero-banner.jpg";

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: "Tamper-Proof Security",
      description: "Advanced AES-256 encryption ensures ID card data cannot be forged or duplicated",
    },
    {
      icon: QrCode,
      title: "Smart QR Technology",
      description: "Unique QR codes with embedded encrypted chip ID for instant verification",
    },
    {
      icon: Lock,
      title: "Biometric Integration",
      description: "Simulated biometric authentication for enhanced security and access control",
    },
    {
      icon: Database,
      title: "Secure Database",
      description: "Encrypted storage of personal and institutional data with role-based access",
    },
    {
      icon: Users,
      title: "Multi-Role Management",
      description: "Separate access levels for administrators and operators with audit trails",
    },
    {
      icon: FileCheck,
      title: "Instant Card Generation",
      description: "Real-time ID card creation with PDF export for professional printing",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl">Smart ID System</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/verify">
              <Button variant="ghost">Verify Card</Button>
            </Link>
            <Link to="/auth">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link to="/about">
              <Button variant="outline">About</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroBanner})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 gradient-hero opacity-90"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center text-primary-foreground animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Tamper-Proof Smart ID Card Generation System
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-95">
              Advanced security for academic institutions with encryption, biometric authentication, and real-time verification
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/auth">
                <Button variant="hero" size="lg" className="text-lg">
                  Get Started
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="text-lg bg-background/10 backdrop-blur-sm border-primary-foreground/50 text-primary-foreground hover:bg-background/20">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl font-bold mb-4">Advanced Security Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade protection with cutting-edge technology for complete identity security
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="p-6 shadow-card hover:shadow-secure transition-smooth animate-slide-up border-border/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <feature.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 gradient-primary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center text-primary-foreground">
            <div className="animate-fade-in">
              <div className="text-5xl font-bold mb-2">256-bit</div>
              <div className="text-lg opacity-90">AES Encryption</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="text-5xl font-bold mb-2">100%</div>
              <div className="text-lg opacity-90">Tamper-Proof</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="text-5xl font-bold mb-2">Instant</div>
              <div className="text-lg opacity-90">Card Generation</div>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
              <div className="text-5xl font-bold mb-2">Secure</div>
              <div className="text-lg opacity-90">Database Storage</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="p-12 text-center shadow-secure gradient-card">
            <h2 className="text-3xl font-bold mb-4">Ready to Secure Your Institution?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join modern academic institutions using advanced ID card technology
            </p>
            <Link to="/auth">
              <Button variant="secure" size="lg" className="text-lg">
                Access Admin Dashboard
              </Button>
            </Link>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 border-t">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg">Smart ID System</span>
              </div>
              <p className="text-muted-foreground">
                Advanced tamper-proof ID card generation system for educational institutions
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-lg">Project Contributors</h3>
              <div className="space-y-2 text-muted-foreground">
                <p>Sandra TK - RA2411003012068</p>
                <p>Sreya Mary Thomas - RA2411003012064</p>
                <p>Daffney Rithika E - RA2411003012046</p>
                <p>Muchkur Manaswini - RA2411003010271</p>
              </div>
            </div>
          </div>
          <div className="text-center text-muted-foreground pt-8 border-t">
            <p>© 2025 Smart ID Card Generation System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
