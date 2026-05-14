"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { getDemoCredentials, signInWithEmail, signInWithGoogle } from "../api";
import { getDashboardHome, normalizeSession, useAuthStore } from "../store";
import type { DemoCredentials } from "../types";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters.")
});

type LoginInput = z.infer<typeof loginSchema>;

type DemoRole = keyof DemoCredentials;

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoCredentials, setDemoCredentials] = useState<DemoCredentials | null>(null);
  const [demoError, setDemoError] = useState(false);
  const setSession = useAuthStore((state) => state.setSession);

  const form = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" }
  });

  useEffect(() => {
    getDemoCredentials()
      .then((credentials) => {
        setDemoCredentials(credentials);
        setDemoError(false);
      })
      .catch(() => setDemoError(true));
  }, []);

  const fillDemo = (role: DemoRole) => {
    if (!demoCredentials) return;
    form.setValue("email", demoCredentials[role].email, { shouldValidate: true });
    form.setValue("password", demoCredentials[role].password, { shouldValidate: true });
    toast.success(`Demo ${role} credentials filled. Review and click Sign In.`);
  };

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true);
    try {
      const nextPath = new URLSearchParams(window.location.search).get("next");
      const callbackURL = `${window.location.origin}${nextPath ?? "/dashboard"}`;
      const response = await signInWithGoogle(callbackURL);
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

  const onSubmit = async (values: LoginInput) => {
    setIsSubmitting(true);
    try {
      const payload = await signInWithEmail(values);
      const session = normalizeSession(payload, values.email);
      setSession(session);
      const nextPath = new URLSearchParams(window.location.search).get("next");
      toast.success("Signed in successfully.");
      window.location.href = nextPath ?? getDashboardHome(session.user.role);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to sign in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Sign in to your account</CardTitle>
        <CardDescription>Access appointments, payments, reports, prescriptions, AI tools, and dashboards.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <Input id="email" type="email" placeholder="you@example.com" {...form.register("email")} />
            {form.formState.errors.email ? <p className="text-sm text-destructive">{form.formState.errors.email.message}</p> : null}
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">Password</label>
            <div className="relative">
              <Input id="password" type={showPassword ? "text" : "password"} placeholder="Your password" className="pr-12" {...form.register("password")} />
              <button type="button" aria-label="Toggle password visibility" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {form.formState.errors.password ? <p className="text-sm text-destructive">{form.formState.errors.password.message}</p> : null}
          </div>
          <Button className="w-full" type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Sign In
          </Button>
        </form>

        <div className="my-5 grid gap-3">
          <Button variant="outline" className="w-full" type="button" disabled={isSubmitting} onClick={() => void handleGoogleSignIn()}>
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Continue with Google
          </Button>
          <div className="rounded-2xl border bg-muted/30 p-4">
            <div className="mb-3">
              <h3 className="font-semibold">Use Demo Credentials</h3>
              <p className="text-xs text-muted-foreground">These credentials are for evaluator/recruiter testing.</p>
            </div>
            {demoError ? <p className="mb-3 text-sm text-destructive">Unable to load demo credentials right now.</p> : null}
            <div className="grid gap-2 sm:grid-cols-3">
              <Button variant="outline" size="sm" type="button" disabled={!demoCredentials} onClick={() => fillDemo("admin")}>Demo Admin</Button>
              <Button variant="outline" size="sm" type="button" disabled={!demoCredentials} onClick={() => fillDemo("doctor")}>Demo Doctor</Button>
              <Button variant="outline" size="sm" type="button" disabled={!demoCredentials} onClick={() => fillDemo("patient")}>Demo Patient</Button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <Link href="/forgot-password" className="text-primary hover:underline">Forgot password?</Link>
          <Link href="/register" className="text-primary hover:underline">Create account</Link>
        </div>
      </CardContent>
    </Card>
  );
}
