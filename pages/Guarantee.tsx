
import React from 'react';

export const Guarantee: React.FC = () => {
  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950 py-16 px-6 lg:px-20 max-w-[1280px] mx-auto w-full">
      <div className="text-center mb-20 space-y-6">
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2 rounded-full mb-4 border border-primary/20">
          <span className="material-symbols-outlined text-sm">verified</span>
          <span className="text-[10px] font-black uppercase tracking-[0.2em]">Lo que ves es lo que compras</span>
        </div>
        <h1 className="text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white leading-tight">Garantía de Estado e Información de Fallas</h1>
        <p className="text-slate-500 dark:text-slate-400 text-xl max-w-3xl mx-auto font-medium">
          En Autovzla, el precio es libre, pero la verdad es obligatoria. Redefinimos la confianza en la compra-venta de vehículos usados.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <section className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-10 border-b border-slate-50 dark:border-slate-800 flex items-center gap-6">
              <div className="size-16 rounded-3xl bg-primary/10 flex items-center justify-center text-primary border border-primary/10">
                <span className="material-symbols-outlined text-4xl">currency_exchange</span>
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight">Precio de Libre Mercado</h2>
                <p className="text-slate-400 font-semibold">Transparencia sobre quién pone el valor.</p>
              </div>
            </div>
            <div className="p-10">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="space-y-6">
                  <p className="text-slate-500 dark:text-slate-400 text-base leading-relaxed font-medium">
                    El precio de cada vehículo es determinado exclusivamente por el <strong className="text-slate-800 dark:text-white">vendedor</strong>. Respetamos la libertad comercial del mercado venezolano.
                  </p>
                  <div className="bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border-l-4 border-primary">
                    <p className="text-[10px] font-black text-primary uppercase mb-1 tracking-widest">Nuestro Rol:</p>
                    <p className="text-xs text-slate-500 font-bold leading-relaxed">No fijamos precios, pero certificamos que el estado mecánico justifique (o no) la inversión que vas a realizar.</p>
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-950 p-8 rounded-[2rem] text-center border-2 border-dashed border-slate-100 dark:border-slate-800">
                  <span className="material-symbols-outlined text-5xl text-primary mb-4">person_search</span>
                  <h4 className="text-lg font-black dark:text-white">Decisión del Comprador</h4>
                  <p className="text-sm text-slate-500 font-semibold mt-3 leading-relaxed">Tú decides si el precio es justo basándote en nuestro reporte detallado de fallas.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-10 border-b border-slate-50 dark:border-slate-800 flex items-center gap-6">
              <div className="size-16 rounded-3xl bg-slate-800 flex items-center justify-center text-white shadow-xl shadow-slate-800/20">
                <span className="material-symbols-outlined text-4xl">fact_check</span>
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight">Sello de Verificación de Estado</h2>
                <p className="text-slate-400 font-semibold">Cómo eliminamos los vicios ocultos.</p>
              </div>
            </div>
            <div className="p-10 space-y-12">
              <p className="text-lg text-slate-500 dark:text-slate-400 font-medium max-w-2xl leading-relaxed">Nuestros peritos realizan una inspección de +150 puntos críticos para asegurar que no existan sorpresas desagradables después de la compra.</p>
              
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { icon: 'car_repair', title: 'Escaneo Motor y Caja', desc: 'Detección de códigos de error borrados y estado real de compresión.' },
                  { icon: 'imagesearch_roller', title: 'Estructura y Pintura', desc: 'Uso de medidores de espesor para detectar choques ocultos o reparaciones con masilla.' },
                  { icon: 'visibility_off', title: 'Vicios Ocultos', desc: 'Identificamos fugas "lavadas", botes de aceite críticos y ruidos de suspensión.' }
                ].map((item, idx) => (
                  <div key={idx} className="p-6 bg-slate-50 dark:bg-slate-950 rounded-3xl border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <span className="material-symbols-outlined text-primary text-3xl mb-4">{item.icon}</span>
                    <h3 className="text-sm font-black dark:text-white mb-3">{item.title}</h3>
                    <p className="text-[11px] text-slate-400 font-bold leading-relaxed uppercase tracking-wider">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-50 dark:border-slate-800 pt-10">
                <h3 className="text-sm font-black text-slate-900 dark:text-white mb-8 flex items-center gap-3 uppercase tracking-[0.2em]">
                  <span className="material-symbols-outlined text-warning text-2xl">warning</span> Política de Fallas Declaradas
                </h3>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="flex gap-6">
                    <div className="size-14 shrink-0 rounded-[1.25rem] bg-danger/10 flex items-center justify-center text-danger border border-danger/10">
                      <span className="material-symbols-outlined text-3xl">close</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-black dark:text-white mb-2 uppercase tracking-widest">Fallas Críticas</h4>
                      <p className="text-xs text-slate-500 font-bold leading-relaxed">Vehículos con daños estructurales o motor fundido no reciben el sello y son retirados.</p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="size-14 shrink-0 rounded-[1.25rem] bg-warning/10 flex items-center justify-center text-warning border border-warning/10">
                      <span className="material-symbols-outlined text-3xl">priority_high</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-black dark:text-white mb-2 uppercase tracking-widest">Fallas Menores</h4>
                      <p className="text-xs text-slate-500 font-bold leading-relaxed">Detalles estéticos o mantenimientos pendientes se reportan con fotos reales.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-8">
          <div className="bg-slate-800 rounded-[2.5rem] p-10 text-white relative overflow-hidden border border-primary/20 shadow-2xl">
            <div className="absolute -right-16 -top-16 opacity-10">
              <span className="material-symbols-outlined text-[200px]">security_update_good</span>
            </div>
            <div className="relative z-10 space-y-8">
              <div className="inline-block p-5 bg-white/10 rounded-[1.5rem] mb-2 backdrop-blur-md">
                <span className="material-symbols-outlined text-6xl text-primary">search_check</span>
              </div>
              <h3 className="text-3xl font-black leading-tight tracking-tight">Sin Mentiras, Sin Trucos</h3>
              <p className="text-base text-slate-400 leading-relaxed font-semibold">
                Nuestro compromiso es que el reporte de estado sea un reflejo exacto de la realidad mecánica del auto.
              </p>
              <div className="pt-6">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-primary">verified</span>
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-primary">Estado Certificado</span>
                </div>
                <button className="w-full bg-primary text-white py-5 rounded-2xl font-black shadow-2xl shadow-primary/30 hover:brightness-110 active:scale-95 transition-all text-sm uppercase tracking-widest">
                  Ver Reporte Ejemplo
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
            <h4 className="font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3 uppercase text-xs tracking-widest">
              <span className="material-symbols-outlined text-primary text-2xl">psychology</span> Consejo Autovzla
            </h4>
            <p className="text-xs text-slate-500 font-bold leading-relaxed mb-6">
              Un precio bajo puede esconder "vicios ocultos" costosos. No te dejes llevar por la emoción; lee siempre el reporte técnico antes de agendar una cita.
            </p>
            <div className="h-px bg-slate-50 dark:bg-slate-800 mb-6"></div>
            <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Transparencia Total</p>
          </div>
        </aside>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        {[
          { icon: 'camera_indoor', title: 'Galería de Desperfectos', desc: 'Fotografiamos cada rayón, abolladura o pieza desgastada para que no haya sorpresas al ver el auto en persona.' },
          { icon: 'speed', title: 'Veracidad de Kilometraje', desc: 'Validamos el kilometraje mediante escaneo de módulos y revisión de historial para detectar alteraciones.' },
          { icon: 'history', title: 'Historial de Mantenimiento', desc: 'Recopilamos facturas y registros de servicios para certificar cómo ha sido tratado el vehículo.' }
        ].map((item, idx) => (
          <div key={idx} className="p-8 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all">
            <span className="material-symbols-outlined text-primary text-4xl mb-6">{item.icon}</span>
            <h5 className="font-black text-base text-slate-900 dark:text-white mb-3">{item.title}</h5>
            <p className="text-xs text-slate-500 font-bold leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
