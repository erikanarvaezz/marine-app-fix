import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Toast from '../common/Toast';
import './Login.css';

export default function Login({ onSwitchToRegister, onLogin }) {
    const [showPassword, setShowPassword] = useState(false);
    const [toast, setToast] = useState(null);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.email || !formData.password) {
            showToast('Por favor completa todos los campos', 'error');
            return;
        }

        if (!formData.email.includes('@')) {
            showToast('Por favor ingresa un correo válido', 'error');
            return;
        }

        console.log('Login:', formData);
        showToast('¡Bienvenido al Océano! 🌊', 'success');

        setTimeout(() => {
            onLogin(formData);
        }, 1000);
    };

    return (
        <div className="login-container">
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            <div className="bubble bubble-1"></div>
            <div className="bubble bubble-2"></div>
            <div className="bubble bubble-3"></div>

            <div className="auth-card">
                <div className="card-overlay"></div>

                <div className="card-content">
                    <h2 className="title">🌊 Iniciar Sesión</h2>

                    <div className="form-container">
                        <div className="input-group">
                            <Mail className="input-icon" />
                            <input
                                type="email"
                                name="email"
                                placeholder="Correo electrónico"
                                value={formData.email}
                                onChange={handleInputChange}
                                className="input-field"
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
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="password-toggle"
                            >
                                {showPassword ? <EyeOff className="icon-small" /> : <Eye className="icon-small" />}
                            </button>
                        </div>

                        <button onClick={handleSubmit} className="submit-button">
                            Iniciar Sesión
                        </button>
                    </div>

                    <div className="switch-view">
                        <button onClick={onSwitchToRegister} className="switch-link">
                            ¿No tienes cuenta? Regístrate aquí
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}