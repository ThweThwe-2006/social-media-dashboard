import { PlatformIcon } from "./PlatformIcon";

export function OverviewCard({ item }) {
  const trendIcon = item.isUp ? "/icon-up.svg" : "/icon-down.svg";

  return (
    <article
      tabIndex={0}
      className="rounded-md bg-[#f0f2fa] dark:bg-[#252a41] p-6 transition-colors duration-200 hover:bg-[#e1e4f0] dark:hover:bg-[#333a59] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#178ff5]"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-[#63687e] dark:text-[#8b97c6]">
          {item.title}
        </span>
        <PlatformIcon platform={item.platform} />
      </div>

      <div className="mt-6 flex items-baseline justify-between">
        <span className="text-[32px] font-bold leading-none text-[#1e202a] dark:text-white">
          {item.value}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-bold ${
            item.isUp ? "text-[#1db489]" : "text-[#dc414c]"
          }`}
        >
          <img
            src={trendIcon}
            alt={item.isUp ? "Up" : "Down"}
            className="h-1.5 w-2 object-contain"
          />
          <span>{item.delta}</span>
        </span>
      </div>
    </article>
  );
}
