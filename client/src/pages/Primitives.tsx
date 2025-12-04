import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Zap, ArrowLeft, Bot, FileText, Code, Search as SearchIcon, Workflow, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function Primitives() {
  const primitives = [
    {
      id: "content",
      name: "Content Creation",
      icon: FileText,
      desc: "Generate/rewrite documents, emails, bids, marketing assets, specs, SOPs.",
      example: "Drafting RFP responses based on previous winning bids."
    },
    {
      id: "rir",
      name: "Research & Info Retrieval",
      icon: SearchIcon,
      desc: "Find and synthesize facts from internal/external corpora; policy Q&A; RAG.",
      example: "Chat with your PDF manuals to find technical specs instantly."
    },
    {
      id: "coding",
      name: "Coding Assistance",
      icon: Code,
      desc: "Code gen/refactor/tests/migration; guardrails & secure patterns.",
      example: "Converting legacy COBOL to Java or generating unit tests."
    },
    {
      id: "chat",
      name: "Conversational Interfaces",
      icon: Bot,
      desc: "Copilots for employees/customers: guided flows + tools + memory.",
      example: "HR Chatbot that answers benefits questions and updates address."
    },
    {
      id: "automation",
      name: "Workflow Automation",
      icon: Workflow,
      desc: "Orchestration across apps/people; auto-triage, routing, approvals.",
      example: "Auto-categorizing support tickets and routing to the right team."
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-lg">
              <Zap className="h-8 w-8 text-primary" />
            </div>
            Step 4: Match to AI Primitives
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Assigning the right AI capability to the problem. We map workflows to specific "AI Primitives" or building blocks.
          </p>
        </div>
        <div className="hidden md:block text-right">
          <div className="text-sm font-medium text-muted-foreground">Next Step</div>
          <div className="font-bold text-primary">Define KPIs</div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-6">
          {primitives.map((p) => (
            <Card key={p.id} className="group hover:border-primary/50 transition-all duration-300">
              <CardContent className="p-6 flex items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:scale-110 transition-transform shrink-0">
                  <p.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-lg mb-1">{p.name}</h3>
                  <p className="text-muted-foreground text-sm mb-2">{p.desc}</p>
                  <div className="flex items-center gap-2 text-xs font-medium text-secondary bg-secondary/10 px-2 py-1 rounded w-fit">
                    <Sparkles className="h-3 w-3" />
                    Example: {p.example}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="bg-primary text-primary-foreground sticky top-24">
            <CardHeader>
              <CardTitle className="text-xl">The "Lego Block" Approach</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="opacity-90 text-lg leading-relaxed">
                Complex AI applications are rarely just one thing. They are built by chaining these primitives together.
              </p>
              
              <div className="bg-white/10 p-6 rounded-xl border border-white/20 space-y-4">
                <h4 className="font-bold flex items-center gap-2">
                  <Workflow className="h-5 w-5" />
                  Example: Contract Review App
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-secondary text-secondary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">1</div>
                    <div className="text-sm">
                      <strong>Research (RIR):</strong> Extract clauses from uploaded PDF.
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-secondary text-secondary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">2</div>
                    <div className="text-sm">
                      <strong>Content Creation:</strong> Rewrite risky clauses to match playbook.
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-secondary text-secondary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">3</div>
                    <div className="text-sm">
                      <strong>Chat Interface:</strong> Allow lawyer to ask "What are the liabilities?"
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t border-border">
        <Link href="/workflows">
          <Button variant="ghost" className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Previous: Workflows
          </Button>
        </Link>
        <Link href="/kpis">
          <Button className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90">
            Next: Define KPIs <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
