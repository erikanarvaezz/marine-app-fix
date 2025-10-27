import React from 'react';
import { Waves, Users, LogOut, Sun, Moon, User } from 'lucide-react';
import './Navigation.css';

export default function Navigation({
    currentUser,
    isAdmin,
    onLogout,
    onNavigateOcean,
    onNavigateAdmin,
    isDarkMode,
    toggleDarkMode
}) {
    return (
        <nav className={`navigation ${isDarkMode ? 'dark' : 'light'}`}>
            <div className="nav-container">
                <div className="nav-logo">
                    <Waves className="logo-icon" />
                    <span className="logo-text">Explorador del Océano</span>
                </div>

                <div className="nav-links">
                    <button onClick={onNavigateOcean} className="nav-link">
                        <Waves size={20} />
                        <span>Explorar Océano</span>
                    </button>

                    {isAdmin && (
                        <button onClick={onNavigateAdmin} className="nav-link">
                            <Users size={20} />
                            <span>Estudiantes</span>
                        </button>
                    )}
                </div>

                <div className="nav-actions">
                    <div className="user-badge">
                        <User size={18} />
                        <span className="user-name">{currentUser.nombres}</span>
                    </div>

                    <button onClick={toggleDarkMode} className="theme-button">
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <button onClick={onLogout} className="logout-button">
                        <LogOut size={20} />
                        <span>Salir</span>
                    </button>
                </div>
            </div>
        </nav>
    );
}