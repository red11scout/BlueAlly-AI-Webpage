import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ArrowRight, Trophy, ArrowLeft, Download, Share2, CheckCircle2 } from "lucide-react";
import { Link } from "wouter";

export default function Prioritize() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            Step 7: Score & Rank
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Prioritize based on value, time-to-value, effort, probability of success, and strategic alignment.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Prioritization Matrix Example</CardTitle>
            <CardDescription>
              We score each use case to determine the roadmap. Focus on the top 3 initiatives.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[200px]">Use Case</TableHead>
                  <TableHead className="text-center">Value (0-10)</TableHead>
                  <TableHead className="text-center">Effort (1-5)</TableHead>
                  <TableHead className="text-center">Success Prob.</TableHead>
                  <TableHead className="text-right">Priority Score</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow className="bg-secondary/5">
                  <TableCell className="font-medium">Ticket Triage Automation</TableCell>
                  <TableCell className="text-center">8</TableCell>
                  <TableCell className="text-center">2</TableCell>
                  <TableCell className="text-center">90%</TableCell>
                  <TableCell className="text-right font-bold text-green-600">92</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Contract Review AI</TableCell>
                  <TableCell className="text-center">9</TableCell>
                  <TableCell className="text-center">4</TableCell>
                  <TableCell className="text-center">70%</TableCell>
                  <TableCell className="text-right font-bold text-yellow-600">75</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Social Media Gen</TableCell>
                  <TableCell className="text-center">5</TableCell>
                  <TableCell className="text-center">1</TableCell>
                  <TableCell className="text-center">95%</TableCell>
                  <TableCell className="text-right font-bold text-blue-600">88</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Scoring Criteria</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Value</span>
                  <span className="text-muted-foreground">Revenue, Cost, Risk</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-3/4" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Effort</span>
                  <span className="text-muted-foreground">Integration Complexity</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-1/2" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">Probability</span>
                  <span className="text-muted-foreground">Data Quality & Buy-in</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-accent w-4/5" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle className="text-lg">Workshop Deliverables</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary" />
                  Prioritized Use Case Roadmap
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary" />
                  ROI & Financial Impact Analysis
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-secondary" />
                  Implementation Timeline
                </li>
              </ul>
              <div className="flex gap-4 pt-4">
                <Button variant="secondary" className="w-full gap-2">
                  <Download className="h-4 w-4" /> Sample Report
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t border-border">
        <Link href="/impact">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Previous: Impact
          </Button>
        </Link>
        <Link href="/">
          <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
            Back to Home <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
