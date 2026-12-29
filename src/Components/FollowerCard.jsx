import { PlatformIcon } from "./PlatformIcon";

export function FollowerCard({ item }) {
  const trendIcon = item.isUp ? "/icon-up.svg" : "/icon-down.svg";

  return (
    <article
      tabIndex={0}
      className="relative overflow-hidden rounded-md bg-[#f0f2fa] dark:bg-[#252a41] px-6 py-7 text-center transition-colors duration-200 hover:bg-[#e1e4f0] dark:hover:bg-[#333a59] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#178ff5]"
    >
      <div className={`absolute inset-x-0 top-0 h-1 ${item.topBarClass}`} />

      <div className="flex items-center justify-center gap-2">
        <PlatformIcon platform={item.platform} />
        <span className="text-xs font-bold text-[#63687e] dark:text-[#8b97c6]">
          {item.handle}
        </span>
      </div>

      <p className="mt-5 text-[52px] font-bold leading-none tracking-tight text-[#1e202a] dark:text-white">
        {item.count}
      </p>
      <p className="mt-2 text-xs uppercase tracking-[0.35em] text-[#63687e] dark:text-[#8b97c6]">
        {item.label}
      </p>

      <div
        className={`mt-6 inline-flex items-center justify-center gap-1.5 text-xs font-bold ${
          item.isUp ? "text-[#1db489]" : "text-[#dc414c]"
        }`}
      >
        <img
          src={trendIcon}
          alt={item.isUp ? "Up" : "Down"}
          className="h-1.5 w-2 object-contain"
        />
        <span>{item.delta}</span>
      </div>
    </article>
  );
}
