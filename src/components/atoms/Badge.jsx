export default function Badge({ text }) {
  return (
    <span className="bg-black text-white px-3 py-1 text-sm font-bold uppercase border-2 border-transparent">
      {text}
    </span>
  );
}