import { modelsData } from "@/data/modelsData";

export default function QualityModelsBlog() {
  return (
    <main className="min-h-screen bg-black text-neutral-200 py-20 px-6 sm:px-12 font-sans selection:bg-cyan-500 selection:text-black">
      <div className="max-w-7xl mx-auto">
        
        {/* Header con el tercer color (Cyan) */}
        <header className="mb-20 text-center">
          <p className="text-cyan-400 tracking-widest uppercase text-sm font-bold mb-4">
            Blog Personal
          </p>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white mb-6">
            Modelos de <span className="text-cyan-400">Calidad</span>
          </h1>
          <p className="max-w-2xl mx-auto text-neutral-400 text-lg">
            Pasa el cursor sobre cada modelo para descubrir su perfil, biografía y detalles clave de su implementación.
          </p>
        </header>

        {/* Grid de Tarjetas Interactivas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modelsData.map((model) => {
            // Asignamos el ícono a una variable con mayúscula para que React lo renderice como componente
            const IconComponent = model.icon;

            return (
              <article 
                key={model.id} 
                // La clase 'group' es la magia para que el hover afecte a los elementos internos
                className="group relative h-96 bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden cursor-default shadow-lg hover:border-cyan-500/50 transition-colors duration-300"
              >
                
                {/* VISTA FRONTAL (Lo que se ve antes de pasar el mouse) */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-opacity duration-300 group-hover:opacity-0">
                  
                  {/* --- AQUÍ ESTÁ EL CAMBIO: Ícono en lugar del número --- */}
                  <div className="w-20 h-20 bg-cyan-950/40 text-cyan-400 rounded-full flex items-center justify-center mb-6 border border-cyan-800/50 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
                    {IconComponent && <IconComponent className="w-10 h-10" />}
                  </div>
                  {/* --------------------------------------------------------- */}

                  <h2 className="text-3xl font-bold text-white tracking-tight">
                    {model.name}
                  </h2>
                  <p className="text-neutral-500 mt-4 text-sm font-mono">
                    Desarrollado en {model.creationYear}
                  </p>
                </div>

                {/* VISTA TRASERA (Lo que aparece al pasar el mouse) */}
                <div className="absolute inset-0 bg-neutral-950/95 backdrop-blur-sm p-6 flex flex-col justify-start opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-y-auto custom-scrollbar">
                  
                  <h3 className="text-xl font-bold text-cyan-400 mb-4 border-b border-neutral-800 pb-2">
                    {model.name}
                  </h3>

                  {/* Info Personal */}
                  <div className="mb-4">
                    <h4 className="text-xs text-neutral-500 uppercase tracking-widest font-bold mb-2">
                      [ Info Personal ]
                    </h4>
                    <ul className="text-sm text-neutral-300 space-y-1">
                      <li><span className="text-white font-semibold">Edad:</span> {model.age} años (Creado en {model.creationYear})</li>
                      <li><span className="text-white font-semibold">Aplicaciones:</span> {model.applications}</li>
                    </ul>
                  </div>

                  {/* Biografía */}
                  <div className="mb-4">
                    <h4 className="text-xs text-neutral-500 uppercase tracking-widest font-bold mb-2">
                      [ Biografía ]
                    </h4>
                    <p className="text-sm text-neutral-300">
                      <span className="text-white font-semibold">¿En qué consiste?</span><br />
                      {model.consistsOf}
                    </p>
                  </div>

                  {/* Breve Descripción */}
                  <div className="mt-auto pt-4 border-t border-neutral-800">
                    <h4 className="text-xs text-cyan-400 uppercase tracking-widest font-bold mb-1">
                      Breve Descripción
                    </h4>
                    <p className="text-sm text-neutral-400 italic">
                      {model.brief}
                    </p>
                  </div>

                </div>
              </article>
            );
          })}
        </div>

      </div>
    </main>
  );
}