import SectionTitle from '../atoms/SectionTitle';
import CertItem from '../molecules/CertItem';

export default function Certifications({ certifications }) {
  return (
    <section className="p-6 md:p-20 border-b-8 border-black bg-yellow-400">
      <SectionTitle color="bg-white">Certifications</SectionTitle>
      <div className="flex flex-col gap-6 mt-8">
        {certifications.map((cert, idx) => <CertItem key={idx} {...cert} />)}
      </div>
    </section>
  );
}