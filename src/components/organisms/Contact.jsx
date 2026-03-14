export default function Contact() {
  return (
    <section className="p-6 md:p-20 bg-blue-600 flex flex-col items-center justify-center text-center">
      <h2 className="text-5xl md:text-8xl font-black uppercase text-white mb-8 border-b-8 border-black pb-4">
        Let's Connect
      </h2>
      <a 
        href="mailto:contact@example.com" 
        className="bg-red-600 text-white border-4 border-black px-10 py-5 text-2xl md:text-4xl font-black uppercase shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-2 hover:translate-y-2 hover:shadow-none transition-all"
      >
        Send Message
      </a>
    </section>
  );
}