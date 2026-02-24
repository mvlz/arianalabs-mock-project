import type { Tweet } from "../../services/tweetService";
import formatRelativeTime from "../../utils/formatRelativeTime";

const TweetItem = ({ tweet }: { tweet: Tweet }) => {
  const text = tweet.text ?? tweet.content ?? "";
  const u = tweet.author ?? tweet.user;
  const author =
    u?.first_name || u?.last_name
      ? [u?.first_name, u?.last_name].filter(Boolean).join(" ")
      : u?.username || "Unknown";
  const avatar = u?.avatar;
  const date = formatRelativeTime(tweet.created_at);
  return (
    <div className="flex gap-3  bg-gray-100 p-4 rounded-lg py-4 w-[667px] ">
      <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
        {avatar ? (
          <img src={avatar} alt={author} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full" />
        )}
      </div>
      <div className="flex-1">
        <div className="flex flex-col justify-center gap-2">
          <p className="font-semibold text-gray-900">{author}</p>
          
          <p>{date && <span className="text-gray-400 text-xs"> {date}</span>}</p>
        </div>
        <div className="text-gray-800 mt-1 whitespace-pre-wrap">{text}</div>
      </div>
    </div>
  );
};

export default TweetItem;
