import Link from "next/link";
import Navbar from "@/components/layout/Navbar";

export default function NotFound() {
  return (
    <>
      <Navbar minimal />
      <main className="flex min-h-screen w-full flex-1 items-center justify-center bg-[#131313] px-6 text-center font-sans">
        <div className="flex flex-col items-center">
          <h1 className="text-[3.25rem] font-bold leading-none text-[#FF7F11] md:text-[5rem]">
            404
          </h1>
          <p className="mt-4 max-w-[17rem] text-[0.8125rem] font-semibold leading-[1.3] text-[#c6c6c6] md:max-w-[32rem] md:text-base">
            It seems you&apos;ve wandered somewhere you weren&apos;t meant to be.
          </p>
          <Link
            href="/"
            className="mt-24 inline-flex items-center justify-center rounded-md border border-white bg-white px-2.5 py-1.5 text-base font-bold text-black transition-colors duration-200 hover:bg-zinc-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:mt-10 md:px-3 md:text-lg"
          >
            Back to Home
          </Link>
        </div>
      </main>
    </>
  );
}
