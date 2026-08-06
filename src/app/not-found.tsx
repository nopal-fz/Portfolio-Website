import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <FileQuestion className="size-16 text-muted-foreground/50" />
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">404 — Page not found</h1>
        <p className="text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>
      <Button asChild>
        <Link href="/">
          <ArrowLeft className="size-4" /> Back to Home
        </Link>
      </Button>
    </div>
  );
}
