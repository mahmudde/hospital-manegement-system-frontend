"use client";

import Link from "next/link";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { requestPasswordReset } from "../api";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!email) {
      toast.error("Enter your account email.");
      return;
    }

    setIsSubmitting(true);
    try {
      await requestPasswordReset({ email });
      toast.success("If the account exists, recovery instructions were sent.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send recovery email.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="mx-auto max-w-md">
      <CardHeader><CardTitle>Request reset link</CardTitle></CardHeader>
      <CardContent>
        <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); void handleSubmit(); }}>
          <Input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" aria-label="Email address" />
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Send Recovery Email</Button>
          <Link href="/login" className="text-center text-sm text-primary hover:underline">Back to login</Link>
        </form>
      </CardContent>
    </Card>
  );
}
