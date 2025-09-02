import { PhishingDetector } from "@/components/PhishingDetector";
import securityHero from "@/assets/security-hero.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary-glow/10">
      {/* Hero Section */}
      <section className="relative py-16 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent" />
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${securityHero})` }}
        />
        
        <div className="relative max-w-6xl mx-auto text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-primary to-primary-glow bg-clip-text text-transparent">
              Stay Protected Online
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Advanced AI-powered phishing detection to safeguard your digital life from malicious websites and online threats
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center gap-2 bg-card/80 backdrop-blur px-4 py-2 rounded-full border">
              <div className="h-2 w-2 bg-success rounded-full animate-pulse" />
              <span>Real-time Analysis</span>
            </div>
            <div className="flex items-center gap-2 bg-card/80 backdrop-blur px-4 py-2 rounded-full border">
              <div className="h-2 w-2 bg-warning rounded-full animate-pulse" />
              <span>ML Detection</span>
            </div>
            <div className="flex items-center gap-2 bg-card/80 backdrop-blur px-4 py-2 rounded-full border">
              <div className="h-2 w-2 bg-primary rounded-full animate-pulse" />
              <span>Instant Results</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 px-4">
        <PhishingDetector />
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How <span className="text-primary">PhishGuard</span> Protects You
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Multi-layered security analysis to identify and warn about potential phishing threats
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-r from-primary to-primary-glow mx-auto flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="text-xl font-semibold">Domain Analysis</h3>
              <p className="text-muted-foreground">
                Analyze domain reputation, age, and suspicious patterns to identify potential threats
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-r from-primary to-primary-glow mx-auto flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="text-xl font-semibold">Security Validation</h3>
              <p className="text-muted-foreground">
                Check SSL certificates, encryption levels, and security configurations
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="h-16 w-16 rounded-full bg-gradient-to-r from-primary to-primary-glow mx-auto flex items-center justify-center">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="text-xl font-semibold">Smart Alerts</h3>
              <p className="text-muted-foreground">
                Receive instant warnings with detailed explanations and safety recommendations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t bg-card/50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-muted-foreground">
            © 2024 PhishGuard. Protecting your digital safety with advanced threat detection.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;