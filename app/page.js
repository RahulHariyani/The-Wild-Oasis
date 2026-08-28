import Link from "next/link";

const Page = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20 min-h-[60vh]">
      <h1 className="text-5xl md:text-6xl font-semibold text-primary-100 tracking-tight text-balance">
        Welcome to <span className="text-accent-400">The Wild Oasis</span>
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-primary-300 text-balance">
        Escape to luxury cabins nestled in the heart of the Italian Dolomites,
        surrounded by majestic mountains and serene forests.
      </p>
      <Link
        href="/cabins"
        className="mt-10 inline-block rounded-full bg-accent-500 px-8 py-4 text-lg font-medium text-primary-950 hover:bg-accent-400 transition-colors"
      >
        Explore our cabins
      </Link>
    </section>
  );
};

export default Page;