import { type FormEvent, useState } from "react";
import type { Person } from "../../settings/settings.ts";
import { SaveResult } from "@/components/settings-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { approvePerson, removeApproval } from "@/lib/api";
import { useSave } from "@/lib/dashboard";

type ApprovedPeopleProps = { people: Person[] };

export function ApprovedPeople({ people }: ApprovedPeopleProps) {
  const [login, setLogin] = useState("");
  const approval = useSave(approvePerson);
  const removal = useSave(removeApproval);
  const isPending = approval.isPending || removal.isPending;

  const approve = (event: FormEvent) => {
    event.preventDefault();
    removal.reset();
    approval.mutate(login.trim().replace(/^@/, ""), { onSuccess: () => setLogin("") });
  };

  const remove = (person: Person) => {
    approval.reset();
    removal.mutate(person);
  };

  return (
    <section className="mt-12">
      <h2>Approved people</h2>
      <p className="text-pretty text-muted-foreground">
        They can come in, and their access on GitHub decides what they can do in each repository.
      </p>
      <ul className="mt-2 divide-y empty:hidden">
        {people.map((person) => {
          return (
            <li key={person.id} className="flex items-center justify-between py-2">
              <span className="font-medium">{person.login}</span>
              <Button
                variant="ghost"
                aria-label={`Remove ${person.login}`}
                disabled={isPending}
                onClick={() => remove(person)}
              >
                Remove
              </Button>
            </li>
          );
        })}
      </ul>
      <form onSubmit={approve} className="mt-3 flex items-center gap-3">
        <Input
          aria-label="GitHub username"
          placeholder="GitHub username"
          required
          value={login}
          className="w-52"
          onChange={({ target }) => setLogin(target.value)}
        />
        <Button type="submit" variant="secondary" disabled={isPending}>
          {approval.isPending ? "Approving…" : "Approve"}
        </Button>
        <SaveResult isSaved={false} error={approval.error ?? removal.error} />
      </form>
    </section>
  );
}
