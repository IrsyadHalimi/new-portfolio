import SectionTitle from '../atoms/SectionTitle';
import SkillBox from '../molecules/SkillBox';

export default function Skills({ skills }) {
  return (
    <section className="p-6 md:p-20 border-b-8 border-black bg-[#fdfcf0]">
      <SectionTitle color="bg-blue-500 text-white">Core Skills</SectionTitle>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8 mt-8">
        {skills.map((skill, idx) => <SkillBox key={idx} skill={skill} />)}
      </div>
    </section>
  );
}