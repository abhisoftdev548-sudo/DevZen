import Image from "next/image";
import { initialsOf, type Member } from "@/data/members";

type Props = {
  member: Pick<Member, "name" | "photo">;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Member photo. Falls back to an initials tile when no photo is provided, so
 * placeholder members still look intentional. The parent controls the size.
 */
export default function Avatar({ member, sizes, priority, className = "" }: Props) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-panel2 ${className}`} style={{ containerType: "inline-size" }}>
      {member.photo ? (
        <Image
          src={member.photo}
          alt={`Photo of ${member.name}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center" role="img" aria-label={`${member.name} (photo placeholder)`}>
          <span className="font-black tracking-[-0.05em] text-violet-soft" style={{ fontSize: "clamp(18px, 34cqw, 160px)" }}>
            {initialsOf(member.name)}
          </span>
        </div>
      )}
    </div>
  );
}
