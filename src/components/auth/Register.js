import React, { useState } from 'react';
import { Mail, Lock, User, GraduationCap, Users, Eye, EyeOff } from 'lucide-react';
import './Register.css';

export default function Register({ onSwitchToLogin, onRegister }) {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        nombres: '', apellidos: '', grado: '', seccion: '', email: '', password: ''
    });

    const handleInputChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:3001/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    nombres: formData.nombres,
                    apellidos: formData.apellidos,
                    grado: formData.grado,
                    seccion: formData.seccion,
                    correo: formData.email,
                    contraseña: formData.password
                })
            });
            const data = await res.json();
            if (res.ok) {
                alert('¡Registro exitoso! 🐠');
                setFormData({ nombres: '', apellidos: '', grado: '', seccion: '', email: '', password: '' });
                onRegister(formData);
            } else {
                alert(`Error: ${data.error}`);
            }
        } catch (err) { console.error(err); alert('Error al registrar'); }
    };

    return (
        <div className="register-container">
            <div className="bubble bubble-1"></div>
            <div className="bubble bubble-2"></div>
            <div className="bubble bubble-3"></div>

            <div className="auth-card">
                <div className="card-overlay"></div>

                <div className="card-content">
                    <h2 className="title">🐚 Registro de Explorador</h2>

                    <form className="form-container" onSubmit={handleSubmit}>
                        <div className="grid-container">
                            <div className="input-group">
                                <User className="input-icon" />
                                <input
                                    type="text"
                                    name="nombres"
                                    placeholder="Nombres"
                                    value={formData.nombres}
                                    onChange={handleInputChange}
                                    className="input-field"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <User className="input-icon" />
                                <input
                                    type="text"
                                    name="apellidos"
                                    placeholder="Apellidos"
                                    value={formData.apellidos}
                                    onChange={handleInputChange}
                                    className="input-field"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <GraduationCap className="input-icon" />
                                <input
                                    type="text"
                                    name="grado"
                                    placeholder="Grado"
                                    value={formData.grado}
                                    onChange={handleInputChange}
                                    className="input-field"
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <Users className="input-icon" />
                                <input
                                    type="text"
                                    name="seccion"
                                    placeholder="Sección"
                                    value={formData.seccion}
                                    onChange={handleInputChange}
                                    className="input-field"
                                    required
                                />
                            </div>
                        </div>

                        <div className="input-group">
                            <Mail className="input-icon" />
                            <input
                                type="email"
                                name="email"
                                placeholder="Correo electrónico"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="input-field"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <Lock className="input-icon" />
                            <input
                                type={showPassword ? 'text' : 'password'}
                                name="password"
                                placeholder="Contraseña"
                                value={formData.password}
                                onChange={handleInputChange}
                                className="input-field"
                                required
                            />
                            <button type="button" onClick={() => setShowPassword(!showPassword)} className="password-toggle">
                                {showPassword ? <EyeOff className="icon-small" /> : <Eye className="icon-small" />}
                            </button>
                        </div>

                        <button type="submit" className="submit-button">
                            Registrarse como Explorador
                        </button>
                    </form>

                    <div className="switch-view">
                        <button onClick={onSwitchToLogin} className="switch-link">
                            ¿Ya tienes cuenta? Inicia sesión aquí
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
