import Link from "next/link";
import Image from "next/image";

export default function IntroCard() {
  return (
    <section className=" bg-white py-12 md:py-16 lg:py-20">
      <div className="container mx-auto w-full max-w-[830px]  px-4">
        <div className="relative overflow-hidden rounded-2xl ">
          <Image
            src="/intro.png"
            alt="Two business professionals shaking hands in an office setting"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 z-10 bg-gray-900/55"></div>
          <div className="relative z-10 flex flex-col items-center justify-center  px-6 py-20 text-center text-white md:py-28">
            <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-4xl">
              Push your Business to next level.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-200">
              End-to-end payments and financial management in a single solution.
              Meet the right platform to help realize.
            </p>

            <div className="mt-10">
              <Link
                href="/signup"
                className="rounded-full bg-[#F27457] px-8 py-3.5 text-base font-semibold  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F27457]"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
