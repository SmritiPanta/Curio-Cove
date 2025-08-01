//

import Image from "next/image";

export default function ToolsSection() {
  return (
    <section className="py-16 bg-white sm:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Tools and Technologies
          </h2>
          <p className="mt-4 text-lg leading-7 text-gray-600">
            Why kept very ever home mrs. Considered sympathize ten uncommonly
            occasional assistance sufficient.
          </p>
        </div>

        <div className="relative mt-12 flex flex-col items-center justify-start  lg:mt-20 lg:flex-row">
          <div className=" hidden lg:block relative z-10 w-full rounded-lg ml-16 bg-gradient-to-r from-white to-sky-200 p-8 lg:w-[710px]">
            <div className="h-64 lg:h-[781px]"></div>
          </div>

          <div className="w-full px-8 mt-[8] lg:w-2/3 lg:px-0 lg:mt-0 lg:mr-40 lg:-ml-80">
            <Image
              src="/CircleTool.png"
              alt="A collage of technology logos including React, Angular, AWS, and more, arranged in a gear shape."
              width={800}
              height={800}
              // We add our new custom class here
              className="w-full h-auto max-w-[786px] custom-rotate-gear-slowly"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
