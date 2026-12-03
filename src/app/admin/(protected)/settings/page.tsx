import { SettingsForm } from "@/components/admin/settings-form";
import { getSettings } from "@/lib/content";

export const dynamic = "force-dynamic";

/**
 * Site settings — the public contact surface (footer + contact page).
 * Effective values = defaults ∪ SiteSetting rows; a save writes the rows
 * and the change is live on the next request.
 */
export default async function AdminSettingsPage() {
  const settings = await getSettings();

  return (
    <div>
      <header className="mb-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">
          Configuration
        </p>
        <h1 className="font-heading mt-1 text-2xl font-bold tracking-tight text-navy sm:text-3xl">
          Site settings
        </h1>
        <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-ink/60">
          The public contact surface — every value here renders live in the
          site footer and the contact page&apos;s direct lines.
        </p>
      </header>
      <SettingsForm initial={settings as unknown as Record<string, string>} />
      <p className="mt-4 max-w-xl text-[12px] leading-relaxed text-ink/45">
        Leave a field as-is to keep the current value. These are runtime
        settings — stored in the database, applied instantly, never touched
        by git.
      </p>
    </div>
  );
}
