import { ArrowCounterClockwiseIcon, CheckIcon } from "@phosphor-icons/react";
import { type FormEvent, type ReactNode, useId, useState } from "react";
import { LIMITS, type Settings } from "../../settings/settings.ts";
import { Hint } from "@/components/hint";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useApp, useSave } from "@/lib/dashboard";

type SettingsFormProps = {
  defaults: Settings;
  saved: Partial<Settings>;
  isRepository: boolean;
  isLocked: boolean;
  onSave: (changes: Partial<Settings>) => Promise<unknown>;
};

export function SettingsForm({
  defaults,
  saved,
  isRepository,
  isLocked,
  onSave,
}: SettingsFormProps) {
  const app = useApp();
  const [draft, setDraft] = useState<Partial<Settings> | null>(null);
  const changes = draft ?? saved;
  const { mutate, isPending, isSuccess, error, reset } = useSave(onSave);
  const values = { ...defaults, ...changes };
  const isChanged = JSON.stringify(sort(changes)) !== JSON.stringify(sort(saved));

  const change = (change: Partial<Settings>) => {
    reset();
    setDraft({ ...changes, ...change });
  };

  const useDefault = (name: keyof Settings) => {
    const { [name]: _, ...others } = changes;
    reset();
    setDraft(others);
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    mutate(changes, { onSuccess: () => setDraft(null) });
  };

  const toRowProps = (name: keyof Settings) => ({
    onReset: isRepository && name in changes ? () => useDefault(name) : undefined,
    isDefault: isRepository && !(name in changes),
  });

  return (
    <form onSubmit={save}>
      <div className="divide-y">
        <Row
          title="Review every PR"
          text={`As soon as it opens, also from a bot. Drafts wait, and so do forks, unless their author is an admin or a developer. When this is off, it only does this for people who turned it on for their own PRs. For any other PR, add the label or tag @${app.name}.`}
          {...toRowProps("reviewEveryPull")}
        >
          {(id) => {
            return (
              <Switch
                id={id}
                checked={values.reviewEveryPull}
                disabled={isLocked}
                onCheckedChange={(reviewEveryPull) => change({ reviewEveryPull })}
              />
            );
          }}
        </Row>
        <Row
          title="Largest PR"
          text="Changed lines of code, without tests, docs and deleted files. Anything larger is rejected."
          {...toRowProps("maxCodeLines")}
        >
          {(id) => {
            return (
              <NumberInput
                id={id}
                value={values.maxCodeLines}
                max={LIMITS.maxCodeLines}
                isLocked={isLocked}
                onChange={(maxCodeLines) => change({ maxCodeLines })}
              />
            );
          }}
        </Row>
        <Row
          title="Reviews before a pause"
          text="For one PR. The Continue button in the review adds as many again."
          {...toRowProps("maxReviews")}
        >
          {(id) => {
            return (
              <NumberInput
                id={id}
                value={values.maxReviews}
                max={LIMITS.maxReviews}
                isLocked={isLocked}
                onChange={(maxReviews) => change({ maxReviews })}
              />
            );
          }}
        </Row>
        <Row
          title="Tone"
          text="How the comments sound, in your own words. Findings stay plain."
          isWide
          {...toRowProps("tone")}
        >
          {(id) => {
            return (
              <Textarea
                id={id}
                value={values.tone}
                maxLength={LIMITS.toneLength}
                disabled={isLocked}
                required
                className="min-h-16 text-sm"
                onChange={({ target }) => change({ tone: target.value })}
              />
            );
          }}
        </Row>
      </div>
      <div className="flex min-h-8 items-center gap-3">
        {isChanged && (
          <>
            <Button type="submit" disabled={isPending}>
              {isPending ? "Saving…" : "Save"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              disabled={isPending}
              onClick={() => setDraft(null)}
            >
              Discard
            </Button>
          </>
        )}
        <SaveResult isSaved={isSuccess && !isChanged} error={error} />
      </div>
    </form>
  );
}

type SaveResultProps = { isSaved: boolean; error: Error | null };

export function SaveResult({ isSaved, error }: SaveResultProps) {
  return (
    <p role="status" className="flex items-center gap-1.5 text-muted-foreground">
      {isSaved && (
        <>
          <CheckIcon className="size-3.5 text-good" weight="bold" />
          Saved. It counts from the next review.
        </>
      )}
      {error !== null && <span className="text-bad">{error.message}</span>}
    </p>
  );
}

type RowProps = {
  title: string;
  text: string;
  isWide?: boolean;
  isDefault: boolean;
  onReset: (() => void) | undefined;
  children: (id: string) => ReactNode;
};

function Row({ title, text, isWide = false, isDefault, onReset, children }: RowProps) {
  const id = useId();

  return (
    <div
      className={
        isWide ? "grid gap-3 py-4" : "grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-4"
      }
    >
      <div>
        <div className="flex h-6 items-center gap-1.5">
          <label htmlFor={id} className="font-medium">
            {title}
          </label>
          {isDefault && <span className="text-xs text-subtle">Default</span>}
          {onReset !== undefined && (
            <Hint text="Use the default">
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label={`Use the default for: ${title}`}
                onClick={onReset}
              >
                <ArrowCounterClockwiseIcon />
              </Button>
            </Hint>
          )}
        </div>
        <p className="max-w-lg text-muted-foreground">{text}</p>
      </div>
      <div>{children(id)}</div>
    </div>
  );
}

type NumberInputProps = {
  id: string;
  value: number;
  max: number;
  isLocked: boolean;
  onChange: (value: number) => void;
};

function NumberInput({ id, value, max, isLocked, onChange }: NumberInputProps) {
  return (
    <Input
      id={id}
      type="number"
      min={1}
      max={max}
      disabled={isLocked}
      required
      value={Number.isNaN(value) ? "" : value}
      className="w-20 [appearance:textfield] text-right [&::-webkit-inner-spin-button]:appearance-none"
      onChange={({ target }) => onChange(target.valueAsNumber)}
    />
  );
}

function sort(settings: Partial<Settings>) {
  return Object.entries(settings).toSorted(([a], [b]) => a.localeCompare(b));
}
