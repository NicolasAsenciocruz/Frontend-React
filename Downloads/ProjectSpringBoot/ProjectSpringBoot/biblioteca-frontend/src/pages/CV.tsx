import React from 'react';

const CV = () => {
  return (
    <div className="min-h-screen bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 font-sans text-slate-200">
      <div className="max-w-4xl mx-auto">
        <div className="relative group">
          {/* Decorative glowing background */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          
          {/* Main CV Container with Glassmorphism */}
          <div className="relative bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-8 sm:p-12 shadow-2xl">
            
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row items-center gap-8 border-b border-white/10 pb-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-full border-4 border-slate-800 overflow-hidden shadow-xl">
                  {/* Fallback avatar if no actual image */}
                  <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white">
                    NA
                  </div>
                </div>
              </div>
              
              <div className="text-center sm:text-left">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 tracking-tight">
                  Nicolás Asencio Cruz
                </h1>
                <p className="mt-2 text-xl text-slate-400 font-medium tracking-wide">
                Junior Developer | Spring Boot & React
                </p>
                
                <div className="mt-4 flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-slate-300">
                  <div className="flex items-center gap-1 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-white/5 hover:bg-slate-700/50 transition-colors cursor-default">
                    <span className="text-blue-400">📧</span>
                    <span>nicolasasenciocruz@gmail.com</span>
                  </div>
                  <div className="flex items-center gap-1 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-white/5 hover:bg-slate-700/50 transition-colors cursor-default">
                    <span className="text-purple-400">📍</span>
                    <span>España</span>
                  </div>
                  <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-1 bg-slate-800/50 px-3 py-1.5 rounded-lg border border-white/5 hover:bg-slate-700/50 transition-colors hover:text-white">
                    <span className="text-gray-400">GH</span>
                    <span>github.com/nicolas</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Content Split */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10">
              
              {/* Left Column */}
              <div className="md:col-span-1 space-y-8">
                {/* Skills Section */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-8 h-1 bg-blue-500 rounded-full inline-block"></span>
                    Skills
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {['Java', 'Spring Boot', 'React', 'TypeScript', 'Tailwind CSS', 'SQL', 'Git', 'Vite'].map(skill => (
                      <span key={skill} className="bg-blue-500/10 text-blue-300 border border-blue-500/20 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-500/20 transition-colors cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>

                {/* Languages Section */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-8 h-1 bg-purple-500 rounded-full inline-block"></span>
                    Idiomas
                  </h2>
                  <ul className="space-y-3">
                    <li className="flex justify-between items-center bg-slate-800/30 p-3 rounded-lg border border-white/5">
                      <span className="font-medium">Español</span>
                      <span className="text-sm text-purple-400">Nativo</span>
                    </li>
                    <li className="flex justify-between items-center bg-slate-800/30 p-3 rounded-lg border border-white/5">
                      <span className="font-medium">Inglés</span>
                      <span className="text-sm text-purple-400">Intermedio (B2)</span>
                    </li>
                  </ul>
                </section>
              </div>

              {/* Right Column */}
              <div className="md:col-span-2 space-y-10">
                
                {/* About Me */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                    <span className="w-8 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full inline-block"></span>
                    Sobre Mí
                  </h2>
                  <p className="text-slate-300 leading-relaxed bg-slate-800/20 p-5 rounded-xl border border-white/5">
                    Desarrollador apasionado por la creación de aplicaciones web modernas, rapidas y escalables. 
                    Me especializo en el ambiente de Java con Spring Boot para el desarrollo de APIs robustas en el backend, 
                    y en React con TypeScript para construir interfaces de usuario dinámicas y atractivas en el frontend.
                    Siempre estoy en constante aprendizaje y buscando nuevos retos para mejorar mis habilidades tecnologicas.
                  </p>
                </section>

                {/* Experience / Projects */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="w-8 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full inline-block"></span>
                    Proyectos Destacados
                  </h2>
                  <div className="space-y-6">
                    
                    {/* Project 1 */}
                    <div className="relative pl-6 border-l-2 border-slate-700 hover:border-purple-500 transition-colors duration-300">
                      <div className="absolute w-3 h-3 bg-purple-500 rounded-full -left-[7px] top-2 ring-4 ring-slate-900"></div>
                      <h3 className="text-xl font-bold text-white">Sistema de Gestión de Biblioteca</h3>
                      <p className="text-blue-400 text-sm font-medium mb-2">React, Vite, Java, Spring Boot</p>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        Desarrollo de una aplicación full-stack para la gestión de una biblioteca con operaciones CRUD completas.
                        Frontend implementado con React moderno, estado y Tailwind CSS. 
                        Backend desarrollado con Spring Boot ofreciendo una API REST conectada a una base de datos relacional.
                      </p>
                    </div>

                    {/* Project 2 */}
                    <div className="relative pl-6 border-l-2 border-slate-700 hover:border-blue-500 transition-colors duration-300">
                      <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-2 ring-4 ring-slate-900"></div>
                      <h3 className="text-xl font-bold text-white">Plataforma E-commerce de Caravanas</h3>
                      <p className="text-blue-400 text-sm font-medium mb-2">Next.js/React, TypeScript, UI Components</p>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        Implementación de interfaces de usuario premium y detalladas para mostrar catálogos de caravanas 
                        utilizando componentes interactivos, carruseles y diseño responsive.
                      </p>
                    </div>

                  </div>
                </section>

                {/* Education */}
                <section>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <span className="w-8 h-1 bg-gradient-to-r from-pink-500 to-red-500 rounded-full inline-block"></span>
                    Educación
                  </h2>
                  <div className="bg-slate-800/30 p-5 rounded-xl border border-white/5 hover:bg-slate-800/50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-lg font-bold text-white">Desarrollo de Aplicaciones Web</h3>
                      <span className="text-sm bg-slate-700 px-2 py-1 rounded text-slate-300">En curso</span>
                    </div>
                    <p className="text-slate-400 text-sm">Formación Profesional Superior</p>
                    <p className="text-slate-500 text-sm mt-3 border-t border-white/5 pt-3">
                      Enfoque principal en arquitecturas empresariales, diseño de interfaces, 
                      bases de datos y despliegue de aplicaciones (Entornos de Desarrollo).
                    </p>
                  </div>
                </section>

              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default CV;
