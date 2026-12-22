export const HomeBanner = () => {
  return (
    <section className="w-full flex justify-center py-6">
      <div className="max-w-[1376px] w-full flex flex-col items-center text-center px-4">
        {/* Logo */}
        <img noZoom src="/images/home/light/logo.svg" alt="WisdomAI Logo" className="h-16 w-auto dark:hidden" />
        <img noZoom src="/images/home/dark/logo.svg" alt="WisdomAI Logo Dark" className="h-16 w-auto hidden dark:block" />

        {/* Subtitle */}
        <p className="mt-3 text-base text-gray-600 dark:text-gray-300 max-w-2xl">
          Dive into Our Docs and Start Building with Trusted, <br />
          AI-Powered Business Logic
        </p>
      </div>
    </section>
  );
};

export const PageWrapper = ({ children }) => {
  return (
    <div className="w-full flex justify-center px-4 pt-4">
      <div className="w-full max-w-[1376px]">{children}</div>
    </div>
  );
};

export const McpBanner = () => {
  return (
    <div className="w-full flex justify-center px-4 mt-4 mb-6">
      <div
        className="w-full max-w-[1376px] flex items-center justify-between gap-4 rounded-2xl border-2 border-[#5b52ff] px-6 py-5"
        style={{ background: "linear-gradient(135deg, #6c63ff 0%, #5b52ff 100%)" }}
      >
        <div className="flex items-center gap-4">
          <div className="flex-shrink-0">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="3" y="6" width="18" height="13" rx="2" stroke="white" strokeWidth="1.5"/>
              <circle cx="8.5" cy="11.5" r="1.5" fill="white"/>
              <circle cx="15.5" cy="11.5" r="1.5" fill="white"/>
              <path d="M9 15c.833.667 1.667 1 3 1s2.167-.333 3-1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M8 6V4M16 6V4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white font-bold text-lg">Get AI-powered help with our MCP Server</span>
            </div>
            <p className="text-white/80 text-sm m-0">
              Connect your AI assistant to WisdomAI and get instant answers from your business data.
            </p>
          </div>
        </div>
        <a
          href="/integrations/mcp-server/MCP-Server"
          className="flex-shrink-0 text-white font-bold px-5 py-2.5 rounded-lg whitespace-nowrap no-underline transition-opacity hover:opacity-90"
          style={{ backgroundColor: "#60a5fa" }}
        >
          Connect Now
        </a>
      </div>
    </div>
  );
};

export const SplitBanner = () => {
  return (
    <div className="w-full mb-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
      <a
        href="/early-access/owls"
        className="group flex flex-col sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start xl:flex-row xl:items-center gap-4 rounded-2xl border border-[#5b52ff]/30 bg-[#5b52ff]/5 px-6 py-5 no-underline shadow-sm transition hover:border-[#5b52ff] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5b52ff] dark:border-[#5b52ff]/50 dark:bg-[#5b52ff]/10"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#5b52ff]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M5 8c0-2 1.5-4 4-4h6c2.5 0 4 2 4 4v6c0 3.3-2.7 6-6 6h-2c-3.3 0-6-2.7-6-6V8z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              <circle cx="9.5" cy="10.5" r="1.5" fill="white"/>
              <circle cx="14.5" cy="10.5" r="1.5" fill="white"/>
              <path d="M12 12.5l-1 1.5h2l-1-1.5z" fill="white"/>
            </svg>
          </div>
          <div>
            <span className="block mb-1 text-base font-bold text-zinc-900 dark:text-zinc-100">Meet Owls</span>
            <p className="m-0 text-sm text-zinc-600 dark:text-zinc-400">AI analysts that work on a goal for you. In early access.</p>
          </div>
        </div>
        <span className="flex-shrink-0 self-start sm:self-auto lg:self-start xl:self-auto rounded-lg bg-[#5b52ff] px-5 py-2.5 font-bold text-white whitespace-nowrap transition-opacity group-hover:opacity-90">
          Explore Owls
        </span>
      </a>
      <a
        href="/chat/overview"
        className="group flex flex-col sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start xl:flex-row xl:items-center gap-4 rounded-2xl border border-[#5b52ff]/30 bg-[#5b52ff]/5 px-6 py-5 no-underline shadow-sm transition hover:border-[#5b52ff] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5b52ff] dark:border-[#5b52ff]/50 dark:bg-[#5b52ff]/10"
      >
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-[#5b52ff]">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v9a2 2 0 01-2 2h-7l-5 4v-4a2 2 0 01-2-2V6z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M8 9h8M8 12h5" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <span className="block mb-1 text-base font-bold text-zinc-900 dark:text-zinc-100">Chat with your data</span>
            <p className="m-0 text-sm text-zinc-600 dark:text-zinc-400">Ask in plain language and follow how the answer is built.</p>
          </div>
        </div>
        <span className="flex-shrink-0 self-start sm:self-auto lg:self-start xl:self-auto rounded-lg bg-[#5b52ff] px-5 py-2.5 font-bold text-white whitespace-nowrap transition-opacity group-hover:opacity-90">
          Explore Chat
        </span>
      </a>
    </div>
  );
};

export const HomeCard = ({
  title = "Getting started",
  description = "Start utilizing the platform’s features effectively.",
  src = "/images/home/cards/getting-started-light.png",
  darkSrc = "/images/home/cards/getting-started-dark.png",
  href = "#",
  children,
  badge,
  objectPosition = "top",
}) => {
  return (
    <a
      href={href}
      className="mt-2 group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900"
    >
      {/* Image (light/dark swap) */}
      <div className="relative w-full overflow-hidden max-h-[130px] lg:max-h-[180px] xl:max-h-[220px]">
        <img src={src} alt={title} className="m-0 w-full object-cover dark:hidden" style={{objectPosition}} noZoom />
        <img src={darkSrc} alt={title} className="m-0 hidden w-full object-cover dark:block" style={{objectPosition}} noZoom />
      </div>

      {/* Text area */}
      <div className="p-4">
        <span className="flex items-center gap-2 mb-2">
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 m-0">{title}</h3>
          {badge && (
            <Badge color="green" size="sm">
              New
            </Badge>
          )}
        </span>
        <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{description || children}</p>
      </div>
    </a>
  );
};
