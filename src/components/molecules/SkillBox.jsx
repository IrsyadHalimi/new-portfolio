export default function SkillBox({ skill }) {
  return (
    <div className="border-4 border-black p-4 text-center font-black text-lg md:text-xl uppercase bg-white hover:bg-blue-600 hover:text-white transition-colors cursor-default shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
      {skill}
    </div>
  );
}