import React from "react";
import { Cover } from "./Cover";

export function CoverDemo() {
  return (
    <div className="h-[65vh] flex items-center justify-center" id="home">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-6 py-12">
      <h1 className="text-4xl md:text-4xl lg:text-6xl font-semibold max-w-7xl mx-auto text-center relative z-20 py-6 bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-700 dark:from-neutral-800 dark:via-white dark:to-white mt-16">
      <span className="bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-700 dark:from-neutral-100 dark:via-white dark:to-white"> 
      I'm Sasikumar, <br /> <Cover className="mt-2 whitespace-nowrap inline-block text-3xl sm:text-4xl lg:text-6xl bg-clip-text text-transparent bg-gradient-to-b from-neutral-800 via-neutral-700 to-neutral-700 dark:from-neutral-100 dark:via-white dark:to-white">Front-end developer</Cover> </span>
        </h1>
      </div>
    </div>
  );
}

export default CoverDemo;
