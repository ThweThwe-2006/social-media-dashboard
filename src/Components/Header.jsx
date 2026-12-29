import { ThemeToggle } from "./ThemeToggle";

export function Header({ totalFollowers = "23,004" }) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <div>
        <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-[#1e202a] dark:text-white">
          Social Media Dashboard
        </h1>
        <p className="text-sm font-bold text-[#63687e] dark:text-[#8b97c6] mt-1">
          Total Followers: {totalFollowers}
        </p>
      </div>
      <ThemeToggle />
    </header>
  );
}
