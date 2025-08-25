import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sword, Trophy, Users, Home, Plus } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/tournaments', label: 'Campeonatos', icon: Trophy },
    { path: '/create-tournament', label: 'Criar Torneio', icon: Plus },
    { path: '/admin', label: 'Admin', icon: Users },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <Sword className="brand-icon" />
          <span>AoE Raizada</span>
        </Link>
        
        <ul className="navbar-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`navbar-link ${location.pathname === item.path ? 'active' : ''}`}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;