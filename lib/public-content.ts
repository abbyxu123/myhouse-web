import type { PublicationState } from "@/content/types";

export function getPublicEntries<T extends PublicationState>(
  entries: readonly T[],
): T[] {
  return entries.filter(
    (entry) => entry.verified && entry.approvedForPublic,
  );
}
