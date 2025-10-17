import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, ArrowLeft, Target, BookOpen, Users as UsersIcon, Lock } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-card">
      {/* Navigation */}
      <nav className="bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="font-bold text-xl">Smart ID System</span>
          </Link>
          <Link to="/">
            <Button variant="ghost">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              About the Project
            </h1>
            <p className="text-xl text-muted-foreground">
              Tamper-Proof Smart ID Card Generation System for College Students and Faculty
            </p>
          </div>

          {/* Abstract */}
          <Card className="p-8 mb-8 shadow-card animate-slide-up">
            <div className="flex items-start gap-4 mb-4">
              <BookOpen className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">Abstract</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  This project automates the creation of secure, tamper-proof ID cards for students and faculty. 
                  The system integrates chip-based smart card technology, biometric authentication, and encryption 
                  to prevent forgery and unauthorized duplication. It ensures real-time issuance, secure data handling, 
                  and robust identity verification for modern academic institutions.
                </p>
              </div>
            </div>
          </Card>

          {/* Problem Statement */}
          <Card className="p-8 mb-8 shadow-card animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <div className="flex items-start gap-4">
              <Target className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">Problem Statement</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Manual ID card systems are prone to errors, duplication, and tampering. Institutions struggle to 
                  prevent unauthorized access and identity fraud. There's a critical need for a secure, automated 
                  system that generates tamper-proof ID cards with embedded chips, biometric data, and encrypted credentials.
                </p>
              </div>
            </div>
          </Card>

          {/* Objectives */}
          <Card className="p-8 mb-8 shadow-card animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="flex items-start gap-4">
              <Lock className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-2xl font-bold mb-4">Key Objectives</h2>
                <ul className="space-y-3 text-lg text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Generate tamper-proof ID cards for students and faculty</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Encrypt personal and institutional data using advanced cryptography</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Embed RFID/NFC chip simulation for secure access control</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Integrate biometric authentication (simulated) for enhanced security</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Provide role-based admin dashboard for card management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Enable instant verification and real-time card validation</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Technology Stack */}
          <Card className="p-8 mb-8 shadow-card animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <h2 className="text-2xl font-bold mb-6">Technology Stack</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-lg mb-3 text-primary">Frontend</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• React with TypeScript</li>
                  <li>• Tailwind CSS for styling</li>
                  <li>• Modern responsive design</li>
                  <li>• shadcn/ui components</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-3 text-primary">Backend & Security</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Lovable Cloud (Supabase)</li>
                  <li>• PostgreSQL database</li>
                  <li>• JWT authentication</li>
                  <li>• AES-256 encryption</li>
                  <li>• Row-level security</li>
                </ul>
              </div>
            </div>
          </Card>

          {/* Team */}
          <Card className="p-8 shadow-card animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <div className="flex items-start gap-4">
              <UsersIcon className="h-8 w-8 text-primary flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-6">Project Team</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="font-semibold text-lg">Sandra TK</p>
                    <p className="text-muted-foreground">RA2411003012068</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="font-semibold text-lg">Sreya Mary Thomas</p>
                    <p className="text-muted-foreground">RA2411003012064</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="font-semibold text-lg">Daffney Rithika E</p>
                    <p className="text-muted-foreground">RA2411003012046</p>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="font-semibold text-lg">Muchkur Manaswini</p>
                    <p className="text-muted-foreground">RA2411003010271</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link to="/auth">
              <Button variant="secure" size="lg">
                Access System Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
