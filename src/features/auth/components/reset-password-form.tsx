"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { resetPassword } from "../api";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const token = searchParams.get("token") ?? "";

  const handleSubmit = async () => {
    if (!token) {
      toast.error("Reset token is missing from the link.");
      return;
    }
    if (password.length < 8 || password !== confirmPassword) {
      toast.error("Use matching passwords of at least 8 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      await resetPassword({ token, password });
      toast.success("Password updated. You can now sign in.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to update password.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader><CardTitle>Set a new password</CardTitle></CardHeader>
      <CardContent>
        <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); void handleSubmit(); }}>
          <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="New password" aria-label="New password" />
          <Input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} placeholder="Confirm new password" aria-label="Confirm new password" />
          <Button type="submit" disabled={isSubmitting}>{isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Update Password</Button>
          <Link href="/login" className="text-center text-sm text-primary hover:underline">Back to login</Link>
        </form>
      </CardContent>
    </Card>
  );
}
