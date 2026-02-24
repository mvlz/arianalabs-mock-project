import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTweet } from "../services/tweetService";

export const useDeleteTweet = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteTweet(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tweets"] });
    },
  });
};

