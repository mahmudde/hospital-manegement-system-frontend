"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { normalizeSession, useAuthStore } from "../store";
import { registerWithEmail, signInWithGoogle } from "../api";

export function RegisterForm() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!name || !email || password.length < 8) {
      toast.error("Enter your name, valid email, and a password of at least 8 characters.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = await registerWithEmail({ name, email, password });
      const session = normalizeSession(payload, email);
      setSession(session);
      toast.success("Account created successfully.");
      router.push("/dashboard");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to create account.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    try {
      const response = await signInWithGoogle(`${window.location.origin}/dashboard`);
      const redirectUrl = response.data?.url ?? response.url;

      if (!redirectUrl) {
        throw new Error("Google sign-in URL was not returned by the auth service.");
      }

      window.location.href = redirectUrl;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to start Google sign-in.");
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Create patient account</CardTitle>
        <CardDescription>Register to book doctors, manage consultations, upload reports, and use AI-assisted healthcare tools.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={(event) => { event.preventDefault(); void handleSubmit(); }}>
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium">Full name</label>
            <Input id="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Your full name" />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">Password</label>
            <Input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Create a strong password" />
          </div>
          <Button className="w-full" type="submit" disabled={isSubmitting}>{isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Create Account</Button>
          <Button className="w-full" variant="outline" type="button" disabled={isSubmitting} onClick={() => void handleGoogleSignIn()}>
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Continue with Google
          </Button>
        </form>
        <p className="mt-5 text-center text-sm text-muted-foreground">
          Already registered? <Link href="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </CardContent>
    </Card>
  );
}
