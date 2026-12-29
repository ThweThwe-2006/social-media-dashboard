import { ThemeProvider } from "./Context/ThemeContext";
import { followerStats, overviewStats } from "./Data/Dashboarddata.jsx";
import { Header } from "./Components/Header";
import { FollowerCard } from "./Components/FollowerCard";
import { OverviewCard } from "./Components/OverviewCard";

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-[#1e202a] transition-colors duration-200 relative">
        {/* Top subtle background band */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-60 bg-[#f5f7ff] dark:bg-[#1f212e]" />

        <main className="relative mx-auto max-w-[1110px] px-6 py-9 sm:py-11">
          <Header totalFollowers="23,004" />

          {/* Top 4 cards */}
          <section
            aria-label="Follower summary"
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
          >
            {followerStats.map((item) => (
              <FollowerCard key={item.id} item={item} />
            ))}
          </section>

          {/* Overview - Today */}
          <section aria-label="Overview today" className="mt-11">
            <h2 className="text-2xl font-bold text-[#63687e] dark:text-white">
              Overview - Today
            </h2>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {overviewStats.map((item) => (
                <OverviewCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        </main>
      </div>
    </ThemeProvider>
  );
}
