export default function SectionTitle({ children, color = "bg-yellow-400" }) {
  return (
    <h2 className={`text-4xl md:text-6xl font-black uppercase border-4 border-black inline-block px-4 py-2 mb-8 ${color} shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]`}>
      {children}
    </h2>
  );
}