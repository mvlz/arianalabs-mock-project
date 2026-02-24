import axiosInstance from "./axiosInstance";

export type Tweet = {
  id: number;
  text?: string;
  content?: string;
  created_at?: string;
  author?: {
    username?: string;
    first_name?: string;
    last_name?: string;
    avatar?: string;
  };
  user?: {
    username?: string;
    first_name?: string;
    last_name?: string;
    avatar?: string;
  };
};

export type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export const fetchTweets = async ({
  pageParam = 1,
  search = "",
}: {
  pageParam?: number;
  search?: string;
}) => {
  const res = await axiosInstance.get<PaginatedResponse<Tweet>>("/tweet/", {
    params: { page: pageParam, search },
  });
  const data = res.data;
  const nextPage =
    data.next && new URL(data.next).searchParams.get("page")
      ? Number(new URL(data.next).searchParams.get("page"))
      : null;
  return { page: pageParam, items: data.results, nextPage };
};

export const createTweet = async (data: { text: string }) => {
  const res = await axiosInstance.post<Tweet>("/tweet/", data);
  return res.data;
};

export const deleteTweet = async (id: number) => {
  await axiosInstance.delete(`/tweet/${id}/`);
  return { id };
};

