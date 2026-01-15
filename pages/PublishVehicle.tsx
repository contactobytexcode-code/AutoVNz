
import React from 'react';

export const PublishVehicle: React.FC = () => {
  return (
    <div className="flex-1 py-12 px-6 lg:px-20 max-w-[1200px] mx-auto">
      <header className="mb-12">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-6">
          <div className="space-y-3">
            <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">Publicar Vehículo</h1>
            <p className="text-slate-500 text-lg max-w-2xl leading-relaxed">
              Registre su vehículo en la plataforma. La información técnica se autocompletará validando la matrícula contra nuestra base de datos verificada.
            </p>
          </div>
          <div className="text-right">
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-1">Paso 1 de 3</p>
            <p className="text-slate-400 text-xs font-semibold">Información General</p>
          </div>
        </div>
        <div className="rounded-full bg-slate-100 dark:bg-slate-800 h-2 w-full mt-6 overflow-hidden">
          <div className="h-2 rounded-full bg-primary transition-all duration-1000" style={{ width: '33%' }}></div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <section className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-2 mb-8">
              <span className="material-symbols-outlined text-primary text-2xl">verified</span>
              <h2 className="text-xl font-bold tracking-tight">Identificación y Datos Técnicos</h2>
            </div>
            
            <div className="mb-10 max-w-md">
              <label className="block text-sm font-bold text-slate-800 dark:text-white mb-2 uppercase tracking-wide">Matrícula (License Plate)</label>
              <div className="flex group">
                <input 
                  className="flex-1 rounded-l-2xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 h-16 px-6 text-xl font-black uppercase tracking-[0.2em] focus:ring-1 focus:ring-primary focus:border-primary transition-all" 
                  defaultValue="AA123BB"
                />
                <button className="bg-primary text-white px-8 rounded-r-2xl hover:brightness-110 shadow-lg shadow-primary/20 transition-all">
                  <span className="material-symbols-outlined">search</span>
                </button>
              </div>
              <div className="flex items-center gap-2 mt-3 text-primary text-xs font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-sm">check_circle</span> DATOS RECUPERADOS CORRECTAMENTE
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                { label: 'Marca', value: 'Toyota' },
                { label: 'Modelo', value: 'Corolla Cross' },
                { label: 'Año', value: '2023' },
                { label: 'Color', value: 'Blanco', select: true },
                { label: 'Kilometraje (km)', placeholder: 'Ej: 15000' },
                { label: 'Transmisión', value: 'Automática', select: true }
              ].map((field, idx) => (
                <div key={idx} className="space-y-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">{field.label}</label>
                  {field.select ? (
                    <select className="w-full bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-800 rounded-xl h-12 px-4 font-semibold focus:ring-1 focus:ring-primary">
                      <option>{field.value}</option>
                    </select>
                  ) : (
                    <input 
                      readOnly={!!field.value}
                      className={`w-full ${field.value ? 'bg-slate-50 dark:bg-slate-950 text-slate-400' : 'bg-white dark:bg-slate-800 text-slate-800'} border-slate-100 dark:border-slate-800 rounded-xl h-12 px-4 font-semibold focus:ring-1 focus:ring-primary transition-all`}
                      defaultValue={field.value}
                      placeholder={field.placeholder}
                    />
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-2xl">photo_camera</span>
                <h2 className="text-xl font-bold tracking-tight">Galería de Fotos</h2>
              </div>
              <span className="bg-primary/10 text-primary px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-1.5">
                <span className="material-symbols-outlined text-xs">magic_button</span> Mejorado por IA
              </span>
            </div>
            <p className="text-slate-500 text-sm mb-8 max-w-xl">
              Sube fotos en alta resolución. Nuestra IA removerá el fondo automáticamente para una apariencia de concesionario profesional.
            </p>
            
            <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl p-16 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950/50 hover:bg-primary/5 transition-all cursor-pointer group">
              <span className="material-symbols-outlined text-5xl text-slate-300 group-hover:text-primary mb-4 transition-colors">cloud_upload</span>
              <p className="text-lg font-bold text-slate-800 dark:text-white">Arrastra tus fotos aquí</p>
              <p className="text-sm text-slate-400 mt-1">Soporta JPG, PNG hasta 10MB</p>
              <button className="mt-8 px-8 h-12 border-2 border-primary text-primary font-black rounded-xl hover:bg-primary hover:text-white transition-all">
                Seleccionar archivos
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-200 group">
                <img src="https://images.unsplash.com/photo-1617469767053-d8b8c23f04f2?auto=format&fit=crop&q=80&w=400" alt="Car" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                <div className="absolute top-2 right-2 bg-primary text-white p-1.5 rounded-full shadow-lg">
                  <span className="material-symbols-outlined text-xs">auto_fix_high</span>
                </div>
              </div>
              {[1, 2, 3].map(i => (
                <div key={i} className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-200 hover:border-primary hover:text-primary transition-all cursor-pointer">
                  <span className="material-symbols-outlined text-4xl">add</span>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside>
          <div className="sticky top-24 space-y-6">
            <div className="bg-primary/5 border border-primary/10 rounded-3xl p-8">
              <h3 className="text-primary font-black text-lg mb-6 flex items-center gap-2">
                <span className="material-symbols-outlined">analytics</span> Estado del Registro
              </h3>
              <div className="space-y-5">
                {[
                  { label: 'Identidad del vehículo', checked: true },
                  { label: 'Especificaciones técnicas', checked: true },
                  { label: 'Galería (Mínimo 3 fotos)', pending: true },
                  { label: 'Documentación Legal', unchecked: true }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className={`text-sm font-semibold ${item.unchecked ? 'text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}>{item.label}</span>
                    {item.checked && <span className="material-symbols-outlined text-success">check_circle</span>}
                    {item.pending && <span className="text-[10px] font-black text-danger uppercase tracking-wider">Pendiente</span>}
                    {item.unchecked && <span className="material-symbols-outlined text-slate-200">radio_button_unchecked</span>}
                  </div>
                ))}
              </div>
              <hr className="my-6 border-primary/10" />
              <p className="text-xs text-slate-500 italic leading-relaxed">
                "Completa las fotos para habilitar el siguiente paso. Recuerda que fotos nítidas aumentan un 40% la confianza del comprador."
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
              <h3 className="text-lg font-black mb-4">¿Necesitas ayuda?</h3>
              <div className="space-y-4">
                <button className="flex items-center gap-3 text-sm font-bold text-primary hover:underline">
                  <span className="material-symbols-outlined text-xl">help</span> Guía de publicación segura
                </button>
                <button className="flex items-center gap-3 text-sm font-bold text-primary hover:underline">
                  <span className="material-symbols-outlined text-xl">support_agent</span> Hablar con un asesor
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button className="w-full bg-primary text-white h-16 rounded-2xl font-black text-lg shadow-2xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                Continuar <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button className="w-full bg-transparent text-slate-400 h-12 rounded-2xl font-bold hover:bg-slate-50 transition-all uppercase tracking-widest text-xs">
                Guardar borrador
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Success Toast Placeholder */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-8 py-4 rounded-full flex items-center gap-4 shadow-2xl z-[100] border border-white/10 animate-bounce">
        <span className="material-symbols-outlined text-primary">auto_fix_high</span>
        <span className="text-sm font-bold">IA: Fondo de la imagen removido exitosamente</span>
        <button className="ml-4 text-slate-500 hover:text-white transition-colors">
          <span className="material-symbols-outlined text-lg">close</span>
        </button>
      </div>
    </div>
  );
};
