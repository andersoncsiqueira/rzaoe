import React, { useState, useEffect } from 'react';
import { Users, Plus, Trash2, Edit, UserCheck, Award } from 'lucide-react';
import { playerService } from '../services/firebase';
import './AdminPage.css';

const AdminPage = () => {
  const [players, setPlayers] = useState([]);
  const [newPlayerName, setNewPlayerName] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState(null);

  // Mock data for demonstration
  const mockPlayers = [
    { id: '1', name: 'AlexTheConqueror', createdAt: '2024-01-15', tournaments: 5, wins: 12 },
    { id: '2', name: 'CaesarEmpire', createdAt: '2024-02-01', tournaments: 3, wins: 8 },
    { id: '3', name: 'VikingWarrior', createdAt: '2024-02-10', tournaments: 2, wins: 5 },
    { id: '4', name: 'SamuraiMaster', createdAt: '2024-02-15', tournaments: 4, wins: 15 }
  ];

  useEffect(() => {
    const loadPlayers = async () => {
      try {
        // Try to load from Firebase, fallback to mock data
        const data = await playerService.getAll();
        setPlayers(data.length > 0 ? data : mockPlayers);
      } catch (error) {
        console.error('Error loading players, using mock data:', error);
        setPlayers(mockPlayers);
      } finally {
        setLoading(false);
      }
    };

    loadPlayers();
  }, []);

  const handleAddPlayer = async (e) => {
    e.preventDefault();
    
    if (!newPlayerName.trim()) {
      alert('Por favor, insira um nome para o jogador');
      return;
    }

    if (players.some(player => player.name.toLowerCase() === newPlayerName.trim().toLowerCase())) {
      alert('Já existe um jogador com esse nome');
      return;
    }

    setSubmitting(true);
    
    try {
      const newPlayer = {
        name: newPlayerName.trim(),
        tournaments: 0,
        wins: 0
      };

      const createdPlayer = await playerService.create(newPlayer);
      setPlayers(prev => [...prev, createdPlayer]);
      setNewPlayerName('');
      alert('Jogador adicionado com sucesso!');
    } catch (error) {
      console.error('Error creating player:', error);
      // For demo purposes, add to local state even if Firebase fails
      const newPlayer = {
        id: Date.now().toString(),
        name: newPlayerName.trim(),
        tournaments: 0,
        wins: 0,
        createdAt: new Date().toISOString()
      };
      setPlayers(prev => [...prev, newPlayer]);
      setNewPlayerName('');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeletePlayer = async (playerId, playerName) => {
    if (!window.confirm(`Tem certeza que deseja excluir o jogador "${playerName}"?`)) {
      return;
    }

    try {
      await playerService.delete(playerId);
      setPlayers(prev => prev.filter(player => player.id !== playerId));
      alert('Jogador excluído com sucesso!');
    } catch (error) {
      console.error('Error deleting player:', error);
      // For demo purposes, remove from local state even if Firebase fails
      setPlayers(prev => prev.filter(player => player.id !== playerId));
    }
  };

  const handleEditPlayer = (player) => {
    setEditingPlayer({ ...player });
  };

  const handleUpdatePlayer = async (e) => {
    e.preventDefault();
    
    if (!editingPlayer.name.trim()) {
      alert('Nome do jogador não pode estar vazio');
      return;
    }

    try {
      const updates = {
        name: editingPlayer.name.trim(),
        tournaments: parseInt(editingPlayer.tournaments) || 0,
        wins: parseInt(editingPlayer.wins) || 0
      };

      await playerService.update(editingPlayer.id, updates);
      setPlayers(prev => prev.map(player => 
        player.id === editingPlayer.id ? { ...player, ...updates } : player
      ));
      setEditingPlayer(null);
      alert('Jogador atualizado com sucesso!');
    } catch (error) {
      console.error('Error updating player:', error);
      // For demo purposes, update local state even if Firebase fails
      setPlayers(prev => prev.map(player => 
        player.id === editingPlayer.id ? { ...player, ...editingPlayer } : player
      ));
      setEditingPlayer(null);
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <div className="loading-spinner">
          <Users size={48} className="spin" />
          <p>Carregando dados...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1 className="page-title">
          <Users size={36} />
          Área de Administração
        </h1>
        <p className="page-subtitle">
          Gerencie jogadores e configurações do sistema
        </p>
      </div>

      <div className="admin-content">
        <div className="add-player-section">
          <div className="section-card">
            <h2 className="section-title">
              <Plus size={24} />
              Adicionar Novo Jogador
            </h2>
            
            <form onSubmit={handleAddPlayer} className="add-player-form">
              <div className="form-group">
                <label htmlFor="playerName">
                  <UserCheck size={18} />
                  Nome do Jogador
                </label>
                <div className="input-group">
                  <input
                    type="text"
                    id="playerName"
                    value={newPlayerName}
                    onChange={(e) => setNewPlayerName(e.target.value)}
                    placeholder="Ex: AlexTheConqueror"
                    disabled={submitting}
                  />
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={submitting || !newPlayerName.trim()}
                  >
                    {submitting ? (
                      <>
                        <div className="spinner"></div>
                        Adicionando...
                      </>
                    ) : (
                      <>
                        <Plus size={18} />
                        Adicionar
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="players-section">
          <div className="section-card">
            <h2 className="section-title">
              <Users size={24} />
              Jogadores Registrados ({players.length})
            </h2>

            {players.length === 0 ? (
              <div className="empty-state">
                <Users size={64} />
                <h3>Nenhum jogador registrado</h3>
                <p>Adicione o primeiro jogador para começar!</p>
              </div>
            ) : (
              <div className="players-table">
                <div className="table-header">
                  <div>Jogador</div>
                  <div>Campeonatos</div>
                  <div>Vitórias</div>
                  <div>Membro desde</div>
                  <div>Ações</div>
                </div>
                
                {players.map(player => (
                  <div key={player.id} className="table-row">
                    <div className="player-info">
                      <UserCheck size={20} />
                      <span className="player-name">{player.name}</span>
                    </div>
                    <div className="stat">
                      <span className="stat-number">{player.tournaments || 0}</span>
                      <span className="stat-label">torneios</span>
                    </div>
                    <div className="stat">
                      <Award size={16} />
                      <span className="stat-number">{player.wins || 0}</span>
                    </div>
                    <div className="date">
                      {new Date(player.createdAt).toLocaleDateString('pt-BR')}
                    </div>
                    <div className="actions">
                      <button
                        onClick={() => handleEditPlayer(player)}
                        className="btn-icon btn-edit"
                        title="Editar jogador"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDeletePlayer(player.id, player.name)}
                        className="btn-icon btn-delete"
                        title="Excluir jogador"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Player Modal */}
      {editingPlayer && (
        <div className="modal-overlay">
          <div className="modal">
            <h3 className="modal-title">Editar Jogador</h3>
            <form onSubmit={handleUpdatePlayer}>
              <div className="form-group">
                <label>Nome do Jogador</label>
                <input
                  type="text"
                  value={editingPlayer.name}
                  onChange={(e) => setEditingPlayer(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Campeonatos</label>
                  <input
                    type="number"
                    min="0"
                    value={editingPlayer.tournaments}
                    onChange={(e) => setEditingPlayer(prev => ({ ...prev, tournaments: e.target.value }))}
                  />
                </div>
                <div className="form-group">
                  <label>Vitórias</label>
                  <input
                    type="number"
                    min="0"
                    value={editingPlayer.wins}
                    onChange={(e) => setEditingPlayer(prev => ({ ...prev, wins: e.target.value }))}
                  />
                </div>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setEditingPlayer(null)} className="btn btn-outline">
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Salvar Alterações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;