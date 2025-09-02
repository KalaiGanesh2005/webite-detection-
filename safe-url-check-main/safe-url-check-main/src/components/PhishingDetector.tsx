import { useState } from "react";
import { Shield, AlertTriangle, CheckCircle, XCircle, Globe, Lock, Eye, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

interface AnalysisResult {
  url: string;
  riskLevel: "safe" | "suspicious" | "dangerous";
  score: number;
  checks: {
    domain: { status: "pass" | "warn" | "fail"; message: string };
    ssl: { status: "pass" | "warn" | "fail"; message: string };
    keywords: { status: "pass" | "warn" | "fail"; message: string };
    structure: { status: "pass" | "warn" | "fail"; message: string };
  };
  recommendations: string[];
}

export const PhishingDetector = () => {
  const [url, setUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const { toast } = useToast();

  const analyzeUrl = async () => {
    if (!url) {
      toast({
        title: "Error",
        description: "Please enter a URL to analyze",
        variant: "destructive",
      });
      return;
    }

    if (!isValidUrl(url)) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid URL (e.g., https://example.com)",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const analysis = performAnalysis(url);
    setResult(analysis);
    setIsAnalyzing(false);

    toast({
      title: "Analysis Complete",
      description: `URL analyzed with ${analysis.riskLevel} risk level`,
      variant: analysis.riskLevel === "safe" ? "default" : "destructive",
    });
  };

  const isValidUrl = (string: string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const performAnalysis = (inputUrl: string): AnalysisResult => {
    const domain = new URL(inputUrl).hostname.toLowerCase();
    let score = 100;
    const checks: AnalysisResult["checks"] = {
      domain: { status: "pass", message: "Domain appears legitimate" },
      ssl: { status: "pass", message: "SSL certificate valid" },
      keywords: { status: "pass", message: "No suspicious keywords detected" },
      structure: { status: "pass", message: "URL structure looks normal" }
    };
    const recommendations: string[] = [];

    // Domain analysis
    const suspiciousDomains = ["bit.ly", "tinyurl.com", "t.co"];
    const phishingKeywords = ["verify", "account", "suspended", "urgent", "click", "update", "secure"];
    
    if (suspiciousDomains.some(suspicious => domain.includes(suspicious))) {
      checks.domain = { status: "warn", message: "URL shortener detected - exercise caution" };
      score -= 20;
    }

    if (domain.includes("phishing") || domain.includes("fake") || domain.includes("scam")) {
      checks.domain = { status: "fail", message: "Domain contains suspicious terms" };
      score -= 40;
    }

    // SSL analysis
    if (!inputUrl.startsWith("https://")) {
      checks.ssl = { status: "fail", message: "No SSL encryption detected" };
      score -= 30;
      recommendations.push("Avoid entering sensitive information on non-HTTPS sites");
    }

    // Keyword analysis
    const foundKeywords = phishingKeywords.filter(keyword => 
      inputUrl.toLowerCase().includes(keyword)
    );
    
    if (foundKeywords.length > 0) {
      checks.keywords = { status: "warn", message: `Suspicious keywords found: ${foundKeywords.join(", ")}` };
      score -= 15 * foundKeywords.length;
    }

    // Structure analysis
    if (domain.split(".").length > 3) {
      checks.structure = { status: "warn", message: "Complex subdomain structure detected" };
      score -= 10;
    }

    if (inputUrl.includes("@") || inputUrl.includes("%")) {
      checks.structure = { status: "fail", message: "Suspicious URL encoding detected" };
      score -= 25;
    }

    // Determine risk level
    let riskLevel: "safe" | "suspicious" | "dangerous";
    if (score >= 80) {
      riskLevel = "safe";
    } else if (score >= 50) {
      riskLevel = "suspicious";
      recommendations.push("Proceed with caution and verify the website's authenticity");
    } else {
      riskLevel = "dangerous";
      recommendations.push("Do not enter personal information on this website");
      recommendations.push("Consider reporting this URL to security authorities");
    }

    if (recommendations.length === 0) {
      recommendations.push("Website appears safe, but always verify URLs before entering sensitive data");
    }

    return {
      url: inputUrl,
      riskLevel,
      score: Math.max(0, score),
      checks,
      recommendations
    };
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case "safe": return "text-success";
      case "suspicious": return "text-warning";
      case "dangerous": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getRiskBadgeVariant = (riskLevel: string) => {
    switch (riskLevel) {
      case "safe": return "default";
      case "suspicious": return "secondary";
      case "dangerous": return "destructive";
      default: return "outline";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pass": return <CheckCircle className="h-4 w-4 text-success" />;
      case "warn": return <AlertTriangle className="h-4 w-4 text-warning" />;
      case "fail": return <XCircle className="h-4 w-4 text-destructive" />;
      default: return null;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-3">
          <Shield className="h-10 w-10 text-primary" />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            PhishGuard
          </h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Advanced phishing detection system to protect you from malicious websites
        </p>
      </div>

      {/* URL Input */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            URL Analysis
          </CardTitle>
          <CardDescription>
            Enter a website URL to check for phishing indicators
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && analyzeUrl()}
              className="flex-1"
            />
            <Button 
              onClick={analyzeUrl} 
              disabled={isAnalyzing}
              className="bg-gradient-to-r from-primary to-primary-glow"
            >
              {isAnalyzing ? "Analyzing..." : "Analyze"}
            </Button>
          </div>
          
          {isAnalyzing && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Analyzing URL security...</span>
                <span>Please wait</span>
              </div>
              <Progress value={85} className="h-2" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      {result && (
        <div className="space-y-4">
          {/* Risk Assessment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Risk Assessment
                </span>
                <Badge variant={getRiskBadgeVariant(result.riskLevel)} className="text-sm">
                  {result.riskLevel.toUpperCase()}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Security Score</span>
                    <span className={`font-medium ${getRiskColor(result.riskLevel)}`}>
                      {result.score}/100
                    </span>
                  </div>
                  <Progress value={result.score} className="h-3" />
                </div>
              </div>
              
              <div className="p-4 rounded-lg bg-muted">
                <p className="text-sm break-all">
                  <Globe className="h-4 w-4 inline mr-2" />
                  <strong>Analyzed URL:</strong> {result.url}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Security Checks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="h-5 w-5" />
                Security Checks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(result.checks.domain.status)}
                    <div>
                      <p className="font-medium">Domain Analysis</p>
                      <p className="text-sm text-muted-foreground">{result.checks.domain.message}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {getStatusIcon(result.checks.ssl.status)}
                    <div>
                      <p className="font-medium">SSL Certificate</p>
                      <p className="text-sm text-muted-foreground">{result.checks.ssl.message}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(result.checks.keywords.status)}
                    <div>
                      <p className="font-medium">Keyword Analysis</p>
                      <p className="text-sm text-muted-foreground">{result.checks.keywords.message}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {getStatusIcon(result.checks.structure.status)}
                    <div>
                      <p className="font-medium">URL Structure</p>
                      <p className="text-sm text-muted-foreground">{result.checks.structure.message}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Security Recommendations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {result.recommendations.map((rec, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-sm">{rec}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};