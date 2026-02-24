import { useEffect, useRef } from "react";
import { useQueryClient, type InfiniteData } from "@tanstack/react-query";
import type { Tweet } from "../services/tweetService";

type Page = { page: number; items: Tweet[]; nextPage: number | null };

export const useTweetFeed = (search: string) => {
  const qc = useQueryClient();
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("token");
    if (!stored) return;
    const token = stored.toLowerCase().startsWith("token ")
      ? stored.slice(6).trim()
      : stored.trim();
    if (!token) return;
    const url = `wss://mock.arianalabs.io/ws/tweet/feed/?token=${encodeURIComponent(
      token,
    )}`;
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onmessage = (ev) => {
      try {
        const msg = JSON.parse(ev.data) as Tweet;
        const text = (msg.text ?? msg.content ?? "").toLowerCase();
        const match =
          !search || (text && text.includes(search.toLowerCase()));
        if (!match) return;
        qc.setQueryData<InfiniteData<Page>>(["tweets", search], (old) => {
          if (!old) return old;
          const exists = old.pages.some((p) =>
            p.items.some((t) => t.id === msg.id),
          );
          const first = old.pages[0];
          const newFirst: Page = first
            ? {
                ...first,
                items: [msg, ...first.items.filter((t) => t.id !== msg.id)],
              }
            : { page: 1, items: [msg], nextPage: null };
          if (exists) {
            return {
              ...old,
              pages: [newFirst, ...old.pages.slice(1)],
            };
          }
          return {
            ...old,
            pages: [newFirst, ...old.pages.slice(1)],
          };
        });
      } catch {}
    };

    ws.onerror = () => {};

    return () => {
      ws.close();
    };
  }, [qc, search]);
};

