import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trophy, Users, Calendar, Settings } from 'lucide-react';
import { tournamentService } from '../services/firebase';
import './CreateTournamentPage.css';

const CreateTournamentPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    format: 'Mata-Mata',
    players: 8,
    startDate: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const formatOptions = [
    { value: 'Mata-Mata', label: 'Mata-Mata', description: 'Eliminação direta' },
    { value: 'Pontos Corridos', label: 'Pontos Corridos', description: 'Todos contra todos' },
    { value: 'Fase de Grupos', label: 'Fase de Grupos', description: 'Grupos + eliminatórias' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome do campeonato é obrigatório';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'Data de início é obrigatória';
    } else {
      const selectedDate = new Date(formData.startDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.startDate = 'Data deve ser futura';
      }
    }

    if (formData.players < 2) {
      newErrors.players = 'Mínimo de 2 jogadores';
    } else if (formData.players > 64) {
      newErrors.players = 'Máximo de 64 jogadores';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    try {
      const tournament = {
        ...formData,
        players: parseInt(formData.players),
        status: 'Pendente',
        createdAt: new Date().toISOString()
      };

      await tournamentService.create(tournament);
      
      // Show success message and redirect
      alert('Campeonato criado com sucesso!');
      navigate('/tournaments');
    } catch (error) {
      console.error('Error creating tournament:', error);
      alert('Erro ao criar campeonato. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-tournament-page">
      <div className="page-header">
        <h1 className="page-title">
          <Plus size={36} />
          Criar Novo Campeonato
        </h1>
        <p className="page-subtitle">
          Configure seu campeonato de Age of Empires
        </p>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="tournament-form">
          <div className="form-section">
            <h2 className="section-title">
              <Settings size={24} />
              Configurações Básicas
            </h2>

            <div className="form-group">
              <label htmlFor="name">
                <Trophy size={18} />
                Nome do Campeonato
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Ex: Campeonato de Primavera 2025"
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="format">
                <Settings size={18} />
                Tipo de Formato
              </label>
              <select
                id="format"
                name="format"
                value={formData.format}
                onChange={handleInputChange}
                className={errors.format ? 'error' : ''}
              >
                {formatOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label} - {option.description}
                  </option>
                ))}
              </select>
              {errors.format && <span className="error-message">{errors.format}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="players">
                  <Users size={18} />
                  Número de Jogadores
                </label>
                <input
                  type="number"
                  id="players"
                  name="players"
                  value={formData.players}
                  onChange={handleInputChange}
                  min="2"
                  max="64"
                  className={errors.players ? 'error' : ''}
                />
                {errors.players && <span className="error-message">{errors.players}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="startDate">
                  <Calendar size={18} />
                  Data de Início
                </label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className={errors.startDate ? 'error' : ''}
                />
                {errors.startDate && <span className="error-message">{errors.startDate}</span>}
              </div>
            </div>
          </div>

          <div className="form-preview">
            <h3>Preview do Campeonato</h3>
            <div className="preview-card">
              <div className="preview-header">
                <Trophy size={24} />
                <span className="status pendente">Pendente</span>
              </div>
              <h4>{formData.name || 'Nome do Campeonato'}</h4>
              <div className="preview-details">
                <div><strong>Formato:</strong> {formData.format}</div>
                <div><strong>Jogadores:</strong> {formData.players}</div>
                <div><strong>Início:</strong> {formData.startDate ? new Date(formData.startDate).toLocaleDateString('pt-BR') : 'Data não definida'}</div>
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/tournaments')}
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="spinner"></div>
                  Salvando...
                </>
              ) : (
                <>
                  <Trophy size={20} />
                  Salvar Campeonato
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTournamentPage;