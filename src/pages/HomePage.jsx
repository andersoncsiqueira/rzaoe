import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Users, Swords, Crown } from 'lucide-react';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <div className="hero-content">
          <Crown className="hero-icon" size={80} />
          <h1 className="hero-title">Age of Empires Da Raizada</h1>
          <p className="hero-subtitle">
           Aqui estão os jogadores de Age of Empires mais raiz de todo o low elo do mundo, acompanhe as disputas mais acirradas e divertidas do AOE2.  
          </p>
          
          <div className="hero-actions">
            <Link to="/tournaments" className="btn btn-primary">
              <Trophy size={20} />
              Ver Campeonatos
            </Link>
            <Link to="/admin" className="btn btn-secondary">
              <Users size={20} />
              Área Admin
            </Link>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="features-title">Funcionalidades</h2>
        <div className="features-grid">
          <div className="feature-card">
            <Trophy className="feature-icon" size={48} />
            <h3>Campeonatos</h3>
            <p>Crie e gerencie campeonatos com diferentes formatos: mata-mata, pontos corridos e fase de grupos.</p>
          </div>
          
          <div className="feature-card">
            <Swords className="feature-icon" size={48} />
            <h3>Ranking Geral</h3>
            <p>Acompanhe o desempenho dos jogadores com rankings dinâmicos e estatísticas detalhadas.</p>
          </div>
          
          <div className="feature-card">
            <Users className="feature-icon" size={48} />
            <h3>Administração</h3>
            <p>Adicione jogadores, configure torneios e mantenha tudo organizado em uma interface intuitiva.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;