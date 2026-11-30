export default function ProjectCard() {
  return (
    <div className="mx-auto mt-15 grid w-full max-w-6xl grid-cols-1 grid-rows-[auto_auto_auto_auto_auto] px-4 pb-8 sm:px-8 md:min-h-[100svh] md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:grid-rows-[auto_auto] md:content-start md:gap-x-12 md:gap-y-16 md:px-8 md:pb-4">
      <h1 className="row-start-1 text-center text-5xl font-bold leading-none text-white sm:text-6xl md:col-start-1 md:row-start-1 md:self-center md:text-left md:text-7xl lg:text-8xl">
        ato
      </h1>

      <div className="contents md:col-start-2 md:row-start-1 md:flex md:flex-col md:items-start md:justify-center md:gap-8">
        <p className="row-start-2 mx-auto mt-6 w-full max-w-[32rem] min-w-0 text-center text-[1.0625rem] font-semibold leading-[1.3] text-[#c6c6c6] sm:text-[1.1875rem] md:mx-0 md:mt-0 md:text-left md:text-[1.625rem]">
          A full-stack study-time tracker that helps people build a clearer picture of their focus habits.
        </p>

        <div className="row-start-5 mt-6 flex flex-wrap justify-center gap-3 md:mt-0 md:justify-start">
          <a
            href="https://ato-alpha.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-white bg-white px-4 py-2 text-sm font-bold text-black transition-colors duration-200 hover:bg-zinc-200 md:px-5 md:py-2.5 md:text-base"
          >
            Visit Website
          </a>
          <a
            href="https://github.com/Stefan1400/ato"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-white/70 bg-transparent px-4 py-2 text-sm font-bold text-white transition-colors duration-200 hover:bg-white/10 md:px-5 md:py-2.5 md:text-base"
          >
            View GitHub
          </a>
        </div>
      </div>

      <div className="row-start-3 mt-8 text-center md:col-start-1 md:row-start-2 md:mt-0 md:text-left">
        <h2 className="text-[0.8125rem] font-medium text-[#FF7F11] sm:text-sm">Built with</h2>
        <p className="mt-1 text-[0.8125rem] leading-5 text-white sm:text-[0.9375rem]">
          React, TypeScript, PostgreSQL, Express, Tailwind
        </p>
      </div>

      <div className="row-start-4 mt-4 text-center md:col-start-2 md:row-start-2 md:mt-0 md:text-left">
        <h2 className="text-[0.8125rem] font-medium text-[#FF7F11] sm:text-sm">Deployed with</h2>
        <p className="mt-1 text-[0.8125rem] leading-5 text-white sm:text-[0.9375rem]">
          Vercel, Render, Supabase
        </p>
      </div>
    </div>
  );
}
