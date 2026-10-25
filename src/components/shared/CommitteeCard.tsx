import Image from "next/image";
import Link  from "next/link";
import type { CommitteeMember } from "@/data/committeeMembers";

function getInitials(name: string) {
  return name.split(" ").map((n) => n[0]).slice(0, 2).join("").toUpperCase();
}

interface CommitteeCardProps {
  member: CommitteeMember;
}

export function CommitteeCard({ member }: CommitteeCardProps) {
  return (
    <article className="group bg-white border border-ink-100 hover:border-gold-500/30 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(13,27,54,0.08)]">

      {/* Photo — square to match the 1:1 Instagram-style source images */}
      <Link
        href={`/committee/${member.slug}`}
        className="block relative overflow-hidden bg-navy-900 aspect-square"
        tabIndex={-1}
        aria-hidden="true"
      >
        {member.photo ? (
          <Image
            src={member.photo}
                    style={{
              objectPosition: member.photoPosition ?? "center",
              scale: member.photoScale,
            }}
            alt={`${member.name}, ${member.position}`}
            fill
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-navy-800 to-navy-950">
            <span className="font-serif text-5xl text-white/60 font-light select-none">
              {getInitials(member.name)}
            </span>
          </div>
        )}
        {/* Subtle overlay on hover */}
        <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/10 transition-colors duration-300" />
      </Link>

      {/* Content */}
      <div className="p-6 border-t border-ink-100">
        <p className="section-label text-gold-500 mb-2">{member.position}</p>

        <Link href={`/committee/${member.slug}`}>
          <h3 className="font-serif text-2xl text-navy-900 leading-tight hover:text-navy-700 transition-colors">
            {member.name}
          </h3>
        </Link>
        <p className="text-ink-400 text-xs font-sans mt-1">{member.year}</p>

        <div className="w-6 h-px bg-gold-500 mt-4 mb-4" aria-hidden="true" />

        <p className="text-ink-500 text-sm leading-relaxed font-light line-clamp-3">
          {member.bio}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <Link
            href={`/committee/${member.slug}`}
            className="inline-flex items-center gap-1.5 text-[0.65rem] font-sans font-semibold tracking-widest uppercase text-navy-900 hover:text-gold-600 transition-colors"
          >
            View Profile
            <svg className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M1 6h10M7 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>

          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              className="text-ink-300 hover:text-navy-900 transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
