"use client";
import * as Clerk from "@clerk/elements/common";
import * as SignIn from "@clerk/elements/sign-in";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Icons } from "@/components/ui/icons";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";

export default function SignInPage() {
  const router = useRouter();
  const { isSignedIn } = useAuth();

  useEffect(() => {
    if (isSignedIn) {
      router.push("/goals");
    }
  }, [isSignedIn, router]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <SignIn.Root>
        <Clerk.Loading>
          {(isGlobalLoading) => (
            <SignIn.Step name="start">
              <div className="w-full max-w-sm space-y-8">
                <div className="text-center space-y-2">
                  <h1 className="text-3xl font-bold tracking-tight">
                    Welcome back
                  </h1>
                  <p className="text-muted-foreground">
                    Sign in to your account
                  </p>
                </div>

                <div className="space-y-4">
                  <Clerk.Field name="identifier" className="space-y-2">
                    <Clerk.Label asChild>
                      <Label>Email</Label>
                    </Clerk.Label>
                    <Clerk.Input
                      type="email"
                      required
                      asChild
                      autoComplete="email"
                    >
                      <Input
                        placeholder="you@example.com"
                        className="h-11"
                      />
                    </Clerk.Input>
                    <Clerk.FieldError className="text-sm text-destructive" />
                  </Clerk.Field>

                  <Clerk.Field name="password" className="space-y-2">
                    <Clerk.Label asChild>
                      <Label>Password</Label>
                    </Clerk.Label>
                    <Clerk.Input type="password" required asChild>
                      <Input
                        placeholder="••••••••"
                        className="h-11"
                      />
                    </Clerk.Input>
                    <Clerk.FieldError className="text-sm text-destructive" />
                  </Clerk.Field>

                  <SignIn.Action submit asChild>
                    <Button
                      className="w-full h-11 text-base font-medium"
                      disabled={isGlobalLoading}
                    >
                      <Clerk.Loading>
                        {(isLoading) =>
                          isLoading ? (
                            <Icons.spinner className="size-5 animate-spin" />
                          ) : (
                            "Sign in"
                          )
                        }
                      </Clerk.Loading>
                    </Button>
                  </SignIn.Action>
                </div>

                <p className="text-center text-sm text-muted-foreground">
                  Don&apos;t have an account?{" "}
                  <Clerk.Link
                    navigate="sign-up"
                    className="font-medium text-primary hover:underline"
                  >
                    Sign up
                  </Clerk.Link>
                </p>
              </div>
            </SignIn.Step>
          )}
        </Clerk.Loading>
      </SignIn.Root>
    </div>
  );
}
