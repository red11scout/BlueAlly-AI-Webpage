import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, DollarSign, ArrowLeft, Calculator, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Impact() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <DollarSign className="h-8 w-8 text-primary" />
            </div>
            Step 6: Quantify Impact
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Translating KPI deltas into dollars. We calculate Revenue, Cost, Cash Flow, and Risk impact to build the business case.
          </p>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-sm font-medium text-muted-foreground">Next Step</div>
          <div className="font-bold text-primary">Score & Rank</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-l-4 border-l-green-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-700">
              <TrendingUp className="h-5 w-5" />
              Revenue Impact
            </CardTitle>
            <CardDescription className="font-mono text-xs bg-muted p-1 rounded w-fit">
              Formula: (Uplift % × Baseline) × Margin %
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                <strong>Scenario:</strong> AI-driven product recommendations increase average order value.
              </p>
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <div className="flex justify-between text-sm mb-1">
                  <span>Baseline Revenue:</span>
                  <span className="font-medium">$10M</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Uplift (5%):</span>
                  <span className="font-medium">+$500k</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-green-200 font-bold text-green-800">
                  <span>Net Impact (20% Margin):</span>
                  <span>$100,000</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <Calculator className="h-5 w-5" />
              Cost Reduction
            </CardTitle>
            <CardDescription className="font-mono text-xs bg-muted p-1 rounded w-fit">
              Formula: (Hours Saved × Loaded Rate) + Direct Savings
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                <strong>Scenario:</strong> Automating invoice processing reduces manual data entry.
              </p>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <div className="flex justify-between text-sm mb-1">
                  <span>Hours Saved:</span>
                  <span className="font-medium">2,000 hrs</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Loaded Rate:</span>
                  <span className="font-medium">$50/hr</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-blue-200 font-bold text-blue-800">
                  <span>Total Savings:</span>
                  <span>$100,000</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-purple-700">
              <DollarSign className="h-5 w-5" />
              Cash Flow Impact
            </CardTitle>
            <CardDescription className="font-mono text-xs bg-muted p-1 rounded w-fit">
              Formula: (Days Improvement × Daily Revenue) × Working Capital %
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                <strong>Scenario:</strong> Faster collections process reduces Days Sales Outstanding (DSO).
              </p>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                <div className="flex justify-between text-sm mb-1">
                  <span>Days Improved:</span>
                  <span className="font-medium">5 Days</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Daily Revenue:</span>
                  <span className="font-medium">$50k</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-purple-200 font-bold text-purple-800">
                  <span>Working Capital Gain (10%):</span>
                  <span>$25,000</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-700">
              <Calculator className="h-5 w-5" />
              Risk Value
            </CardTitle>
            <CardDescription className="font-mono text-xs bg-muted p-1 rounded w-fit">
              Formula: (Prob × Impact) Before - (Prob × Impact) After
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                <strong>Scenario:</strong> AI contract review reduces probability of missed renewal dates.
              </p>
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                <div className="flex justify-between text-sm mb-1">
                  <span>Risk Exposure (Before):</span>
                  <span className="font-medium">$100k</span>
                </div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Risk Exposure (After):</span>
                  <span className="font-medium">$20k</span>
                </div>
                <div className="flex justify-between text-sm pt-2 border-t border-orange-200 font-bold text-orange-800">
                  <span>Risk Avoidance Value:</span>
                  <span>$80,000</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-between pt-6 border-t border-border">
        <Link href="/kpis">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Previous: KPIs
          </Button>
        </Link>
        <Link href="/prioritize">
          <Button className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Next: Score & Rank <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
