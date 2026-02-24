import type { Tweet } from "../../services/tweetService";

const TweetItem = ({ tweet }: { tweet: Tweet }) => {
  const text = tweet.text ?? tweet.content ?? "";
  const author =
    tweet.user?.first_name || tweet.user?.last_name
      ? [tweet.user?.first_name, tweet.user?.last_name].filter(Boolean).join(" ")
      : tweet.user?.username || "Unknown";
  const avatar = tweet.user?.avatar;
  const date = tweet.created_at
    ? new Date(tweet.created_at).toLocaleString()
    : "";
  return (
    <div className="flex gap-3 border-b border-gray-100 py-4 w-[667px]">
      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
        {avatar ? (
          <img src={avatar} alt={author} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full" />
        )}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-gray-900">{author}</span>
          {tweet.user?.username && (
            <span className="text-gray-500 text-sm">@{tweet.user.username}</span>
          )}
          {date && <span className="text-gray-400 text-xs">• {date}</span>}
        </div>
        <div className="text-gray-800 mt-1">{text}</div>
      </div>
    </div>
  );
};

export default TweetItem;

