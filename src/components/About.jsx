const About = () => {
  return (
    <div className="flex p-8 px-20 gap-10">
      <img
        src="public/WhatsApp Image 2025-04-07 at 09.49.16_ee90d2c6.jpg"
        alt=""
        className="w-40 h-60 p-2 border"
      />
      <div className="">
        <h1 className="font-bold text-start p-2 px-2 text-2xl">About Me</h1>
        <div className="w-150 h-100 gap-20 text-base p-2">
          <p className="text-xs ">
            I'm a passionate, self-proclaimed designer who specializes in full
            stack development (React.js, Html5, Css). I am very enthusiastic
            about bringing the technical and visual aspects of digital products
            to life. User experience, pixel perfect design, and writing clear,
            readable, highly performant code matters to me.
          </p>
          <span className="text-xs">
            I began my journey as a web developer in 2025, and since then, I've
            continued to grow and evolve as a developer, taking on new
            challenges and learning the latest technologies along the way. Now,
            in my early thirties starting web development journey, I'm building
            cutting-edge web applications using modern technologies suchas
            Next.js, TypeScript, Nestjs, Tailwindcss, Supabase and much more.
          </span>
          <p className="text-xs">
            I am very much a progressive thinker and enjoy working on products
            end to end, from ideation all the way to development.
          </p>
          <span className="text-xs">
            When I'm not in full-on developer mode, you can find me hovering
            around on youtube or on indie hacker, witnessing the journey of
            early startups or enjoying some free time. You can follow me on
            Linkedin where I share tech-related bites and build in public, or
            you can follow me on GitHub.
          </span>
          <ul className="text-base p-2">
            <li className="text-xs">A freelancer</li>
            <li className="text-xs">Avid Learner</li>
            <li className="text-xs">Apsiring indie learner</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
