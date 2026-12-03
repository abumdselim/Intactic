"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Archive, Check, MailOpen, Trash2, Undo2 } from "lucide-react";
import {
  deleteLeadAction,
  setLeadStatusAction,
} from "@/app/admin/actions";

/**
 * Lead row actions — status transitions and delete, each a server action
 * followed by a router refresh so the list reflects the DB immediately.
 */

const ACTIONS = [
  { status: "read", label: "Mark read", Icon: MailOpen },
  { status: "replied", label: "Mark replied", Icon: Check },
  { status: "archived", label: "Archive", Icon: Archive },
] as const;

export function LeadActions({
  id,
  status,
}: {
  id: string;
  status: string;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [confirming, setConfirming] = useState(false);

  const move = (next: string) =>
    start(async () => {
      await setLeadStatusAction(id, next);
      router.refresh();
    });

  const remove = () =>
    start(async () => {
      await deleteLeadAction(id);
      router.refresh();
    });

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 ${pending ? "opacity-50" : ""}`}
    >
      {ACTIONS.filter((a) => a.status !== status).map(({ status: s, label, Icon }) => (
        <button
          key={s}
          type="button"
          disabled={pending}
          onClick={() => move(s)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-navy/15 px-2.5 py-1.5 text-[11.5px] font-semibold text-ink/65 transition-colors hover:border-navy/35 hover:text-navy disabled:cursor-not-allowed"
        >
          <Icon className="h-3 w-3" />
          {label}
        </button>
      ))}
      {status !== "new" && (
        <button
          type="button"
          disabled={pending}
          onClick={() => move("new")}
          title="Back to new"
          className="inline-flex items-center gap-1.5 rounded-lg border border-navy/15 px-2.5 py-1.5 text-[11.5px] font-semibold text-ink/65 transition-colors hover:border-navy/35 hover:text-navy disabled:cursor-not-allowed"
        >
          <Undo2 className="h-3 w-3" />
          Reopen
        </button>
      )}
      {confirming ? (
        <span className="inline-flex items-center gap-1.5">
          <button
            type="button"
            disabled={pending}
            onClick={remove}
            className="rounded-lg bg-red-600 px-2.5 py-1.5 text-[11.5px] font-bold text-white"
          >
            Delete for good
          </button>
          <button
            type="button"
            onClick={() => setConfirming(false)}
            className="rounded-lg px-2 py-1.5 text-[11.5px] font-semibold text-ink/55"
          >
            Cancel
          </button>
        </span>
      ) : (
        <button
          type="button"
          disabled={pending}
          onClick={() => setConfirming(true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-navy/15 px-2.5 py-1.5 text-[11.5px] font-semibold text-ink/65 transition-colors hover:border-red-300 hover:text-red-600 disabled:cursor-not-allowed"
        >
          <Trash2 className="h-3 w-3" />
          Delete
        </button>
      )}
    </div>
  );
}
