import { ArrowDown, ArrowRight } from "@deemlol/next-icons";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section
      id="home"
      className="flex flex-col md:flex-row md:justify-between gap-4 py-10"
    >
      <div className="w-full md:w-1/3">
        <Image
          src="/alvi.png"
          sizes="(max-width: 768px) 100vw, 33vw"
          width={500}
          height={700}
          className="w-full h-auto object-cover"
          alt="Picture of Alvi"
          priority
        />
      </div>

      <div className="w-full md:w-2/3 flex flex-col justify-center">
        <h4 className="text-light-blue font-jetbrains font-medium text-xs">
          HI! I AM
        </h4>

        <h1 className="text-heading font-extrabold text-3xl mb-2 sm:mb-0 sm:text-4xl md:text-6xl font-hanken">
          Md Shahriar Hossain Alvi
        </h1>
        <h3 className="text-paragraph font-hanken font-semibold text-xl sm:text-xl md:text-3xl">
          Full Stack Web Developer
        </h3>

        <p className="text-paragraph text-base text-balance font-inter sm:text-lg mt-4">
          I can build Full-stack web apps using React.js, Tailwind CSS on the
          frontend, FastAPI, Express.js and PostgreSQL, MongoDB on the backend.
          I am currently finishing my CSE degree in Dhaka.
        </p>

        <h4 className="mt-4 text-paragraph font-medium">Location: Dhaka</h4>

        <div className="mt-7 flex flex-col md:flex-row gap-3">
          <Link
            href="https://drive.google.com/file/d/1_iPHkToNzx47hAFydLOmrP2u7Kn5j11j/view?usp=sharing"
            target="_blank"
            className="bg-button text-center px-5 py-3 text-white hover:bg-blue-800 transition-colors duration-300 ease-in-out"
          >
            <span>Resume</span>

            <ArrowRight size={17} strokeWidth={2.5} className="inline" />
          </Link>
          <Link
            href="#contact"
            className="text-paragraph text-center space-x-0.5 px-5 py-3 border border-[#424754] hover:border-white hover:text-white"
          >
            <span>Contact Me</span>
            <ArrowDown size={17} strokeWidth={2.5} className="inline" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
