import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTweet } from "../services/tweetService";

export const useCreateTweet = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: createTweet,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["tweets"] });
    },
  });
};

