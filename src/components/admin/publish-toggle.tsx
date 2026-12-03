"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Switch } from "@/components/ui/switch";
import { toggleDocPublishedAction } from "@/app/admin/actions";

/**
 * Publish switch — flips ContentDoc.published; the public page appears or
 * disappears on the visitor's next request (unpublished industries fall
 * back to the code data only if no doc exists; a published=false doc
 * hides the page).
 */
export function PublishToggle({
  docKey,
  published,
}: {
  docKey: string;
  published: boolean;
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [on, setOn] = useState(published);

  return (
    <Switch
      checked={on}
      disabled={pending}
      aria-label={`Publish ${docKey}`}
      onCheckedChange={(v) => {
        setOn(v);
        start(async () => {
          await toggleDocPublishedAction(docKey, v);
          router.refresh();
        });
      }}
    />
  );
}
