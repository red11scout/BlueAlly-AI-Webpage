import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Target, Search, Zap, BarChart3, DollarSign, Trophy, Bot, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const steps = [
    { id: 1, title: "Strategy", icon: Target, desc: "Anchor to business goals", path: "/strategy" },
    { id: 2, title: "Friction", icon: Search, desc: "Inventory pain points", path: "/friction" },
    { id: 3, title: "Workflows", icon: Zap, desc: "Map to processes", path: "/workflows" },
    { id: 4, title: "Primitives", icon: Bot, desc: "Match AI capabilities", path: "/primitives" },
    { id: 5, title: "KPIs", icon: BarChart3, desc: "Define success metrics", path: "/kpis" },
    { id: 6, title: "Impact", icon: DollarSign, desc: "Quantify ROI", path: "/impact" },
    { id: 7, title: "Prioritize", icon: Trophy, desc: "Score & rank roadmap", path: "/prioritize" },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground p-8 md:p-16 shadow-2xl">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent" />
        
        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center rounded-full border border-primary-foreground/30 bg-primary-foreground/10 px-3 py-1 text-sm font-medium backdrop-blur-sm">
            <Zap className="mr-2 h-4 w-4 text-secondary" />
            AI Use Case Workshop
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight">
            Unlock the Other <span className="text-secondary">80%</span> of Your Data
          </h1>
          
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-2xl leading-relaxed">
            Most organizations only leverage 20% of their insights. Our 7-Step Framework helps you harness Generative AI to transform unstructured data into decision-making power.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <Link href="/strategy">
              <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold h-12 px-8 text-base shadow-lg shadow-secondary/20">
                Explore the Framework <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 h-12 px-8 text-base">
              Download Guide
            </Button>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="grid md:grid-cols-3 gap-8">
        <Card className="bg-card border-none shadow-lg hover:shadow-xl transition-all duration-300 group">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Target className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold text-primary">80%</CardTitle>
            <CardDescription className="text-base font-medium text-foreground/80">Unstructured Data</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              Unlock value trapped in emails, documents, and conversations that traditional analytics miss.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-none shadow-lg hover:shadow-xl transition-all duration-300 group">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <DollarSign className="h-6 w-6 text-secondary" />
            </div>
            <CardTitle className="text-2xl font-bold text-primary">60%</CardTitle>
            <CardDescription className="text-base font-medium text-foreground/80">IT Budget Waste</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              Stop overspending on structured data systems that only deliver a fraction of the business value.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card border-none shadow-lg hover:shadow-xl transition-all duration-300 group">
          <CardHeader>
            <div className="w-12 h-12 rounded-lg bg-accent/50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-2xl font-bold text-primary">3</CardTitle>
            <CardDescription className="text-base font-medium text-foreground/80">Ideal Use Cases</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">
              We help you identify and prioritize the top 3 high-impact AI initiatives for your roadmap.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* The Framework Steps */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-3xl font-bold text-primary">The 7-Step Framework</h2>
          <p className="text-muted-foreground text-lg">
            A proven methodology to move from "AI Hype" to "Business Value" in a single workshop.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step) => (
            <Link key={step.id} href={step.path}>
              <div className="group cursor-pointer relative overflow-hidden rounded-xl border border-border bg-card p-6 hover:border-primary/50 hover:shadow-md transition-all duration-300 h-full">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-lg bg-primary/5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    <step.icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-muted-foreground group-hover:text-primary transition-colors">0{step.id}</span>
                </div>
                <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
                <div className="absolute bottom-0 left-0 h-1 bg-primary w-0 group-hover:w-full transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="rounded-2xl bg-muted p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-border">
        <div className="space-y-4 max-w-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-primary">Ready to build your AI Roadmap?</h2>
          <p className="text-muted-foreground text-lg">
            Schedule a workshop with our experts to apply this framework to your organization.
          </p>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 className="h-4 w-4 text-secondary" />
              2-Hour Executive Session
            </li>
            <li className="flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 className="h-4 w-4 text-secondary" />
              Deliverable: Prioritized Use Case Roadmap
            </li>
          </ul>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 w-full md:w-auto">
            Book Workshop
          </Button>
          <Button variant="outline" size="lg" className="w-full md:w-auto bg-background">
            Contact Sales
          </Button>
        </div>
      </section>
    </div>
  );
}
