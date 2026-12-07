"use client";
import * as React from "react";
import { Aurora } from "@/components/ui/aurora";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { GridPattern } from "@/components/ui/grid-pattern";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

export default function SignIn() {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [tried, setTried] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const badEmail = tried && !/^\S+@\S+\.\S+$/.test(email);
  const badPassword = tried && password.length < 8;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTried(true);
    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 8) return;
    setBusy(true);
    // Replace this timeout with your real sign-in request.
    setTimeout(() => {
      setBusy(false);
      toast.success("Signed in", {
        description: "This is a template, nothing was sent.",
      });
    }, 1200);
  }

  return (
    <div className="grid min-h-screen bg-dd-bg text-dd-text lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden p-12 lg:grid lg:content-between">
        <Aurora intensity={0.35} />
        <GridPattern />
        <strong className="relative text-lg">Product</strong>
        <blockquote className="relative m-0 grid gap-3">
          <p className="m-0 text-2xl font-bold leading-snug">
            “We moved our whole team over in an afternoon. It just feels calm.”
          </p>
          <footer className="text-sm text-dd-muted">
            Amaya Perera, Head of Operations
          </footer>
        </blockquote>
      </aside>
      <main className="grid place-items-center px-5 py-12">
        <form
          noValidate
          onSubmit={submit}
          className="grid w-full max-w-sm gap-5 rounded-3xl p-7 shadow-dd-raised sm:p-9"
        >
          <div>
            <h1 className="m-0 text-2xl font-extrabold">Welcome back</h1>
            <p className="mb-0 mt-1 text-sm text-dd-muted">
              Sign in to continue.
            </p>
          </div>
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={badEmail ? "Enter a valid email address." : undefined}
          />
          <Input
            label="Password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={badPassword ? "Use at least 8 characters." : undefined}
          />
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <Checkbox label="Remember me" />
            <a href="#" className="font-semibold text-dd-accent-ink">
              Forgot password?
            </a>
          </div>
          <Button type="submit" variant="solid" loading={busy}>
            Sign in
          </Button>
          <Button type="button">Continue with a passkey</Button>
          <p className="m-0 text-center text-sm text-dd-muted">
            No account?{" "}
            <a href="#" className="font-semibold text-dd-accent-ink">
              Create one
            </a>
          </p>
        </form>
      </main>
    </div>
  );
}
