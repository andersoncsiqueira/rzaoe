import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import TournamentsPage from './pages/TournamentsPage';
import CreateTournamentPage from './pages/CreateTournamentPage';
import AdminPage from './pages/AdminPage';
import RankingPage from './pages/RankingPage';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tournaments" element={<TournamentsPage />} />
            <Route path="/create-tournament" element={<CreateTournamentPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/ranking/:tournamentId" element={<RankingPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;