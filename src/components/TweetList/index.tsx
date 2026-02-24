import { useEffect, useMemo, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchTweets } from "../../services/tweetService";
import type { Tweet } from "../../services/tweetService";
import TweetItem from "../TweetItem";
import EmptyState from "../EmptyState";
import { useTweetFeed } from "../../hooks/useTweetFeed";

const TweetList = ({ search }: { search: string }) => {
  const { data, isLoading, isError, hasNextPage, fetchNextPage, isFetchingNextPage, refetch } =
    useInfiniteQuery({
      queryKey: ["tweets", search],
      queryFn: ({ pageParam }) => fetchTweets({ pageParam, search }),
      initialPageParam: 1,
      getNextPageParam: (lastPage) => lastPage.nextPage,
    });

  useTweetFeed(search);

  const items: Tweet[] = useMemo(
    () => data?.pages.flatMap((p) => p.items) ?? [],
    [data]
  );

  useEffect(() => {
    refetch();
  }, [search, refetch]);

  const sentinelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-10">
        <div className="animate-spin h-6 w-6 border-2 border-gray-300 border-t-amber-600 rounded-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center py-10 text-red-600">
        Failed to load tweets
      </div>
    );
  }

  if (!items.length) {
    return <EmptyState query={search} />;
  }

  return (
    <div className="flex flex-col gap-3">
      {items.map((t) => (
        <TweetItem key={t.id} tweet={t} />
      ))}
      <div ref={sentinelRef} />
      {isFetchingNextPage && (
        <div className="flex items-center justify-center py-6">
          <div className="animate-spin h-6 w-6 border-2 border-gray-300 border-t-amber-600 rounded-full" />
        </div>
      )}
      {!hasNextPage && (
        <div className="text-center text-gray-400 text-sm py-6">End of results</div>
      )}
    </div>
  );
};

export default TweetList;
