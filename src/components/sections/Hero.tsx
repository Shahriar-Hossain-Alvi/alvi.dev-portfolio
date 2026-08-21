import Image from "next/image";

const Hero = () => {
  return (
    <section id="home" className="flex justify-between gap-4">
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
        <h4 className="text-[#ADC6FF] font-headline">HI! I AM</h4>

        <h1 className="text-4xl">Md Shahriar Hossain Alvi</h1>
        <h3 className="text-xl">Full Stack Web Developer</h3>

        <p>
          I can build Full-stack web apps using React.js, Tailwind CSS on the
          frontend, FastAPI, Express.js and PostgreSQL, MongoDB on the backend.
          I am currently finishing my CSE degree in Dhaka.
        </p>
      </div>
    </section>
  );
};

export default Hero;
