
import React from 'react';

export const VehicleDetail: React.FC = () => {
  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950 py-10 px-6 lg:px-20">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2 mb-6 text-sm text-slate-400 font-semibold">
          <span>Inicio</span> / <span>Catálogo</span> / <span className="text-primary">Estado del Vehículo</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Main Header Card */}
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                <div className="space-y-2">
                  <span className="bg-success/10 text-success px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border border-success/20 flex items-center gap-1.5 w-fit">
                    <span className="material-symbols-outlined text-xs">verified</span> INSPECCIÓN COMPLETADA
                  </span>
                  <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Toyota Corolla SE 2022</h1>
                  <p className="text-slate-500 font-medium flex items-center gap-2">
                    <span className="material-symbols-outlined text-base">location_on</span> Caracas, Venezuela • 15.000 km • Transmisión Automática
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-primary">$24,500</div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Precio Final Sugerido</div>
                </div>
              </div>

              {/* Gallery Grid */}
              <div className="grid grid-cols-4 gap-3">
                <div className="col-span-4 relative group">
                  <div className="aspect-[21/9] rounded-2xl overflow-hidden bg-slate-200">
                    <img src="https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover" alt="Car front" />
                  </div>
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur px-3 py-1.5 rounded-lg flex items-center gap-2 shadow-lg border border-primary/20">
                    <span className="material-symbols-outlined text-primary text-sm">construction</span>
                    <span className="text-xs font-bold text-slate-800">ESTADO MECÁNICO VERIFICADO</span>
                  </div>
                </div>
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-200">
                  <img src="https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Interior" />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-200">
                  <img src="https://images.unsplash.com/photo-1605515298946-d062f2e9da53?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Wheel" />
                </div>
                <div className="aspect-square rounded-xl overflow-hidden bg-slate-200">
                  <img src="https://images.unsplash.com/photo-1493238792060-6c51c380fa05?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover" alt="Dashboard" />
                </div>
                <div className="aspect-square bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center text-primary text-xs font-bold border border-slate-200 dark:border-slate-700">
                  +15 Fotos Detalle
                </div>
              </div>
            </div>

            {/* Technical Report Section */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-10 border border-slate-100 dark:border-slate-800 shadow-sm space-y-10">
              <div className="flex items-center justify-between border-b border-slate-50 dark:border-slate-800 pb-8">
                <div>
                  <h3 className="text-2xl font-black flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-3xl">fact_check</span> Informe de Estado Detallado
                  </h3>
                  <p className="text-sm text-slate-400 mt-1">Última inspección realizada: 14 Mayo 2024</p>
                </div>
                <div className="text-center bg-primary/5 px-6 py-2 rounded-2xl border border-primary/10">
                  <div className="text-3xl font-black text-primary">94/100</div>
                  <div className="text-[8px] font-bold text-primary uppercase tracking-[0.2em]">Puntaje Técnico</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                <div className="space-y-4">
                  <h4 className="font-black text-xs text-slate-400 uppercase tracking-widest border-b border-slate-50 dark:border-slate-800 pb-2">Mecánica y Tren Motriz</h4>
                  {[
                    { label: 'Motor y Compresión', status: 'Óptimo' },
                    { label: 'Caja de Cambios', status: 'Óptimo' },
                    { label: 'Sistema de Enfriamiento', status: 'Óptimo' },
                    { label: 'Suspensión', status: 'Requiere Atención', warning: true }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1">
                      <span className="text-sm font-semibold">{item.label}</span>
                      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${item.warning ? 'bg-warning/10 text-warning border-warning/20' : 'bg-success/10 text-success border-success/20'}`}>
                        <span className="material-symbols-outlined text-xs">{item.warning ? 'error' : 'check_circle'}</span>{item.status}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-4">
                  <h4 className="font-black text-xs text-slate-400 uppercase tracking-widest border-b border-slate-50 dark:border-slate-800 pb-2">Exterior y Estética</h4>
                  {[
                    { label: 'Pintura Original', status: '100% Original' },
                    { label: 'Estructura / Chasis', status: 'Sin Reparaciones' },
                    { label: 'Neumáticos', status: '80% Vida Útil' },
                    { label: 'Carrocería', status: 'Falla Detectada', danger: true }
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1">
                      <span className="text-sm font-semibold">{item.label}</span>
                      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${item.danger ? 'bg-danger/10 text-danger border-danger/20' : 'bg-success/10 text-success border-success/20'}`}>
                        <span className="material-symbols-outlined text-xs">{item.danger ? 'warning' : 'check_circle'}</span>{item.status}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Identified Issues Card */}
              <div className="bg-danger/5 rounded-2xl p-8 border border-danger/10">
                <h4 className="text-danger font-black text-sm uppercase flex items-center gap-2 mb-6">
                  <span className="material-symbols-outlined">warning</span> Detalles Mecánicos y Estéticos Identificados
                </h4>
                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <div className="size-2 rounded-full bg-danger mt-2 shrink-0"></div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Suspensión Delantera Izquierda</p>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">Se detectó un leve sonido en el buje de la meseta delantera izquierda. No compromete la seguridad pero se recomienda reemplazo en los próximos 5.000km.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <div className="size-2 rounded-full bg-danger mt-2 shrink-0"></div>
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-white">Detalle Estético: Parachoques Trasero</p>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">Pequeño rayón de 3cm en la parte inferior derecha, no requiere pintura, se puede corregir con pulitura profesional.</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Seller Statement */}
              <div className="bg-primary/5 rounded-2xl p-8 border-l-4 border-primary">
                <h4 className="text-primary font-black text-sm uppercase mb-3">Declaración de Honestidad del Vendedor</h4>
                <p className="text-sm italic text-slate-700 dark:text-slate-300 leading-relaxed">
                  "Yo, Alejandro G., declaro bajo compromiso de transparencia que he revelado todos los detalles mecánicos, estéticos y legales conocidos de este vehículo. Entiendo que la confianza es la base de Autovzla y me comprometo a que el estado descrito coincide 100% con la realidad física del auto."
                </p>
                <div className="flex items-center gap-3 mt-6">
                   <div className="size-10 rounded-full bg-slate-200 overflow-hidden">
                      <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100" alt="Seller" />
                   </div>
                   <span className="text-xs font-bold">Alejandro G. — Vendedor Verificado</span>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
              <h4 className="text-xs font-black tracking-widest text-slate-400 uppercase mb-6">Valoración de Mercado</h4>
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-3xl font-black text-primary">$24,500</div>
                    <div className="text-[10px] font-bold text-success uppercase tracking-wider mt-1">OFERTA COMPETITIVA</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-slate-400 line-through">$26,200</div>
                    <div className="text-[10px] font-medium text-slate-400">Promedio Caracas</div>
                  </div>
                </div>
                <div className="relative h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="absolute inset-y-0 left-0 bg-success w-[35%]"></div>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed font-semibold">El precio está un 7% por debajo del promedio de mercado, ajustado por los detalles de suspensión identificados.</p>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-xl border-2 border-primary/10 sticky top-24">
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-xs font-black tracking-widest text-primary uppercase">Contacto Seguro</h4>
                <span className="material-symbols-outlined text-success">verified_user</span>
              </div>
              
              <div className="flex items-center gap-4 mb-10">
                <div className="size-16 rounded-full bg-slate-200 border-2 border-primary/20 p-0.5">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150" className="rounded-full w-full h-full object-cover" alt="Seller avatar" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-xl">Alejandro G.</span>
                    <span className="material-symbols-outlined text-primary text-sm">verified</span>
                  </div>
                  <div className="text-xs text-slate-400 font-medium">Miembro desde 2021 • 124 ventas</div>
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full bg-primary text-white font-black py-4 rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all">
                  <span className="material-symbols-outlined text-xl">chat</span> Contactar Vendedor
                </button>
                <button className="w-full bg-white dark:bg-slate-800 text-primary border border-primary/30 font-bold py-4 rounded-2xl hover:bg-primary/5 transition-all flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-sm">assignment</span> Ver Reporte de Legitimidad
                </button>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-50 dark:border-slate-800">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-success text-lg">shield</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Protección Anti-Fraude</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl text-center">
                    <span className="material-symbols-outlined text-primary">fingerprint</span>
                    <div className="text-[8px] font-bold mt-2 uppercase text-slate-400 tracking-wider">ID Verificada</div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl text-center">
                    <span className="material-symbols-outlined text-primary">description</span>
                    <div className="text-[8px] font-bold mt-2 uppercase text-slate-400 tracking-wider">Título Validado</div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
