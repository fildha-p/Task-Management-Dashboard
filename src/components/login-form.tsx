"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";

import { getStoredAuthState, persistAuthState } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("demo@antigravity.app");
  const [password, setPassword] = useState("password123");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (getStoredAuthState()) {
      router.replace("/dashboard");
    }
  }, [router]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);

    persistAuthState(true);
    window.setTimeout(() => {
      router.replace("/dashboard");
    }, 300);
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-5">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 text-sm text-muted-foreground">
          <CheckCircle2 className="size-4 text-emerald-500" />
          Mock authentication
        </div>
        <div className="space-y-4">
          <h1 className="max-w-xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            Simple task management for everyday work.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            Log in to access the dashboard. Session state is stored locally with
            <code> localStorage</code>, so no real backend is needed.
          </p>
        </div>
        <div className="rounded-[1.5rem] border border-border bg-card/70 p-5">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Built For Clarity
          </p>
          <p className="mt-3 max-w-lg text-sm leading-7 text-foreground">
            Create tasks, edit details in a modal, filter by status, sort by due date, and keep
            everything in a clean responsive layout.
          </p>
        </div>
      </div>

      <Card className="bg-card/92">
        <CardHeader className="space-y-2">
          <CardTitle>Log in</CardTitle>
          <CardDescription>
            Use any credentials. The session state is stored locally in your browser.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter any password"
                required
              />
            </div>
            <Button className="w-full" size="lg" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Redirecting..." : "Continue to dashboard"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
