import type { ReactNode } from "react";
import { APP_INFO, toPreparationPath } from "../../settings/paths.ts";
import { ApprovedPeople } from "@/components/approved-people";
import { OptIn } from "@/components/opt-in";
import { PageHead } from "@/components/page-head";
import { SettingsForm } from "@/components/settings-form";
import { saveDefaults, saveRepositorySettings } from "@/lib/api";
import { useDashboard } from "@/lib/dashboard";
import { useCan, useCanOpenHome } from "@/lib/roles";
import { useRepository } from "@/lib/search";

export function SettingsPage() {
  const repository = useRepository();
  const canChange = useCan()("change the default settings");

  return (
    <div className="max-w-3xl">
      <PageHead title="Settings" />
      <p className="-mt-3 mb-3 text-pretty text-muted-foreground">
        {repository === undefined ? describeDefaults(canChange) : `Only for ${repository}.`}
      </p>
      {repository === undefined ? (
        <SharedSettings />
      ) : (
        <RepositorySettings key={repository} repository={repository} />
      )}
    </div>
  );
}

function describeDefaults(canChange: boolean): string {
  return canChange
    ? "For every repository that doesn't choose its own. Choose a repository above to change only that one."
    : "For every repository that doesn't choose its own. Only admins can change these.";
}

function SharedSettings() {
  const { settings, admins } = useDashboard();
  const can = useCan();

  return (
    <>
      <SettingsForm
        defaults={settings.defaults}
        saved={settings.defaults}
        isRepository={false}
        isLocked={!can("change the default settings")}
        onSave={saveDefaults}
      />
      <OptIn />
      <Section
        title="Admins"
        text={
          <>
            {admins.join(", ")}. Admins can do everything here, so the list changes only in{" "}
            <HomeLink path={`blob/main/${APP_INFO}`}>{APP_INFO}</HomeLink>.
          </>
        }
      />
      {can("approve people") && <ApprovedPeople people={settings.approved ?? []} />}
    </>
  );
}

type RepositorySettingsProps = { repository: string };

function RepositorySettings({ repository }: RepositorySettingsProps) {
  const { settings, prepared } = useDashboard();
  const can = useCan();
  const saved = settings.repositories[repository] ?? {};
  const file = toPreparationPath(repository);

  if (!can("change the repository's settings", repository)) {
    return (
      <p className="text-muted-foreground">
        Only people who manage this repository on GitHub can see and change its settings.
      </p>
    );
  }

  return (
    <>
      <SettingsForm
        defaults={settings.defaults}
        saved={saved}
        isRepository
        isLocked={false}
        onSave={(changes) => saveRepositorySettings(repository, changes)}
      />
      <Section
        title="Test setup"
        text={
          prepared.includes(repository) ? (
            <>
              <HomeLink path={`blob/main/${file}`}>These steps</HomeLink> run before each review, so
              the tests are ready.
            </>
          ) : (
            <>
              Every review has to find out how to run the tests.{" "}
              <HomeLink path={`new/main?filename=${file}`}>Add the steps</HomeLink> to make reviews
              faster.
            </>
          )
        }
      />
    </>
  );
}

type SectionProps = { title: string; text: ReactNode };

function Section({ title, text }: SectionProps) {
  return (
    <section className="mt-12">
      <h2>{title}</h2>
      <p className="text-pretty text-muted-foreground">{text}</p>
    </section>
  );
}

type HomeLinkProps = { path: string; children: ReactNode };

function HomeLink({ path, children }: HomeLinkProps) {
  const { home } = useDashboard();

  return useCanOpenHome() ? (
    <a
      href={`https://github.com/${home}/${path}`}
      className="text-foreground underline underline-offset-3"
    >
      {children}
    </a>
  ) : (
    children
  );
}
