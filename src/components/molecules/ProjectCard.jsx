import Badge from '../atoms/Badge';

export default function ProjectCard({ title, desc, tags }) {
  return (
    <div className="border-4 border-black bg-white flex flex-col h-full shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
      <div className="p-6 flex-grow border-b-4 border-black bg-yellow-400">
        <h3 className="text-3xl font-black uppercase mb-4">{title}</h3>
        <p className="text-lg font-medium">{desc}</p>
      </div>
      <div className="p-4 flex flex-wrap gap-2 bg-white">
        {tags.map((tag, idx) => <Badge key={idx} text={tag} />)}
      </div>
    </div>
  );
}