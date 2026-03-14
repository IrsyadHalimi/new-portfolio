export default function CertItem({ title, issuer }) {
  return (
    <div className="border-4 border-black p-6 bg-white flex flex-col md:flex-row md:items-center justify-between gap-4">
      <h4 className="text-xl font-black uppercase">{title}</h4>
      <span className="bg-blue-600 text-white font-bold px-4 py-2 border-2 border-black">{issuer}</span>
    </div>
  );
}