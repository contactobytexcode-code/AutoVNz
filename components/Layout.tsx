
import React from 'react';
import { Page } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setPage: (page: Page) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentPage, setPage }) => {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Dynamic Header based on UI variation in images */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 px-6 lg:px-12 py-3 shadow-sm">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => setPage(Page.Home)}
          >
            <div className="text-primary size-8 group-hover:scale-110 transition-transform">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" fill="currentColor"></path>
              </svg>
            </div>
            <h1 className="text-lg font-black tracking-tight text-slate-800 dark:text-white uppercase">Autovzla</h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => setPage(Page.Home)} className={`text-sm font-semibold transition-colors ${currentPage === Page.Home ? 'text-primary' : 'text-slate-600 dark:text-slate-400 hover:text-primary'}`}>Comprar</button>
            <button onClick={() => setPage(Page.PublishVehicle)} className={`text-sm font-semibold transition-colors ${currentPage === Page.PublishVehicle ? 'text-primary' : 'text-slate-600 dark:text-slate-400 hover:text-primary'}`}>Vender</button>
            <button onClick={() => setPage(Page.Guarantee)} className={`text-sm font-semibold transition-colors ${currentPage === Page.Guarantee ? 'text-primary' : 'text-slate-600 dark:text-slate-400 hover:text-primary'}`}>Condición Mecánica</button>
            <button onClick={() => setPage(Page.TechnicalPortal)} className={`text-sm font-semibold transition-colors ${currentPage === Page.TechnicalPortal ? 'text-primary' : 'text-slate-600 dark:text-slate-400 hover:text-primary'}`}>Portal Técnico</button>
          </nav>

          <div className="flex items-center gap-4">
            <button onClick={() => setPage(Page.UserRegistration)} className="text-sm font-bold text-slate-700 dark:text-slate-300 hover:text-primary px-4 py-2">Ingresar</button>
            <button 
              onClick={() => setPage(Page.PublishVehicle)}
              className="bg-primary text-white px-5 py-2 text-sm font-bold rounded-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Publicar Carro
            </button>
            <div className="size-10 rounded-full border border-slate-200 dark:border-slate-700 p-0.5 ml-2">
              <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-full" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAbIsVqZv5TqidUSuRK5kYvmdQ8-0apyoCW1LRwLTyYvbqt1G_wtyuxOG5uurDHo5q-M4aXLgS4hYkgfiWuB-gd2G9yzKgErgWQaoVyM3o-LLgNDXb4r4IJtKNU9xmxigQm8ZeWisY2rW5Lx_O76zzxWfvK49aP3zD1VMfjmixzIrs5iukGYudvheymJLJFH-ht2URUGk7QerrIM7DccSKYjVBY-7oyuTMdUVFENHZyQOaglBhwNBDuABoB82K1THPhuMn5ZGm-9EIU")' }}></div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col bg-background-light dark:bg-background-dark">
        {children}
      </main>

      {/* Footer is only on some pages in the mockups, but common to most */}
      <footer className="bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 py-16 px-6 lg:px-20">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1 flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="text-primary size-7">
                <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M13.8261 17.4264C16.7203 18.1174 20.2244 18.5217 24 18.5217C27.7756 18.5217 31.2797 18.1174 34.1739 17.4264C36.9144 16.7722 39.9967 15.2331 41.3563 14.1648L24.8486 40.6391C24.4571 41.267 23.5429 41.267 23.1514 40.6391L6.64374 14.1648C8.00331 15.2331 11.0856 16.7722 13.8261 17.4264Z" fill="currentColor"></path>
                </svg>
              </div>
              <span className="text-xl font-black uppercase tracking-tight">Autovzla</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-medium">
              El estándar de transparencia para el mercado automotriz en Venezuela. Reportes reales para decisiones inteligentes.
            </p>
          </div>
          <div>
            <h6 className="font-black mb-6 uppercase text-xs tracking-[0.2em]">Explorar</h6>
            <ul className="flex flex-col gap-4 text-sm font-bold text-slate-500">
              <li><button onClick={() => setPage(Page.Home)} className="hover:text-primary">Autos en Estado Óptimo</button></li>
              <li><button onClick={() => setPage(Page.Home)} className="hover:text-primary">Oportunidades con Fallas</button></li>
              <li><button onClick={() => setPage(Page.TechnicalPortal)} className="hover:text-primary">Agendar Inspección</button></li>
            </ul>
          </div>
          <div>
            <h6 className="font-black mb-6 uppercase text-xs tracking-[0.2em]">Transparencia</h6>
            <ul className="flex flex-col gap-4 text-sm font-bold text-slate-500">
              <li><button onClick={() => setPage(Page.Guarantee)} className="hover:text-primary">Muestra de Reporte</button></li>
              <li><button onClick={() => setPage(Page.Guarantee)} className="hover:text-primary">Certificación Mecánica</button></li>
              <li><button onClick={() => setPage(Page.Guarantee)} className="hover:text-primary">Garantía de Veracidad</button></li>
            </ul>
          </div>
          <div>
            <h6 className="font-black mb-6 uppercase text-xs tracking-[0.2em]">Newsletter</h6>
            <div className="flex flex-col gap-3">
              <input 
                className="bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm px-5 py-3 focus:ring-2 focus:ring-primary/50" 
                placeholder="Tu correo electrónico" 
                type="email" 
              />
              <button className="bg-primary text-white py-3 rounded-xl font-black text-xs uppercase tracking-widest shadow-lg shadow-primary/20">Suscribirse</button>
            </div>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto mt-16 pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">
          <p>© 2024 Autovzla - Transparencia de Condición Mecánica.</p>
          <div className="flex gap-8">
            <button className="hover:text-primary">Privacidad</button>
            <button className="hover:text-primary">Términos</button>
            <button className="hover:text-primary">Soporte</button>
          </div>
        </div>
      </footer>
    </div>
  );
};
