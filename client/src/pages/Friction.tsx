import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Search, ArrowLeft, AlertTriangle, Clock, FileWarning, Users, Database, Repeat, Info } from "lucide-react";
import { Link } from "wouter";

export default function Friction() {
  const frictionPoints = [
    {
      title: "Delays and Handoffs",
      icon: Clock,
      desc: "Process bottlenecks where work waits for approvals or coordination between teams.",
      example: "Waiting 3 days for legal to review a standard NDA.",
      color: "text-orange-500",
      bg: "bg-orange-500/10"
    },
    {
      title: "Compliance Gaps",
      icon: FileWarning,
      desc: "Regulatory violations, audit findings, and inconsistent policy adherence.",
      example: "Inconsistent tagging of PII in customer support tickets.",
      color: "text-red-500",
      bg: "bg-red-500/10"
    },
    {
      title: "Data Silos",
      icon: Database,
      desc: "Information trapped in disconnected systems requiring manual aggregation.",
      example: "Sales reps manually copying data from LinkedIn to CRM.",
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      title: "Rework and Errors",
      icon: AlertTriangle,
      desc: "High error rates and quality failures requiring manual correction and validation.",
      example: "Manual data entry errors in invoice processing.",
      color: "text-yellow-500",
      bg: "bg-yellow-500/10"
    },
    {
      title: "Knowledge Gaps",
      icon: Users,
      desc: "Work stalls when employees lack expertise or need specialist input.",
      example: "Junior devs waiting for senior architects to explain legacy code.",
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    },
    {
      title: "Low-Value Repetitive Work",
      icon: Repeat,
      desc: "High-volume, low-complexity tasks consuming employee time without adding value.",
      example: "Copy-pasting weekly status updates from Jira to email.",
      color: "text-gray-500",
      bg: "bg-gray-500/10"
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Search className="h-8 w-8 text-primary" />
            </div>
            Step 2: Inventory Functions
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Identifying where friction lives across your organization. We look for the "sand in the gears" that slows down value delivery.
          </p>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-sm font-medium text-muted-foreground">Next Step</div>
          <div className="font-bold text-primary">Map Workflows</div>
        </div>
      </div>

      <Card className="bg-accent/20 border-accent">
        <CardContent className="p-6 flex items-start gap-4">
          <Info className="h-6 w-6 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-primary mb-1">The Friction Inventory Approach</h3>
            <p className="text-muted-foreground">
              We don't just ask "what do you want AI to do?" Instead, we ask "where does work get stuck?" 
              By inventorying friction points first, we ensure AI solves real operational problems rather than just being a novelty.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {frictionPoints.map((point, index) => (
          <Card key={index} className="group hover:border-primary/50 transition-all duration-300 hover:shadow-lg">
            <CardHeader>
              <div className={`w-12 h-12 rounded-lg ${point.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <point.icon className={`h-6 w-6 ${point.color}`} />
              </div>
              <CardTitle className="text-xl">{point.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground min-h-[3rem]">{point.desc}</p>
              <div className="bg-muted/50 p-3 rounded-md text-sm border border-border/50">
                <span className="font-semibold text-foreground block mb-1">Common Example:</span>
                <span className="text-muted-foreground italic">"{point.example}"</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold">Common Friction Areas by Department</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Human Resources</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Screening thousands of resumes manually</li>
                <li>Answering repetitive benefits questions</li>
                <li>Onboarding documentation compliance</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">IT Operations</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>L1 support ticket triage and routing</li>
                <li>Legacy code documentation and refactoring</li>
                <li>Incident post-mortem analysis</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Legal & Procurement</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Contract redlining and risk review</li>
                <li>Vendor compliance verification</li>
                <li>RFP response generation</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Marketing & Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Personalizing outreach at scale</li>
                <li>Content localization and variation</li>
                <li>CRM data hygiene and enrichment</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t border-border">
        <Link href="/strategy">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Previous: Strategy
          </Button>
        </Link>
        <Link href="/workflows">
          <Button className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Next: Map Workflows <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
