
import React, { useState, useEffect } from 'react';
import { Page } from './types';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { TechnicalPortal } from './pages/TechnicalPortal';
import { PublishVehicle } from './pages/PublishVehicle';
import { VehicleDetail } from './pages/VehicleDetail';
import { UserRegistration } from './pages/UserRegistration';
import { Guarantee } from './pages/Guarantee';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <Home onVehicleClick={() => setCurrentPage(Page.VehicleDetail)} setPage={setCurrentPage} />;
      case Page.TechnicalPortal:
        return <TechnicalPortal />;
      case Page.PublishVehicle:
        return <PublishVehicle />;
      case Page.VehicleDetail:
        return <VehicleDetail />;
      case Page.UserRegistration:
        return <UserRegistration />;
      case Page.Guarantee:
        return <Guarantee />;
      default:
        return <Home onVehicleClick={() => setCurrentPage(Page.VehicleDetail)} setPage={setCurrentPage} />;
    }
  };

  return (
    <Layout currentPage={currentPage} setPage={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
};

export default App;
