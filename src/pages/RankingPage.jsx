import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Trophy, Medal, Award, Crown, ArrowLeft, Users, Target } from 'lucide-react';
import { tournamentService } from '../services/firebase';
import './RankingPage.css';

const RankingPage = () => {
  const { tournamentId } = useParams();
  const [tournament, setTournament] = useState(null);
  const [ranking, setRanking] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock tournament data
  const mockTournaments = {
    '1': {
      id: '1',
      name: 'Campeonato de Verão 2025',
      format: 'Mata-Mata',
      status: 'Em Andamento'
    },
    '2': {
      id: '2',
      name: 'Liga dos Clãs de Inverno',
      format: 'Fase de Grupos',
      status: 'Finalizado'
    },
    '3': {
      id: '3',
      name: 'Desafio Rápido de 1v1',
      format: 'Mata-Mata',
      status: 'Pendente'
    }
  };

  // Mock ranking data
  const mockRankings = {
    '1': [
      { position: 1, player: 'AlexTheConqueror', points: 18, victories: 6, defeats: 0, winRate: 100 },
      { position: 2, player: 'CaesarEmpire', points: 15, victories: 5, defeats: 1, winRate: 83 },
      { position: 3, player: 'VikingWarrior', points: 12, victories: 4, defeats: 2, winRate: 67 },
      { position: 4, player: 'SamuraiMaster', points: 9, victories: 3, defeats: 3, winRate: 50 },
      { position: 5, player: 'KnightTemplar', points: 6, victories: 2, defeats: 4, winRate: 33 },
      { position: 6, player: 'AztecWarrior', points: 3, victories: 1, defeats: 5, winRate: 17 },
      { position: 7, player: 'MongolRider', points: 0, victories: 0, defeats: 6, winRate: 0 }
    ],
    '2': [
      { position: 1, player: 'SamuraiMaster', points: 22, victories: 8, defeats: 1, winRate: 89 },
      { position: 2, player: 'VikingWarrior', points: 19, victories: 7, defeats: 2, winRate: 78 },
      { position: 3, player: 'CaesarEmpire', points: 16, victories: 6, defeats: 3, winRate: 67 },
      { position: 4, player: 'AlexTheConqueror', points: 13, victories: 5, defeats: 4, winRate: 56 },
      { position: 5, player: 'KnightTemplar', points: 10, victories: 4, defeats: 5, winRate: 44 }
    ],
    '3': [
      { position: 1, player: 'VikingWarrior', points: 6, victories: 2, defeats: 0, winRate: 100 },
      { position: 2, player: 'AlexTheConqueror', points: 3, victories: 1, defeats: 1, winRate: 50 },
      { position: 3, player: 'CaesarEmpire', points: 0, victories: 0, defeats: 2, winRate: 0 }
    ]
  };

  useEffect(() => {
    const loadTournamentAndRanking = async () => {
      try {
        // Try to load from Firebase, fallback to mock data
        let tournamentData = await tournamentService.getById(tournamentId);
        
        if (!tournamentData) {
          tournamentData = mockTournaments[tournamentId];
        }
        
        if (!tournamentData) {
          setTournament(null);
          setRanking([]);
          setLoading(false);
          return;
        }
        
        setTournament(tournamentData);
        
        // For now, use mock ranking data
        const rankingData = mockRankings[tournamentId] || [];
        setRanking(rankingData);
        
      } catch (error) {
        console.error('Error loading tournament data:', error);
        // Use mock data on error
        const tournamentData = mockTournaments[tournamentId];
        setTournament(tournamentData || null);
        setRanking(mockRankings[tournamentId] || []);
      } finally {
        setLoading(false);
      }
    };

    if (tournamentId) {
      loadTournamentAndRanking();
    }
  }, [tournamentId]);

  const getPositionIcon = (position) => {
    switch (position) {
      case 1:
        return <Crown size={24} className="gold" />;
      case 2:
        return <Medal size={24} className="silver" />;
      case 3:
        return <Award size={24} className="bronze" />;
      default:
        return <span className="position-number">{position}</span>;
    }
  };

  const getWinRateColor = (winRate) => {
    if (winRate >= 80) return 'excellent';
    if (winRate >= 60) return 'good';
    if (winRate >= 40) return 'average';
    return 'poor';
  };

  if (loading) {
    return (
      <div className="ranking-page">
        <div className="loading-spinner">
          <Trophy size={48} className="spin" />
          <p>Carregando ranking...</p>
        </div>
      </div>
    );
  }

  if (!tournament) {
    return (
      <div className="ranking-page">
        <div className="not-found">
          <Trophy size={64} />
          <h2>Campeonato não encontrado</h2>
          <p>O campeonato solicitado não existe ou não está disponível.</p>
          <Link to="/tournaments" className="btn btn-primary">
            <ArrowLeft size={20} />
            Voltar aos Campeonatos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ranking-page">
      <div className="page-header">
        <Link to="/tournaments" className="back-button">
          <ArrowLeft size={20} />
          Voltar
        </Link>
        
        <div className="tournament-info">
          <h1 className="page-title">
            <Trophy size={36} />
            Ranking do Campeonato
          </h1>
          <h2 className="tournament-name">{tournament.name}</h2>
          <div className="tournament-meta">
            <span className="format">{tournament.format}</span>
            <span className={`status ${tournament.status.toLowerCase().replace(' ', '-')}`}>
              {tournament.status}
            </span>
          </div>
        </div>
      </div>

      {ranking.length === 0 ? (
        <div className="empty-ranking">
          <Users size={64} />
          <h3>Ranking não disponível</h3>
          <p>Este campeonato ainda não possui dados de ranking.</p>
        </div>
      ) : (
        <div className="ranking-container">
          <div className="ranking-stats">
            <div className="stat-card">
              <Users size={24} />
              <div className="stat-content">
                <span className="stat-number">{ranking.length}</span>
                <span className="stat-label">Jogadores</span>
              </div>
            </div>
            
            <div className="stat-card">
              <Target size={24} />
              <div className="stat-content">
                <span className="stat-number">
                  {ranking.reduce((sum, player) => sum + player.victories, 0)}
                </span>
                <span className="stat-label">Total de Vitórias</span>
              </div>
            </div>
            
            <div className="stat-card">
              <Trophy size={24} />
              <div className="stat-content">
                <span className="stat-number">{ranking[0]?.points || 0}</span>
                <span className="stat-label">Maior Pontuação</span>
              </div>
            </div>
          </div>

          <div className="ranking-table">
            <div className="table-header">
              <div>Posição</div>
              <div>Jogador</div>
              <div>Pontos</div>
              <div>Vitórias</div>
              <div>Derrotas</div>
              <div>Taxa de Vitória</div>
            </div>
            
            {ranking.map((player) => (
              <div key={player.position} className={`table-row ${player.position <= 3 ? 'podium' : ''}`}>
                <div className="position">
                  {getPositionIcon(player.position)}
                </div>
                
                <div className="player-cell">
                  <div className="player-name">{player.player}</div>
                  {player.position === 1 && (
                    <div className="champion-badge">
                      <Crown size={16} />
                      Campeão
                    </div>
                  )}
                </div>
                
                <div className="points">
                  <span className="points-number">{player.points}</span>
                  <span className="points-label">pts</span>
                </div>
                
                <div className="victories">
                  <Trophy size={16} />
                  {player.victories}
                </div>
                
                <div className="defeats">
                  {player.defeats}
                </div>
                
                <div className="win-rate">
                  <div className={`win-rate-bar ${getWinRateColor(player.winRate)}`}>
                    <div 
                      className="win-rate-fill"
                      style={{ width: `${player.winRate}%` }}
                    ></div>
                    <span className="win-rate-text">{player.winRate}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RankingPage;