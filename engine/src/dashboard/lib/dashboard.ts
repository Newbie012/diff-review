import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { DashboardData } from "../../server/dashboard-data.ts";
import { readApp, readDashboard, SignedOutError } from "@/lib/api";
import { shortenName } from "@/lib/format";

const WHILE_REVIEWING = 10_000;
const OTHERWISE = 60_000;

export function useDashboardQuery() {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: readDashboard,
    retry: (count, error) => !(error instanceof SignedOutError) && count < 2,
    refetchInterval: ({ state }) => (state.data?.activeRuns.length ? WHILE_REVIEWING : OTHERWISE),
  });
}

export function useAppQuery() {
  return useQuery({ queryKey: ["app"], queryFn: readApp, retry: 2, staleTime: Infinity });
}

export function useApp() {
  const { data } = useAppQuery();

  if (data === undefined) {
    throw new Error("The dashboard doesn't know the app yet.");
  }

  return data;
}

export function useDashboard(): DashboardData {
  const { data } = useDashboardQuery();

  if (data === undefined) {
    throw new Error("The dashboard has no data yet.");
  }

  return data;
}

export function useShortName() {
  const { repositories, runs } = useDashboard();
  const all = new Set([...repositories, ...runs.map(({ repository }) => repository)]);

  return (name: string): string => {
    const short = shortenName(name);
    const [repository] = short.split("#");
    const sameName = [...all].filter((other) => shortenName(other) === repository);
    return sameName.length > 1 ? name : short;
  };
}

export function useSave<T>(save: (value: T) => Promise<unknown>) {
  const client = useQueryClient();

  return useMutation({
    mutationFn: save,
    onSuccess: () => client.invalidateQueries({ queryKey: ["dashboard"] }),
  });
}
