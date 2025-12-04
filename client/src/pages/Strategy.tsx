import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Target, TrendingUp, ArrowLeft, CheckCircle2, Lightbulb } from "lucide-react";
import { Link } from "wouter";

export default function Strategy() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Target className="h-8 w-8 text-primary" />
            </div>
            Step 1: Anchor to Strategy
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Aligning AI initiatives with core business drivers to ensure executive sponsorship and measurable ROI.
          </p>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-sm font-medium text-muted-foreground">Next Step</div>
          <div className="font-bold text-primary">Inventory Functions</div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <Card className="border-l-4 border-l-primary shadow-md">
            <CardHeader>
              <CardTitle className="text-xl">The Strategic Foundation</CardTitle>
              <CardDescription>
                Successful AI adoption starts with business goals, not technology.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Research shows that "Lack of Executive Sponsorship" is the #1 reason AI projects fail. 
                By anchoring your AI roadmap to the company's strategic initiatives, you ensure alignment 
                and secure the necessary resources for success.
              </p>
              
              <div className="bg-muted/50 p-6 rounded-xl border border-border mt-4">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-secondary" />
                  Example: Retail Company Strategy Alignment
                </h3>
                <div className="grid gap-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-card p-4 rounded-lg border border-border/50">
                      <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Strategic Goal</div>
                      <div className="font-medium">Expand into European Market by Q4</div>
                    </div>
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                      <div className="text-xs font-bold text-secondary uppercase tracking-wider mb-1">AI Opportunity</div>
                      <div className="font-medium">Automated localization & compliance checking for product listings</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-card p-4 rounded-lg border border-border/50">
                      <div className="text-xs font-bold text-primary uppercase tracking-wider mb-1">Strategic Goal</div>
                      <div className="font-medium">Reduce Customer Churn by 15%</div>
                    </div>
                    <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
                      <div className="text-xs font-bold text-secondary uppercase tracking-wider mb-1">AI Opportunity</div>
                      <div className="font-medium">Predictive churn modeling & personalized retention offers</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-secondary" />
                  Business Drivers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <span><strong>Grow Revenue:</strong> New markets, products, or customer segments.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <span><strong>Decrease Cost:</strong> Operational efficiency and automation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <span><strong>Increase Cash Flow:</strong> Faster cycles and working capital optimization.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary mt-0.5" />
                    <span><strong>Reduce Risk:</strong> Compliance, security, and error reduction.</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Pre-Work Checklist</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Analyze financial statements & ratios
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Breakdown revenue streams by offering
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Map leadership structure & functions
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-secondary" />
                    Identify competitor AI initiatives
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <Card className="bg-primary text-primary-foreground border-none shadow-xl">
            <CardHeader>
              <CardTitle className="text-lg">Why Start Here?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="opacity-90">
                Organizations currently spend <strong>60%</strong> of their IT budget on structured data systems that yield only <strong>20%</strong> of potential insights.
              </p>
              <div className="h-px bg-primary-foreground/20 my-4" />
              <p className="font-medium text-secondary">
                Generative AI unlocks the other 80%—the unstructured data in documents, emails, and conversations.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-accent/30 border-accent">
            <CardHeader>
              <CardTitle className="text-lg text-primary">Workshop Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                In the live workshop, we will work with your leadership team to:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sm font-medium text-primary">
                <li>Review current OKRs</li>
                <li>Identify top 3 strategic gaps</li>
                <li>Map gaps to data availability</li>
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t border-border">
        <Link href="/">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Button>
        </Link>
        <Link href="/friction">
          <Button className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Next: Inventory Functions <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
