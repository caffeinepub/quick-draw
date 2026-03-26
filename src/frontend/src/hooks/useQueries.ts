import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { HighScore } from "../backend.d";
import { useActor } from "./useActor";

export function useLeaderboard() {
  const { actor, isFetching } = useActor();
  return useQuery<HighScore[]>({
    queryKey: ["leaderboard"],
    queryFn: async () => {
      if (!actor) return [];
      const scores = await actor.getLeaderboard();
      return [...scores]
        .sort((a, b) => Number(b.points) - Number(a.points))
        .slice(0, 10);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveHighScore() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      playerName,
      points,
    }: { playerName: string; points: number }) => {
      if (!actor) throw new Error("No actor");
      await actor.saveHighScore(playerName, BigInt(points));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
    },
  });
}
