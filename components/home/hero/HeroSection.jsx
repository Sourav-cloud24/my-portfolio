"use client";

import Image from "next/image";
import img from "../../../public/images/demo.avif";
import Typewriter from "typewriter-effect";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="h-screen flex flex-col items-center justify-center relative"
    >
      <div className="w-32 h-32 relative">
        <div className="absolute inset-0 rounded-full bg-gradient-to-b from-green-500 to-yellow-500 blur-md opacity-70"></div>
        <div className="absolute inset-0 rounded-full overflow-hidden">
          <Image src={img} alt="demo" fill className="object-cover" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <p className="mt-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent">
          Hi, I&apos;m Web Developer
        </p>
        <p className="mt-2 text-xl sm:text-sm md:text-xl lg:text-2xl text-center">
          Hi I&apos;m Sourav - A passionate
        </p>
        <div className="mt-2 text-2xl font-semibold bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent text-center">
          <Typewriter
            options={{
              strings: ["Web Developer", "Frontend Engineer"],
              autoStart: true,
              loop: true,
              delay: 75,
              deleteSpeed: 50,
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
