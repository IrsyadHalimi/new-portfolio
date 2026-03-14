export default function Banner({ profile }) {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-20 border-b-8 border-black overflow-hidden">
      <div className="absolute top-20 right-10 md:right-32 w-40 h-40 md:w-64 md:h-64 bg-red-600 rounded-full z-0"></div>
      <div className="absolute bottom-20 left-10 w-32 h-32 md:w-48 md:h-48 bg-blue-600 z-0"></div>
      
      <div className="z-10 relative">
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-black uppercase leading-[0.9] tracking-tighter mix-blend-difference text-black">
          {profile.name}
        </h1>
        <div className="mt-6 md:mt-8">
          <span className="bg-yellow-400 border-4 border-black px-4 py-2 text-2xl md:text-4xl font-black uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
            {profile.role}
          </span>
        </div>
      </div>
    </section>
  );
}