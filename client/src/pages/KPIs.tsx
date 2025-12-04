import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight, BarChart3, ArrowLeft, TrendingDown, TrendingUp, Target } from "lucide-react";
import { Link } from "wouter";

export default function KPIs() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <BarChart3 className="h-8 w-8 text-primary" />
            </div>
            Step 5: Define KPIs
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Establishing baselines and targets. If you can't measure it, you can't improve it.
          </p>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-sm font-medium text-muted-foreground">Next Step</div>
          <div className="font-bold text-primary">Quantify Impact</div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Measurement Framework Examples</CardTitle>
            <CardDescription>
              We standardize measurements (e.g., time in hours) to calculate ROI accurately.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Workflow</TableHead>
                  <TableHead>Metric</TableHead>
                  <TableHead>Baseline</TableHead>
                  <TableHead>Target</TableHead>
                  <TableHead>Impact</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Ticket Routing</TableCell>
                  <TableCell>Avg. Handling Time</TableCell>
                  <TableCell>15 min</TableCell>
                  <TableCell className="font-bold text-primary">3 min</TableCell>
                  <TableCell>
                    <div className="flex items-center text-green-600 gap-1 text-sm font-medium">
                      <TrendingDown className="h-4 w-4" /> 80% Faster
                    </div>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Contract Review</TableCell>
                  <TableCell>Cycle Time</TableCell>
                  <TableCell>48 hours</TableCell>
                  <TableCell className="font-bold text-primary">12 hours</TableCell>
                  <TableCell>
                    <div className="flex items-center text-green-600 gap-1 text-sm font-medium">
                      <TrendingDown className="h-4 w-4" /> 75% Faster
                    </div>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Social Media</TableCell>
                  <TableCell>Content Output</TableCell>
                  <TableCell>10 posts/wk</TableCell>
                  <TableCell className="font-bold text-primary">50 posts/wk</TableCell>
                  <TableCell>
                    <div className="flex items-center text-green-600 gap-1 text-sm font-medium">
                      <TrendingUp className="h-4 w-4" /> 5x Volume
                    </div>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-accent/20 border-accent">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Target className="h-5 w-5 text-primary" />
                Setting Targets
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                <strong>Don't aim for 100% automation.</strong>
              </p>
              <p className="text-sm text-muted-foreground">
                A "Human-in-the-loop" approach often yields 60-80% efficiency gains while maintaining quality and trust.
              </p>
              <div className="bg-background p-3 rounded border border-border/50 text-sm">
                <span className="font-semibold text-primary">Rule of Thumb:</span>
                <br />
                Aim for 50% reduction in manual effort for the first pilot.
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Why Baselines Matter</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Without a credible baseline from historical data (last 3-6 months), calculating ROI in Step 6 becomes guesswork.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t border-border">
        <Link href="/primitives">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Previous: Primitives
          </Button>
        </Link>
        <Link href="/impact">
          <Button className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Next: Quantify Impact <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
