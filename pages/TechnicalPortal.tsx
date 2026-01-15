
import React from 'react';

export const TechnicalPortal: React.FC = () => {
  return (
    <div className="flex flex-1">
      {/* Sidebar for this specific view */}
      <aside className="w-72 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hidden lg:flex flex-col sticky top-[65px] h-[calc(100vh-65px)]">
        <div className="p-6 flex flex-col gap-8 h-full">
          <div className="flex items-center gap-3">
            <div className="bg-primary/10 p-2 rounded-xl">
              <span className="material-symbols-outlined text-primary">verified_user</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-slate-800 dark:text-white text-sm font-bold leading-tight">Ing. Ricardo Méndez</h1>
              <p className="text-slate-400 text-xs font-medium">ID: #MECH-88210</p>
            </div>
          </div>
          
          <nav className="flex flex-col gap-1.5 grow">
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-800 text-white shadow-md transition-all text-left">
              <span className="material-symbols-outlined">settings_input_component</span>
              <p className="text-sm font-semibold">Motor y Transmisión</p>
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-slate-500 text-left">
              <span className="material-symbols-outlined">directions_car</span>
              <p className="text-sm font-medium">Suspensión y Dirección</p>
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-slate-500 text-left">
              <span className="material-symbols-outlined">bolt</span>
              <p className="text-sm font-medium">Electrónica y Luces</p>
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-slate-500 text-left">
              <span className="material-symbols-outlined">checkroom</span>
              <p className="text-sm font-medium">Exterior e Interior</p>
            </button>
            <div className="border-t border-slate-100 dark:border-slate-800 mt-4 pt-4">
              <button className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-slate-500 w-full text-left">
                <span className="material-symbols-outlined">description</span>
                <p className="text-sm font-medium">Resumen Final</p>
              </button>
            </div>
          </nav>
          
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800">
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Progreso Total</span>
                <span className="text-xs font-bold text-slate-800 dark:text-white">45%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full transition-all duration-500" style={{ width: '45%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 p-8 bg-slate-50 dark:bg-slate-950 overflow-y-auto">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-primary/10 text-primary w-fit">MODO: INSPECCIÓN TÉCNICA</span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white leading-none tracking-tight">Informe de Inspección</h2>
              <div className="flex items-center gap-4 text-slate-500 text-sm mt-1">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">directions_car</span> Toyota Hilux 2022</span>
                <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                <span className="flex items-center gap-1 font-mono uppercase font-bold tracking-widest text-slate-800 dark:text-white">Placa: AB123CD</span>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 h-11 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold shadow-sm hover:bg-slate-50 transition-all">
              <span className="material-symbols-outlined text-sm">save</span> Guardar Borrador
            </button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200"></div>
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">1. Motor y Transmisión</h3>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card: Oil Level */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow group">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col gap-1">
                  <h4 className="font-bold text-slate-800 dark:text-white">Nivel de Aceite</h4>
                  <p className="text-xs text-slate-400 font-medium">Verificar viscosidad y volumen</p>
                </div>
                <span className="material-symbols-outlined text-success">oil_barrel</span>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-success text-white text-xs font-bold shadow-lg shadow-success/20">
                  <span className="material-symbols-outlined text-sm">check_circle</span> Óptimo
                </button>
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-bold hover:bg-danger/10 hover:text-danger">
                  <span className="material-symbols-outlined text-sm">warning</span> Fallas
                </button>
              </div>
            </div>

            {/* Card: Timing Belt (Expanded) */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border-2 border-danger/30 col-span-1 md:col-span-2 flex flex-col gap-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex gap-4 items-center">
                  <div className="bg-danger/10 p-3 rounded-xl">
                    <span className="material-symbols-outlined text-danger">history_toggle_off</span>
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-bold text-slate-800 dark:text-white">Correa de Tiempo</h4>
                    <p className="text-xs text-slate-400 font-medium">Inspección visual de desgaste y grietas</p>
                  </div>
                </div>
                <div className="flex bg-slate-50 dark:bg-slate-950 p-1 rounded-xl">
                  <button className="w-24 md:w-32 py-2 rounded-lg text-slate-400 text-xs font-bold">Óptimo</button>
                  <button className="w-24 md:w-32 py-2 rounded-lg bg-danger text-white text-xs font-bold shadow-md shadow-danger/20">Con Fallas</button>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Descripción del Defecto</label>
                  <textarea 
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm p-3 focus:ring-1 focus:ring-danger outline-none h-24" 
                    placeholder="Escriba los detalles de la falla encontrada..."
                  ></textarea>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Evidencia Fotográfica</label>
                  <div className="flex-1 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex flex-col items-center justify-center p-4 bg-slate-50 dark:bg-slate-950 cursor-pointer hover:border-primary transition-all">
                    <span className="material-symbols-outlined text-slate-400 mb-1">add_a_photo</span>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Subir Imagen</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Other cards */}
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col gap-1">
                  <h4 className="font-bold text-slate-800 dark:text-white">Fluido de Transmisión</h4>
                  <p className="text-xs text-slate-400 font-medium">Estado del ATF / Aceite de caja</p>
                </div>
                <span className="material-symbols-outlined text-primary">precision_manufacturing</span>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-bold">Óptimo</button>
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-bold">Fallas</button>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div className="flex flex-col gap-1">
                  <h4 className="font-bold text-slate-800 dark:text-white">Sistema de Enfriamiento</h4>
                  <p className="text-xs text-slate-400 font-medium">Fugas en radiador o mangueras</p>
                </div>
                <span className="material-symbols-outlined text-primary">ac_unit</span>
              </div>
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-bold">Óptimo</button>
                <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-bold">Fallas</button>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
            <h4 className="text-lg font-bold mb-4 flex items-center gap-2"><span className="material-symbols-outlined text-primary">edit_note</span> Observaciones Generales</h4>
            <textarea 
              className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4 text-sm h-32 focus:ring-1 focus:ring-primary outline-none" 
              placeholder="Ingrese comentarios adicionales sobre el desempeño del motor y la transmisión..."
            ></textarea>
          </div>

          <div className="mt-12 mb-20 flex flex-col md:flex-row justify-between items-center p-8 bg-slate-800 rounded-[2rem] text-white">
            <div className="flex flex-col gap-2 max-w-sm">
              <h4 className="font-bold uppercase tracking-widest text-xs">Certificación Técnica</h4>
              <p className="text-xs text-slate-400">Al finalizar, este informe será verificado por el sistema Autovzla para garantizar la transparencia de la venta.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                 <h2 className="text-3xl font-serif italic text-slate-300">RicMendez</h2>
              </div>
              <button className="text-xs font-bold underline opacity-50 hover:opacity-100 transition-opacity">Limpiar Firma</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
