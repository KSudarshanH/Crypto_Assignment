import { useState } from 'react';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Aim from './pages/Aim';
import Theory from './pages/Theory';
import Objective from './pages/Objective';
import Procedure from './pages/Procedure';
import Simulation from './pages/Simulation';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'aim':
        return <Aim />;
      case 'theory':
        return <Theory />;
      case 'objective':
        return <Objective />;
      case 'procedure':
        return <Procedure />;
      case 'simulation':
        return <Simulation />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="page-transition">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;
