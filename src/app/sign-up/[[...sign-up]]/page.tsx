"use client";
import * as Clerk from "@clerk/elements/common";
import * as SignUp from "@clerk/elements/sign-up";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Icons } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <SignUp.Root>
        <Clerk.Loading>
          {(isGlobalLoading) => (
            <>
              <SignUp.Step name="start">
                <div className="w-full max-w-sm space-y-8">
                  <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">
                      Create an account
                    </h1>
                    <p className="text-muted-foreground">
                      Start tracking your goals today
                    </p>
                  </div>

                  <div className="space-y-4">
                    <Clerk.Field name="emailAddress" className="space-y-2">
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

                    <SignUp.Captcha className="empty:hidden" />

                    <SignUp.Action submit asChild>
                      <Button
                        className="w-full h-11 text-base font-medium"
                        disabled={isGlobalLoading}
                      >
                        <Clerk.Loading>
                          {(isLoading) =>
                            isLoading ? (
                              <Icons.spinner className="size-5 animate-spin" />
                            ) : (
                              "Create account"
                            )
                          }
                        </Clerk.Loading>
                      </Button>
                    </SignUp.Action>
                  </div>

                  <p className="text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Clerk.Link
                      navigate="sign-in"
                      className="font-medium text-primary hover:underline"
                    >
                      Sign in
                    </Clerk.Link>
                  </p>
                </div>
              </SignUp.Step>

              <SignUp.Step name="verifications">
                <SignUp.Strategy name="email_code">
                  <div className="w-full max-w-sm space-y-8">
                    <div className="text-center space-y-2">
                      <h1 className="text-3xl font-bold tracking-tight">
                        Check your email
                      </h1>
                      <p className="text-muted-foreground">
                        We sent a verification code to your email
                      </p>
                    </div>

                    <div className="space-y-4">
                      <Clerk.Field name="code" className="space-y-4">
                        <Clerk.Label className="sr-only">
                          Verification code
                        </Clerk.Label>
                        <div className="flex justify-center">
                          <Clerk.Input
                            type="otp"
                            autoSubmit
                            className="flex justify-center has-[:disabled]:opacity-50"
                            render={({ value, status }) => (
                              <div
                                data-status={status}
                                className={cn(
                                  "relative flex size-12 items-center justify-center border-y border-r border-input text-lg font-medium transition-all first:rounded-l-lg first:border-l last:rounded-r-lg",
                                  {
                                    "z-10 ring-2 ring-ring ring-offset-background":
                                      status === "cursor" || status === "selected",
                                  }
                                )}
                              >
                                {value}
                                {status === "cursor" && (
                                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                                    <div className="animate-caret-blink h-5 w-px bg-foreground duration-1000" />
                                  </div>
                                )}
                              </div>
                            )}
                          />
                        </div>
                        <Clerk.FieldError className="text-center text-sm text-destructive" />
                      </Clerk.Field>

                      <SignUp.Action submit asChild>
                        <Button
                          className="w-full h-11 text-base font-medium"
                          disabled={isGlobalLoading}
                        >
                          <Clerk.Loading>
                            {(isLoading) =>
                              isLoading ? (
                                <Icons.spinner className="size-5 animate-spin" />
                              ) : (
                                "Verify"
                              )
                            }
                          </Clerk.Loading>
                        </Button>
                      </SignUp.Action>

                      <SignUp.Action
                        asChild
                        resend
                        fallback={({ resendableAfter }) => (
                          <p className="text-center text-sm text-muted-foreground">
                            Resend code in{" "}
                            <span className="tabular-nums font-medium">
                              {resendableAfter}s
                            </span>
                          </p>
                        )}
                      >
                        <Button
                          type="button"
                          variant="ghost"
                          className="w-full text-muted-foreground"
                        >
                          Didn&apos;t receive a code? Resend
                        </Button>
                      </SignUp.Action>
                    </div>
                  </div>
                </SignUp.Strategy>
              </SignUp.Step>
            </>
          )}
        </Clerk.Loading>
      </SignUp.Root>
    </div>
  );
}
