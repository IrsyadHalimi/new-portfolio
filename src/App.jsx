import React, { useState, useEffect } from 'react';

import Banner from './components/organisms/Banner';
import Skills from './components/organisms/Skills';
import Experience from './components/organisms/Experience';
import Projects from './components/organisms/Projects';
import Certifications from './components/organisms/Certifications';
import Contact from './components/organisms/Contact';

function App() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fungsi async untuk melakukan fetching
    const fetchPortfolioData = async () => {
      try {
        // Simulasi delay jaringan (1.5 detik) agar efek loading terlihat
        setTimeout(async () => {
          const response = await fetch('/api/portfolio.json');
          
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          
          const result = await response.json();
          setData(result);
          setIsLoading(false);
        }, 1500); 

      } catch (err) {
        setError(err.message);
        setIsLoading(false);
      }
    };

    fetchPortfolioData();
  }, []);

  // Tampilan Loading Bauhaus
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfcf0] px-6">
        <div className="border-8 border-black bg-yellow-400 p-10 shadow-[15px_15px_0px_0px_rgba(0,0,0,1)] animate-pulse">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-widest">
            Loading...
          </h2>
        </div>
      </div>
    );
  }

  // Tampilan Error Bauhaus
  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-red-600 px-6 text-white">
        <h2 className="text-6xl font-black uppercase mb-4 border-b-8 border-black pb-2">
          System Error
        </h2>
        <p className="text-2xl font-bold bg-black px-6 py-2 uppercase">
          {error}
        </p>
      </div>
    );
  }

  // Render Utama jika data berhasil di-fetch
  return (
    <div className="antialiased selection:bg-black selection:text-white">
      <Banner profile={data.profile} />
      <Skills skills={data.skills} />
      <Experience experience={data.experience} />
      <Projects projects={data.projects} />
      <Certifications certifications={data.certifications} />
      <Contact />
    </div>
  );
}

export default App;