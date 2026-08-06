"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Check, Copy, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PROFILE } from "@/data/profile";

const schema = z.object({
  name: z.string().min(1, "Name is required").max(80),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2000),
});

type FormValues = z.infer<typeof schema>;

const DIRECT_EMAIL = PROFILE.email;

export function ContactForm() {
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function handleCopyEmail() {
    navigator.clipboard.writeText(DIRECT_EMAIL);
    setCopied(true);
    toast.success("Email copied to clipboard!", { description: DIRECT_EMAIL });
    setTimeout(() => setCopied(false), 2000);
  }

  function onSubmit(values: FormValues) {
    setSending(true);
    // ponytail: no backend yet — compose mailto and open in new tab. Swap for API/email later.
    const subject = encodeURIComponent(`[Portfolio] Message from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} <${values.email}>`);
    const mailto = `mailto:${DIRECT_EMAIL}?subject=${subject}&body=${body}`;
    window.open(mailto, "_blank");
    toast.success("Opening your email client…", {
      description: `Or copy directly: ${DIRECT_EMAIL}`,
      duration: 6000,
    });
    reset();
    setSending(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-[#0a0a0a] p-3 text-sm">
        <span className="text-muted-foreground">Direct email: <strong className="text-foreground font-mono">{DIRECT_EMAIL}</strong></span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleCopyEmail}
          className="gap-1.5"
        >
          {copied ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
          {copied ? "Copied" : "Copy Email"}
        </Button>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 rounded-lg border border-border bg-[#161b22] p-6 text-foreground"
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="Your name"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
              {...register("name")}
            />
            {errors.name && (
              <p id="name-error" className="text-xs text-destructive">
                {errors.name.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <p id="email-error" className="text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            rows={5}
            placeholder="Tell me about your use case, project scope, or requirements..."
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message && (
            <p id="message-error" className="text-xs text-destructive">
              {errors.message.message}
            </p>
          )}
        </div>
        <Button type="submit" disabled={sending}>
          <Send className="size-4" /> Send Message
        </Button>
      </form>
    </div>
  );
}
