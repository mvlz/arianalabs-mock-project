import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Header from "../../components/Header";
import SearchBar from "../../components/SearchBar";
import TweetList from "../../components/TweetList";
import Composer from "../../components/Composer";

const HomePage = () => {
  const [search, setSearch] = useState("");
  return (
    <div className="h-screen w-screen bg-white text-left">
      <div className="flex h-full">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Header />
          <main className="p-4 flex-1 flex flex-col items-center overflow-x-hidden">
            <div className="max-w-2xl">
              <SearchBar value={search} onChange={setSearch} placeholder="Search tweets" />
            </div>
            {!search.trim() && (
              <div className="max-w-2xl mt-3">
                <Composer />
              </div>
            )}
            <section className="mt-4 overflow-y-auto overflow-x-hidden pr-1 flex-1 w-[667px] hide-scrollbar">
              <TweetList search={search} />
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
