import React, { useState } from 'react';
import { Users, Search, GraduationCap, Mail, Calendar, Filter } from 'lucide-react';
import './AdminDashboard.css';

export default function AdminDashboard({ isDarkMode, registeredUsers }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterGrado, setFilterGrado] = useState('todos');

    const filteredUsers = registeredUsers.filter(user => {
        const matchesSearch =
            user.nombres.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.apellidos.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesGrado = filterGrado === 'todos' || user.grado === filterGrado;

        return matchesSearch && matchesGrado;
    });

    const gradosUnicos = ['todos', ...new Set(registeredUsers.map(u => u.grado))];

    return (
        <div className={`admin-dashboard ${isDarkMode ? 'dark' : 'light'}`}>
            <div className="dashboard-header">
                <h1 className="dashboard-title">
                    <Users className="title-icon" />
                    Panel de Administración
                </h1>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon students">
                            <Users size={32} />
                        </div>
                        <div className="stat-info">
                            <p className="stat-label">Total Estudiantes</p>
                            <p className="stat-value">{registeredUsers.length}</p>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon grades">
                            <GraduationCap size={32} />
                        </div>
                        <div className="stat-info">
                            <p className="stat-label">Grados Diferentes</p>
                            <p className="stat-value">{gradosUnicos.length - 1}</p>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon active">
                            <Mail size={32} />
                        </div>
                        <div className="stat-info">
                            <p className="stat-label">Registros Hoy</p>
                            <p className="stat-value">
                                {registeredUsers.filter(u => u.registrationDate === new Date().toLocaleDateString()).length}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="filters-section">
                <div className="search-box">
                    <Search className="search-icon" />
                    <input
                        type="text"
                        placeholder="Buscar por nombre, apellido o email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />
                </div>

                <div className="filter-box">
                    <Filter className="filter-icon" />
                    <select
                        value={filterGrado}
                        onChange={(e) => setFilterGrado(e.target.value)}
                        className="filter-select"
                    >
                        {gradosUnicos.map(grado => (
                            <option key={grado} value={grado}>
                                {grado === 'todos' ? 'Todos los grados' : `Grado ${grado}`}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="students-section">
                <h2 className="section-title">
                    Estudiantes Registrados ({filteredUsers.length})
                </h2>

                {filteredUsers.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🔍</div>
                        <p className="empty-text">No se encontraron estudiantes</p>
                        <p className="empty-subtext">
                            {searchTerm || filterGrado !== 'todos'
                                ? 'Intenta ajustar los filtros de búsqueda'
                                : 'Aún no hay estudiantes registrados'}
                        </p>
                    </div>
                ) : (
                    <div className="students-grid">
                        {filteredUsers.map((user) => (
                            <div key={user.id} className="student-card">
                                <div className="student-avatar">
                                    {user.nombres.charAt(0)}{user.apellidos.charAt(0)}
                                </div>

                                <div className="student-info">
                                    <h3 className="student-name">
                                        {user.nombres} {user.apellidos}
                                    </h3>

                                    <div className="student-detail">
                                        <GraduationCap size={16} />
                                        <span>Grado {user.grado} - Sección {user.seccion}</span>
                                    </div>

                                    <div className="student-detail">
                                        <Mail size={16} />
                                        <span>{user.email}</span>
                                    </div>

                                    <div className="student-detail">
                                        <Calendar size={16} />
                                        <span>Registrado: {user.registrationDate}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}