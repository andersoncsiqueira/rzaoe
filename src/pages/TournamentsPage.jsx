import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trophy, Users, Calendar, Award } from 'lucide-react';
import { tournamentService } from '../services/firebase';
import './TournamentsPage.css';

const TournamentsPage = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data for demonstration
  const mockTournaments = [
    {
      id: '1',
      name: 'Campeonato de Verão 2025',
      format: 'Mata-Mata',
      status: 'Em Andamento',
      players: 16,
      startDate: '2025-02-01'
    },
    {
      id: '2',
      name: 'Liga dos Clãs de Inverno',
      format: 'Fase de Grupos',
      status: 'Finalizado',
      players: 24,
      startDate: '2024-12-15'
    },
    {
      id: '3',
      name: 'Desafio Rápido de 1v1',
      format: 'Mata-Mata',
      status: 'Pendente',
      players: 8,
      startDate: '2025-03-01'
    }
  ];

  useEffect(() => {
    const loadTournaments = async () => {
      try {
        // Try to load from Firebase, fallback to mock data
        const data = await tournamentService.getAll();
        setTournaments(data.length > 0 ? data : mockTournaments);
      } catch (error) {
        console.error('Error loading tournaments, using mock data:', error);
        setTournaments(mockTournaments);
      } finally {
        setLoading(false);
      }
    };

    loadTournaments();
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Em Andamento':
        return <Trophy size={20} />;
      case 'Finalizado':
        return <Award size={20} />;
      case 'Pendente':
        return <Calendar size={20} />;
      default:
        return <Trophy size={20} />;
    }
  };

  if (loading) {
    return (
      <div className="tournaments-page">
        <div className="loading-spinner">
          <Trophy size={48} className="spin" />
          <p>Carregando campeonatos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tournaments-page">
      <div className="page-header">
        <div className="header-content">
          <h1 className="page-title">
            <Trophy size={36} />
            Meus Campeonatos de Age
          </h1>
          <Link to="/create-tournament" className="btn btn-primary">
            <Plus size={20} />
            Criar Novo Campeonato
          </Link>
        </div>
      </div>

      <div className="tournaments-grid">
        {tournaments.length === 0 ? (
          <div className="empty-state">
            <Trophy size={64} />
            <h3>Nenhum campeonato encontrado</h3>
            <p>Crie seu primeiro campeonato para começar!</p>
            <Link to="/create-tournament" className="btn btn-primary">
              <Plus size={20} />
              Criar Campeonato
            </Link>
          </div>
        ) : (
          tournaments.map((tournament) => (
            <div key={tournament.id} className="tournament-card">
              <div className="card-header">
                <div className="tournament-status">
                  {getStatusIcon(tournament.status)}
                  <span className={`status ${tournament.status.toLowerCase().replace(' ', '-')}`}>
                    {tournament.status}
                  </span>
                </div>
              </div>
              
              <div className="card-body">
                <h3 className="tournament-name">{tournament.name}</h3>
                
                <div className="tournament-details">
                  <div className="detail-item">
                    <strong>Formato:</strong>
                    <span>{tournament.format}</span>
                  </div>
                  
                  <div className="detail-item">
                    <Users size={16} />
                    <span>{tournament.players} jogadores</span>
                  </div>
                  
                  <div className="detail-item">
                    <Calendar size={16} />
                    <span>{new Date(tournament.startDate).toLocaleDateString('pt-BR')}</span>
                  </div>
                </div>
              </div>
              
              <div className="card-actions">
                <Link 
                  to={`/ranking/${tournament.id}`} 
                  className="btn btn-secondary btn-sm"
                >
                  Ver Ranking
                </Link>
                <button className="btn btn-outline btn-sm">
                  Editar
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TournamentsPage;