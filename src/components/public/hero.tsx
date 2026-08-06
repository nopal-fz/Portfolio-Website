import Link from "next/link";
import { ArrowDown, Download, FolderGit, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PROFILE } from "@/data/profile";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function KaggleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.83 22.16c-.09.15-.32.25-.68.25h-2.71c-.31 0-.57-.08-.78-.32l-5.49-6.03-1.06 1.01v4.75c0 .72-.27 1.18-1.08 1.18H4.68c-.78 0-1.08-.47-1.08-1.16V1.75C3.6.98 3.9.5 4.68.5h2.33c.77 0 1.07.48 1.07 1.25v9.77l6.26-6.2c.23-.23.49-.32.8-.32h2.71c.36 0 .59.1.68.25.1.15.07.35-.12.56l-6.63 6.19 6.84 7.35c.18.2.2.4.11.56z" />
    </svg>
  );
}

import Image from "next/image";

function ProfileImage() {
  return (
    <div className="relative mx-auto size-48 shrink-0 overflow-hidden rounded-full border border-border bg-[#161b22] lg:size-64">
      <Image
        src="/profile.jpg"
        alt={PROFILE.name}
        fill
        sizes="(min-width: 1024px) 256px, 192px"
        className="object-cover"
        priority
      />
    </div>
  );
}

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-5xl px-6 pt-16 pb-16 md:pt-24">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
        <div className="space-y-6">
          <Badge
            variant="outline"
            className="rounded-full border-primary/20 bg-[#1a4d99] px-3 py-1.5 text-[#b3d9ff]"
          >
            <span className="relative mr-2 flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Available for Open Source & Project Collaboration
          </Badge>
          <h1 className="text-4xl font-bold tracking-[-0.04em] md:text-6xl">
            {PROFILE.displayName}
          </h1>
          <p className="text-xl text-muted-foreground md:text-2xl">
            Data Scientist & AI Engineer
          </p>
          <p className="max-w-xl text-[15px] leading-6 text-muted-foreground md:text-base">
            Self-taught AI Engineer from Indonesia, focused on building
            practical AI applications with modern LLM technologies. 
            Passionate about Retrieval-Augmented Generation (RAG), MLOps, 
            and open-source development while continuously learning through hands-on projects.

          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild>
              <a href="#projects">
                View Projects <ArrowDown className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact">
                <Mail className="size-4" /> Contact Me
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={PROFILE.links.resume}>
                <Download className="size-4" /> Resume
              </a>
            </Button>
          </div>
          <div className="flex items-center gap-2 pt-1 text-muted-foreground">
            <span className="text-sm">Find me on:</span>
            <Button asChild variant="ghost" size="icon" aria-label="GitHub">
              <Link
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FolderGit className="size-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="LinkedIn">
              <Link
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon className="size-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Kaggle">
              <Link
                href={PROFILE.links.kaggle}
                target="_blank"
                rel="noopener noreferrer"
              >
                <KaggleIcon className="size-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Email">
              <Link href={`mailto:${PROFILE.email}`}>
                <Mail className="size-5" />
              </Link>
            </Button>
          </div>
        </div>
        <div className="flex flex-col items-center gap-4">
          <ProfileImage />
          <div className="flex items-center gap-1.5 font-mono text-[13px] text-muted-foreground">
            <MapPin className="size-3.5 shrink-0 text-primary" />
            <span>{PROFILE.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
