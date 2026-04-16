import { GraduationCap } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section className="min-h-screen flex items-center py-20">
      <div className="container">
        <h2 className="section-heading">
          Education<span className="section-dot">.</span>
        </h2>

        <div className="mt-12 max-w-2xl">
          <div className="flex gap-4 items-start border-l-2 border-primary pl-6 py-4">
            <GraduationCap size={24} className="text-primary shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-lg">Perguruan SMA Swasta Cinta Kasih</h3>
              <p className="text-sm text-muted-foreground mt-1">Siswa</p>
              <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
                Mulai belajar web development sejak kelas X-SMA, mengembangkan keterampilan di bidang frontend development secara mandiri dan melalui proyek-proyek praktis.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
