import type { Tweet } from "../../services/tweetService";
import formatRelativeTime from "../../utils/formatRelativeTime";
import { useState, useRef, useEffect } from "react";
import moreIcon from "/more.png";
import trashIcon from "/trash.png";
import { useDeleteTweet } from "../../hooks/useDeleteTweet";

const TweetItem = ({ tweet }: { tweet: Tweet }) => {
  const text = tweet.text ?? tweet.content ?? "";
  const authorInfo = tweet.author;
  const author =
    authorInfo?.first_name || authorInfo?.last_name
      ? [authorInfo?.first_name, authorInfo?.last_name].filter(Boolean).join(" ")
      : authorInfo?.username || "Unknown";
  const avatar = authorInfo?.avatar;
  const date = formatRelativeTime(tweet.created_at);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const { mutateAsync: deleteAsync, isPending } = useDeleteTweet();
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);
  return (
    <div className="flex gap-3 bg-gray-100 p-4 rounded-lg w-full max-w-[667px]">
      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
        {avatar ? (
          <img src={avatar} alt={author} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-semibold text-gray-900">{author}</p>
            {date && <span className="text-gray-400 text-xs">{date}</span>}
          </div>
          <div className="relative" ref={menuRef}>
            <button
              aria-label="More"
              onClick={() => setOpen((v) => !v)}
              className="p-2 rounded-md hover:bg-gray-200"
            >
              <img src={moreIcon} alt="More" />
            </button>
            {open && (
              <div
                className="absolute right-0 mt-2 w-[224px] min-w-[128px] rounded-[6px] border border-gray-200 bg-white
                  shadow-[0_2px_4px_-2px_rgba(0,0,0,0.1)] shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)]"
              >
                <button
                  disabled={isPending}
                  onClick={async () => {
                    await deleteAsync(tweet.id);
                    setOpen(false);
                  }}
                  className="w-full h-10 px-3 flex items-center gap-2 hover:bg-red-50"
                >
                  <img src={trashIcon} alt="Delete" />
                  <span className="text-red-600 font-medium">Delete post</span>
                </button>
              </div>
            )}
          </div>
        </div>
        <div className="text-gray-800 mt-1 whitespace-pre-wrap">{text}</div>
      </div>
    </div>
  );
};

export default TweetItem;
