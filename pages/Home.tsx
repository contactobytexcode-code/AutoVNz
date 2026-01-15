
import React from 'react';
import { Page } from '../types';

interface HomeProps {
  onVehicleClick: () => void;
  setPage: (page: Page) => void;
}

export const Home: React.FC<HomeProps> = ({ onVehicleClick, setPage }) => {
  return (
    <div className="flex-1">
      {/* Hero Section */}
      <section className="px-6 lg:px-20 py-10 max-w-[1280px] mx-auto">
        <div className="relative rounded-[2.5rem] overflow-hidden bg-cover bg-center min-h-[580px] flex items-center p-8 lg:p-16 shadow-2xl" 
             style={{ backgroundImage: 'linear-gradient(to right, rgba(15, 33, 35, 0.95) 0%, rgba(15, 33, 35, 0.4) 100%), url("https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1400")' }}>
          <div className="max-w-[700px] flex flex-col gap-8">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 bg-primary text-white text-xs font-black uppercase tracking-[0.2em] rounded-full">Libre Mercado de Confianza</span>
              <h2 className="text-5xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight">
                <span className="text-primary">Transparencia Mecánica</span> Total.
              </h2>
              <p className="text-white/80 text-lg font-medium leading-relaxed max-w-[550px]">
                En Autovzla el vendedor pone el precio, pero nosotros garantizamos la verdad. Reportes honestos de fallas y defectos para una compra sin sorpresas.
              </p>
            </div>
            
            <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl shadow-2xl flex flex-col gap-3">
              <div className="flex items-center bg-slate-50 dark:bg-slate-800 rounded-xl px-5 h-16 border border-transparent focus-within:border-primary/30 transition-all">
                <span className="material-symbols-outlined text-slate-400">search</span>
                <input 
                  className="bg-transparent border-none focus:ring-0 text-lg font-medium w-full px-4 placeholder:text-slate-400" 
                  placeholder="Busca por marca, modelo o fallas específicas..." 
                  type="text" 
                />
                <button className="bg-primary text-white px-8 h-12 rounded-lg font-extrabold text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors">
                  Ver Catálogo
                </button>
              </div>
              <div className="flex flex-wrap gap-2 px-1">
                <button className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-primary/10 px-4 py-2 rounded-lg transition-colors border border-transparent hover:border-primary/20 group">
                  <span className="material-symbols-outlined text-sm text-success">check_circle</span>
                  <span className="text-sm font-bold group-hover:text-primary">Estado Óptimo</span>
                </button>
                <button className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-warning/10 px-4 py-2 rounded-lg transition-colors border border-transparent hover:border-warning/20 group">
                  <span className="material-symbols-outlined text-sm text-warning">report_problem</span>
                  <span className="text-sm font-bold group-hover:text-warning">Fallas Reportadas</span>
                </button>
                <button className="flex items-center gap-2 bg-slate-50 dark:bg-slate-800 hover:bg-primary/10 px-4 py-2 rounded-lg transition-colors group">
                  <span className="material-symbols-outlined text-sm text-primary">history_edu</span>
                  <span className="text-sm font-bold group-hover:text-primary">Reportes de Inspección</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-20 px-6 lg:px-20 max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-black tracking-tight mb-4">Honestidad Mecánica en el Libre Mercado</h3>
          <p className="text-slate-500 text-lg font-medium">No mediamos en el precio, pero sí en la verdad absoluta de cada pieza.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { id: 1, title: '1. Libre Mercado', icon: 'storefront', desc: 'Los vendedores tienen total libertad para establecer sus precios competitivos. Nosotros no controlamos el costo, solo validamos la oferta.' },
            { id: 2, title: '2. Verdad Mecánica', icon: 'fact_check', desc: 'Cada publicación incluye un reporte exhaustivo de 150 puntos. Si tiene un ruido o un detalle estético, estará en el reporte.' },
            { id: 3, title: '3. Honestidad Radical', icon: 'visibility', desc: 'Utilizamos un sistema de semáforo para identificar rápidamente el estado: desde \'Impecable\' hasta \'Fallas Detectadas\'.' },
          ].map(item => (
            <div key={item.id} className="group bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
              <div className="bg-primary/10 text-primary w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl">{item.icon}</span>
              </div>
              <h4 className="text-2xl font-black mb-4">{item.title}</h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Grid of Reports */}
      <section className="py-20 px-6 lg:px-20 max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-primary font-black uppercase tracking-widest text-xs">Inventario Verificado</span>
            <h3 className="text-4xl font-black tracking-tight">Reporte de Fallas y Defectos</h3>
          </div>
          <button className="text-primary font-black text-sm flex items-center gap-2 hover:translate-x-1 transition-transform">
            Ver Reportes Completos <span className="material-symbols-outlined text-lg">east</span>
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: 'Toyota Hilux Adventure 2022', price: '$32,500', status: 'Estado Óptimo', statusColor: 'bg-success', badge: 'Motor Sellado', img: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800', note: 'Sin fallas mecánicas detectadas. Servicios de agencia al día.' },
            { title: 'Honda CR-V LX 2016', price: '$15,800', status: 'Fallas Identificadas', statusColor: 'bg-warning', badge: 'Precio de Ocasión', img: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?auto=format&fit=crop&q=80&w=800', note: 'Requiere cambio de pastillas de freno y detalle de pintura en parachoques trasero.' },
            { title: 'Toyota Camry XLE 2018', price: '$19,500', status: 'Estado Óptimo', statusColor: 'bg-success', badge: 'Garantía Motor', img: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&q=80&w=800', note: 'Componentes mecánicos en perfecto estado. Prueba de compresión aprobada.' }
          ].map((car, idx) => (
            <div key={idx} className="group cursor-pointer" onClick={onVehicleClick}>
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-5 shadow-lg group-hover:shadow-2xl transition-all">
                <img src={car.img} alt={car.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-5 left-5 flex flex-col gap-2">
                  <span className={`${car.statusColor} text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md`}>
                    <span className="material-symbols-outlined text-xs">verified</span> {car.status}
                  </span>
                  <span className="bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider text-primary flex items-center gap-1.5 border border-primary/10">
                    {car.badge}
                  </span>
                </div>
                <div className="absolute bottom-5 right-5 bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-xl text-white font-black text-xl border border-white/10">
                  {car.price} <span className="text-[10px] block text-white/60 font-medium">Libre Mercado</span>
                </div>
              </div>
              <div className="px-2">
                <h5 className="text-xl font-black group-hover:text-primary transition-colors">{car.title}</h5>
                <div className={`mt-4 p-4 ${car.statusColor === 'bg-success' ? 'bg-success/5 border-success/10 text-success' : 'bg-warning/5 border-warning/10 text-warning'} rounded-2xl border`}>
                  <div className="flex items-center gap-2 font-bold text-xs uppercase mb-1">
                    <span className="material-symbols-outlined text-sm">{car.statusColor === 'bg-success' ? 'check_circle' : 'inventory_2'}</span> 
                    {car.statusColor === 'bg-success' ? 'Certificación Mecánica' : 'Reporte de Defectos'}
                  </div>
                  <p className="text-slate-500 text-sm font-medium">{car.note}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-20 max-w-[1280px] mx-auto">
        <div className="bg-primary rounded-[3rem] p-16 text-center flex flex-col items-center gap-8 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
          <h2 className="text-5xl font-black text-white max-w-[750px] leading-tight relative z-10">La transparencia mecánica es la nueva seguridad.</h2>
          <p className="text-white/80 font-bold text-xl max-w-[600px] relative z-10">Deja de adivinar qué compras. Accede a reportes detallados y fotos de cada defecto real.</p>
          <div className="flex flex-col sm:flex-row gap-5 relative z-10 mt-4">
            <button 
              onClick={() => setPage(Page.Guarantee)}
              className="bg-white text-primary px-10 py-5 rounded-2xl font-black text-lg shadow-xl hover:scale-[1.05] transition-all uppercase tracking-wider"
            >
              Ver Reportes Reales
            </button>
            <button 
              onClick={() => setPage(Page.TechnicalPortal)}
              className="bg-transparent border-2 border-white/40 text-white px-10 py-5 rounded-2xl font-black text-lg backdrop-blur-sm hover:bg-white/10 transition-all uppercase tracking-wider"
            >
              Inspeccionar mi Carro
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
