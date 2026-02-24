const EmptyState = ({ query }: { query: string }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center px-6">
      <h3 className="text-lg font-semibold text-gray-900">No results found</h3>
      <p className="text-gray-600 mt-2">
        No results found for “{query || "your search"}”. Try checking your
        spelling or using different keywords.
      </p>
    </div>
  );
};

export default EmptyState;

