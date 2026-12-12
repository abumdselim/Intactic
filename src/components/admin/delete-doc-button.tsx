"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import {
  deleteCaseStudyAction,
  deleteIndustryDocAction,
} from "@/app/admin/actions";

type DeleteKind = "industry" | "case-study";

const ACTIONS = {
  industry: deleteIndustryDocAction,
  "case-study": deleteCaseStudyAction,
} as const;

const LABELS: Record<DeleteKind, string> = {
  industry: "industry",
  "case-study": "case study",
};

/**
 * Delete for ADMIN-CREATED documents (audit P5/P6): industries and case
 * studies created in the panel have no code counterpart, so deleting
 * the row takes the page off the site. The confirm names exactly that
 * consequence; "Keep" backs out.
 */
export function DeleteDocButton({
  kind,
  slug,
  title,
}: {
  kind: DeleteKind;
  slug: string;
  title?: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button
        type="button"
        aria-label={`Delete ${LABELS[kind]} ${title ?? slug}`}
        onClick={() => setConfirming(true)}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-navy/15 text-ink/55 transition-colors hover:border-destructive/60 hover:text-destructive"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    );
  }
  return (
    <span className="flex items-center gap-1.5">
      <button
        type="button"
        disabled={pending}
        onClick={() =>
          start(async () => {
            await ACTIONS[kind](slug);
            setConfirming(false);
            router.refresh();
          })
        }
        className="rounded-xl bg-destructive px-3 py-2 text-[11.5px] font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending ? "Deleting…" : "Confirm delete"}
      </button>
      <button
        type="button"
        onClick={() => setConfirming(false)}
        className="rounded-xl border border-navy/15 px-3 py-2 text-[11.5px] font-semibold text-ink/60 transition-colors hover:text-navy"
      >
        Keep
      </button>
    </span>
  );
}
