const EmptyState = ({ query }: { query: string }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      <img src="/noResult.png" alt="empty state" className="w-60 h-60" />
      <p className="text-gray-600 mt-2">
        No results found for “<strong>{query || "your search"}</strong>”. Try checking your
        spelling or using different keywords.
      </p>
    </div>
  );
};

export default EmptyState;

