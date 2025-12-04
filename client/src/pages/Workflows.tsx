import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight, Zap, ArrowLeft, GitMerge, ArrowDown } from "lucide-react";
import { Link } from "wouter";

export default function Workflows() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Zap className="h-8 w-8 text-primary" />
            </div>
            Step 3: Map Pain Points to Workflows
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Connecting the "what hurts" (Friction) to the "how we work" (Workflow). This step defines the scope of automation.
          </p>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-sm font-medium text-muted-foreground">Next Step</div>
          <div className="font-bold text-primary">Match AI Primitives</div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>The Mapping Process</CardTitle>
            <CardDescription>
              We take the identified friction points and map them to specific, documentable workflows. 
              This transforms abstract complaints into solvable engineering problems.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative space-y-8 pl-8 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
              <div className="relative">
                <div className="absolute -left-[2.4rem] bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">1</div>
                <h3 className="font-semibold text-lg mb-2">Identify the Friction</h3>
                <div className="bg-red-500/10 text-red-600 p-3 rounded-lg border border-red-200 inline-block font-medium">
                  "It takes too long to get contracts approved."
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -left-[2.4rem] bg-muted text-muted-foreground w-8 h-8 rounded-full flex items-center justify-center border border-border">
                  <ArrowDown className="h-4 w-4" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Analyze the Process</h3>
                <p className="text-muted-foreground mb-2">
                  Break down the steps: Request &rarr; Draft &rarr; Legal Review &rarr; Redline &rarr; Approval &rarr; Sign.
                </p>
                <div className="bg-orange-500/10 text-orange-600 p-3 rounded-lg border border-orange-200 inline-block font-medium">
                  Bottleneck identified: "Legal Review" step (Manual comparison of clauses).
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[2.4rem] bg-secondary text-secondary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">2</div>
                <h3 className="font-semibold text-lg mb-2">Define the Target Workflow</h3>
                <div className="bg-green-500/10 text-green-600 p-3 rounded-lg border border-green-200 inline-block font-medium">
                  "Automated Contract Risk Scoring & Clause Comparison"
                </div>
                <p className="text-muted-foreground mt-2 text-sm">
                  This is the specific workflow we will target for AI augmentation.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="text-lg">Why Map Workflows?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="opacity-90">
                AI cannot "fix culture" or "improve communication" directly. It can only execute tasks within a workflow.
              </p>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="font-medium text-sm">
                  "If you automate a bad process, you just get bad results faster."
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Mapping Examples</CardTitle>
            </CardHeader>
            <CardContent className="space-y-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Friction</TableHead>
                    <TableHead>Workflow</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="text-xs font-medium">Data Silos</TableCell>
                    <TableCell className="text-xs text-muted-foreground">Unified Customer Profile Aggregation</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="text-xs font-medium">Rework</TableCell>
                    <TableCell className="text-xs text-muted-foreground">Code Quality & Security Scanning</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="text-xs font-medium">Delays</TableCell>
                    <TableCell className="text-xs text-muted-foreground">Invoice Matching & Approval Routing</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t border-border">
        <Link href="/friction">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Previous: Friction
          </Button>
        </Link>
        <Link href="/primitives">
          <Button className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Next: Match AI Primitives <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
