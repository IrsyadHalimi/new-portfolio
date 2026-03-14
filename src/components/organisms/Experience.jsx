import SectionTitle from '../atoms/SectionTitle';
import ExperienceItem from '../molecules/ExperienceItem';

export default function Experience({ experience }) {
  return (
    <section className="p-6 md:p-20 border-b-8 border-black bg-white">
      <SectionTitle color="bg-red-500 text-white">Experience</SectionTitle>
      <div className="mt-8 max-w-3xl">
        {experience.map((exp, idx) => <ExperienceItem key={idx} {...exp} />)}
      </div>
    </section>
  );
}