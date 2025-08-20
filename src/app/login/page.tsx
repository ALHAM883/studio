"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import Link from 'next/link';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <div className="absolute top-8">
        <Link href="/" aria-label="Home">
          <Logo />
        </Link>
      </div>
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Welcome to ZEN G WORLD</CardTitle>
          <CardDescription>Enter your email to sign in to your account</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="m@example.com" required />
          </div>
        </CardContent>
        <CardFooter className="flex flex-col">
          <Button className="w-full bg-accent hover:bg-accent/90">Send Magic Link</Button>
          <p className="mt-4 px-8 text-xs text-center text-muted-foreground">
            By signing in, you agree to our{' '}
            <Link href="#" className="underline hover:text-primary">
              Terms of Service
            </Link> and{' '}
            <Link href="#" className="underline hover:text-primary">
              Privacy Policy
            </Link>.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
