const skillCategories = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Other Tech",
    skills: ["Python", "Node.js (pemula)", "Ubuntu Server (pemula)", "API (dasar)"],
  },
  {
    title: "Tools",
    skills: ["VS Code", "Microsoft Word", "Microsoft Excel", "PowerPoint", "AI Prompting"],
  },
  {
    title: "Soft Skills",
    skills: ["Kepemimpinan", "Kolaborasi Tim", "Problem Solving", "Fast Learner"],
  },
];

const SkillsStorySection = () => {
  return (
    <section id="about" className="min-h-screen flex items-center py-20">
      <div className="container max-w-4xl space-y-16">
        {/* Skills */}
        <div>
          <h2 className="section-heading">
            Skills<span className="section-dot">.</span>
          </h2>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {skillCategories.map((cat) => (
              <div key={cat.title}>
                <h3 className="font-bold text-base mb-3">{cat.title}</h3>
                <ul className="space-y-1.5">
                  {cat.skills.map((skill) => (
                    <li key={skill} className="text-sm text-muted-foreground">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* My Story */}
        <div>
          <h2 className="section-heading">
            My Story<span className="section-dot">.</span>
          </h2>
          <div className="mt-8 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Perjalanan saya di dunia pemrograman dimulai saat duduk di kelas X-SMA, ketika saya pertama kali mengenal web development dan langsung jatuh cinta dengan prosesnya.
            </p>
            <p>
              Saya fokus mempelajari <span className="underline text-foreground">JavaScript</span> dan <span className="underline text-foreground">Tailwind CSS</span> sebagai senjata utama dalam setiap proyek yang saya kerjakan. Dari situ, saya terus mengasah keterampilan teknis dan memperluas pengetahuan ke teknologi lain.
            </p>
            <p>
              Selain keahlian teknis, saya juga memiliki jiwa kepemimpinan yang mendorong saya untuk berkolaborasi dengan tim, mengarahkan proyek, dan mencapai tujuan bersama. Bekerja dalam tim yang solid dan penuh semangat adalah kunci untuk menghasilkan karya terbaik.
            </p>
            <p>
              Saya juga memiliki skill dalam pembuatan <span className="underline text-foreground">prompting AI</span> yang baik, sehingga pekerjaan bisa diselesaikan lebih cepat dan sesuai dengan hasil yang diinginkan. Bagi saya, teknologi adalah alat — dan yang terpenting adalah bagaimana kita menggunakannya untuk menciptakan sesuatu yang bermanfaat 💜
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsStorySection;
