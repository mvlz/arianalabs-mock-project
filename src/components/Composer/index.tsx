import { useState, useMemo } from "react";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { useCreateTweet } from "../../hooks/useCreateTweet";

const Composer = () => {
  const { data } = useCurrentUser();
  const { mutateAsync, isPending } = useCreateTweet();
  const [text, setText] = useState("");
  const avatar = data?.avatar || "/user.png";

  const canPost = useMemo(() => {
    return text.trim().length > 0 && !isPending;
  }, [text, isPending]);

  const submit = async () => {
    if (!canPost) return;
    await mutateAsync({ text });
    setText("");
  };

  return (
    <div className="border border-gray-200 rounded-md p-3 bg-white relative">
      <div className="flex items-start gap-3 w-[667px]">
        <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
          <img src={avatar} alt="avatar" className="w-full h-full object-cover" />
        </div>
        <textarea
          className="flex-1 min-h-20 resize-y rounded-md p-3 focus:outline-none whitespace-pre-wrap"
          placeholder="What’s Happening ?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
      <div className="flex justify-end mt-3">
        <button
          type="button"
          disabled={!canPost}
          onClick={submit}
          className="w-20 h-10 rounded-md bg-black text-white hover:bg-black disabled:opacity-50"
        >
          {isPending ? "Posting" : "Post"}
        </button>
      </div>
    </div>
  );
};

export default Composer;