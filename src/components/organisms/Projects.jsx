import SectionTitle from '../atoms/SectionTitle';
import ProjectCard from '../molecules/ProjectCard';

export default function Projects({ projects }) {
  return (
    <section className="p-6 md:p-20 border-b-8 border-black bg-black text-white">
      <SectionTitle color="bg-white text-black">Projects</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-8 text-black">
        {projects.map((proj, idx) => <ProjectCard key={idx} {...proj} />)}
      </div>
    </section>
  );
}