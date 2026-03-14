export default function ExperienceItem({ year, company, role }) {
  return (
    <div className="mb-8 border-l-8 border-black pl-6 relative">
      <div className="absolute w-6 h-6 bg-red-600 border-4 border-black -left-[18px] top-0 rounded-full"></div>
      <span className="text-xl font-black bg-black text-white px-2 py-1 inline-block mb-2">{year}</span>
      <h4 className="text-2xl md:text-3xl font-black uppercase">{company}</h4>
      <p className="text-lg font-bold italic opacity-80">{role}</p>
    </div>
  );
}