import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Card, IconTile } from "./Card";
import { DevPlaceholder } from "./Badge";
import { Icon } from "./Icon";
import type { Profile, TeamFunction } from "@/types";

interface ProfileCardProps {
  profile: Profile;
  className?: string;
}

/** Founder / leadership profile with photograph, name, designation and introduction. */
export function ProfileCard({ profile, className }: ProfileCardProps) {
  return (
    <Card className={cn("flex flex-col gap-5 p-5 sm:flex-row sm:p-6 lg:flex-col", className)}>
      <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-md border border-line bg-elevated sm:w-32">
        {profile.photo ? (
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="128px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-fg-muted" aria-hidden>
            <svg viewBox="0 0 24 24" className="size-12" fill="none" stroke="currentColor" strokeWidth={1.4}>
              <circle cx="12" cy="8.5" r="3.5" />
              <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" strokeLinecap="round" />
            </svg>
          </div>
        )}
      </div>
      <div className="min-w-0">
        <h3 className="text-[1.0625rem] font-semibold text-fg">{profile.name}</h3>
        <p className="mt-0.5 text-sm text-rose">{profile.designation}</p>
        <p className="mt-3 text-sm leading-relaxed text-fg-2">{profile.bio}</p>
        {profile.link ? (
          <Link
            href={profile.link.href}
            target="_blank"
            rel="noreferrer noopener"
            className="text-link mt-3 inline-flex items-center gap-1.5 text-sm font-medium"
          >
            {profile.link.label}
            <Icon name="arrow-right" size={14} />
          </Link>
        ) : null}
        {profile.placeholder ? <DevPlaceholder className="mt-3" label="Founder profile to be confirmed" /> : null}
      </div>
    </Card>
  );
}

interface TeamCardProps {
  team: TeamFunction;
  className?: string;
}

/** Functional team card used when individual profiles are not available. */
export function TeamCard({ team, className }: TeamCardProps) {
  return (
    <Card className={cn("h-full p-5 sm:p-6", className)}>
      <IconTile name={team.icon} size="lg" className="rounded-full" />
      <h3 className="mt-4 text-[1.0625rem] font-semibold text-fg">{team.name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-fg-2">{team.description}</p>
    </Card>
  );
}
