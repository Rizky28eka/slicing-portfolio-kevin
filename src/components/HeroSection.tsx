import profileImg from "@/assets/profile.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="max-w-lg">
          <p className="text-lg text-muted-foreground mb-2">Hey, I'm Kevin 👋</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.05]">
            <span className="text-primary">Front</span>end
            <br />
            Developer
          </h1>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            Seorang penggemar pemrograman web development dengan fokus pada JavaScript dan Tailwind CSS. Selalu berusaha mengasah keterampilan teknis dan siap menghadapi tantangan baru.
          </p>
          <div className="mt-8 flex gap-3">
            <a
              href="mailto:Kevin.tandi110@gmail.com"
              className="inline-flex items-center px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="inline-flex items-center px-5 py-2.5 rounded-lg border border-foreground text-sm font-semibold hover:bg-secondary transition"
            >
              Browse Projects
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary/30 shadow-xl">
            <img
              src={profileImg}
              alt="Kevin Tandi"
              width={512}
              height={512}
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div className="absolute -inset-3 rounded-full border-2 border-primary/20 pointer-events-none" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
