import { ExternalLink } from "lucide-react";
import taskflowImg from "@/assets/project-taskflow.jpg";
import ecocartImg from "@/assets/project-ecocart.jpg";
import eventplannerImg from "@/assets/project-eventplanner.jpg";
import foodiefinderImg from "@/assets/project-foodiefinder.jpg";

const projects = [
  {
    title: "TaskFlow",
    description: "Task management system with drag-and-drop, real-time collaboration, and responsive layout.",
    image: taskflowImg,
  },
  {
    title: "EcoCart",
    description: "E-commerce platform promoting eco-friendly products with payment integration.",
    image: ecocartImg,
  },
  {
    title: "EventPlanner",
    description: "Event planning web application, enabling users to organise and manage events effortlessly.",
    image: eventplannerImg,
  },
  {
    title: "FoodieFinder",
    description: "Modern-looking restaurant discovery platform featuring real-time search, reviews, and ratings.",
    image: foodiefinderImg,
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="min-h-screen flex items-center py-20">
      <div className="container">
        <h2 className="section-heading">
          Projects<span className="section-dot">.</span>
        </h2>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="group">
              <div className="rounded-xl overflow-hidden bg-card border border-border">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  width={768}
                  height={512}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="mt-4">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  {project.title}
                  <ExternalLink size={14} className="text-primary" />
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
