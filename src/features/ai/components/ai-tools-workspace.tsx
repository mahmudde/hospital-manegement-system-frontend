"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, Bot, FileText, History, Loader2, MessageSquareText, Send, ShieldCheck, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { getDoctorSuggestion, getTriage } from "../api";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const starterPrompts = [
  "What questions should I ask my doctor before an online consultation?",
  "Help me organize symptoms for a cardiology appointment.",
  "Explain common blood sugar report terms in simple language."
];

export function AiToolsWorkspace() {
  const [message, setMessage] = useState("");
  const [reportText, setReportText] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: "I can help organize symptoms, summarize reports, and prepare questions for your doctor. I do not replace professional medical advice." }
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [summary, setSummary] = useState("");

  const handleAsk = async () => {
    if (!message.trim()) {
      toast.error("Write a question for the AI assistant.");
      return;
    }

    const userMessage = message.trim();
    setMessages((current) => [...current, { role: "user", content: userMessage }]);
    setMessage("");
    setIsChatLoading(true);

    try {
      const response = await getDoctorSuggestion({ symptoms: userMessage });
      setMessages((current) => [...current, { role: "assistant", content: response.answer }]);
      setHistory((current) => [userMessage, ...current].slice(0, 5));
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to contact AI assistant.");
      setMessages((current) => [...current, { role: "assistant", content: "The AI service is unavailable. Please try again later or contact support for urgent issues." }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleSummarize = async () => {
    if (reportText.trim().length < 20) {
      toast.error("Paste enough report text to summarize.");
      return;
    }

    setIsSummaryLoading(true);
    try {
      const response = await getTriage({ symptoms: reportText });
      setSummary(response.answer);
      setHistory((current) => ["Report summary generated", ...current].slice(0, 5));
      toast.success("Report summary generated.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to summarize report.");
    } finally {
      setIsSummaryLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-primary via-primary/90 to-secondary p-8 text-primary-foreground shadow-clinical">
        <div className="max-w-3xl">
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-primary-foreground/75"><Sparkles className="h-4 w-4" /> AI care tools</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">Prepare better questions, organize symptoms, and summarize medical reports.</h2>
          <p className="mt-4 text-primary-foreground/80">AI tools support your care journey, but medical decisions must be confirmed by a licensed clinician.</p>
        </div>
      </section>

      <Card className="border-amber-300/50 bg-amber-50 text-amber-950 dark:bg-amber-950/25 dark:text-amber-100">
        <CardContent className="flex gap-3 p-4 text-sm"><AlertTriangle className="h-5 w-5 shrink-0" /> AI output may be incomplete or incorrect. Do not use it for emergency decisions, diagnosis, medication changes, or replacing doctor consultation.</CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <Card>
          <CardHeader><CardTitle className="flex items-center gap-2"><Bot className="h-5 w-5 text-primary" /> Medical assistant</CardTitle><CardDescription>Ask preparation questions before appointments or video consultations.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="max-h-[420px] space-y-3 overflow-y-auto rounded-2xl border bg-muted/35 p-4">
              {messages.map((item, index) => (
                <div key={`${item.role}-${index}`} className={`rounded-2xl p-3 text-sm ${item.role === "assistant" ? "bg-card text-card-foreground" : "ml-auto bg-primary text-primary-foreground"}`}>
                  {item.content}
                </div>
              ))}
              {isChatLoading ? <div className="flex items-center gap-2 rounded-2xl bg-card p-3 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> AI is preparing a response...</div> : null}
            </div>
            <div className="flex flex-wrap gap-2">
              {starterPrompts.map((prompt) => <Button key={prompt} type="button" variant="outline" size="sm" onClick={() => setMessage(prompt)}>{prompt}</Button>)}
            </div>
            <form className="flex flex-col gap-3 sm:flex-row" onSubmit={(event) => { event.preventDefault(); void handleAsk(); }}>
              <Textarea value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask how to prepare for your appointment or understand report terms." />
              <Button type="submit" disabled={isChatLoading}>{isChatLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Suggest Doctor</Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" /> Safe use checklist</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground"><p>Use AI to prepare, not diagnose.</p><p>Share AI summaries with your doctor for confirmation.</p><p>Call emergency services for severe symptoms.</p></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><History className="h-5 w-5 text-primary" /> Prompt history</CardTitle></CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">{history.length ? history.map((item) => <p key={item} className="rounded-xl border p-2">{item}</p>) : <p>No AI activity in this session yet.</p>}</CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Connected workflows</CardTitle></CardHeader>
            <CardContent className="grid gap-2"><Button variant="outline" asChild><Link href="/dashboard/reports"><FileText className="h-4 w-4" /> Open Reports</Link></Button><Button variant="outline" asChild><Link href="/dashboard/consultations"><MessageSquareText className="h-4 w-4" /> Prepare Consultation</Link></Button></CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><FileText className="h-5 w-5 text-primary" /> Symptom triage</CardTitle><CardDescription>Paste symptoms to generate a patient-friendly triage summary before your appointment.</CardDescription></CardHeader>
        <CardContent className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-3"><Textarea className="min-h-56" value={reportText} onChange={(event) => setReportText(event.target.value)} placeholder="Describe symptoms, duration, severity, age, and related context." /><Button onClick={() => void handleSummarize()} disabled={isSummaryLoading}>{isSummaryLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} Run Triage</Button></div>
          <div className="min-h-56 rounded-2xl border bg-muted/35 p-4 text-sm text-muted-foreground">{summary || "Your AI-generated triage output will appear here with urgency, suggested department, consultation type, and safety warnings."}</div>
        </CardContent>
      </Card>
    </div>
  );
}
