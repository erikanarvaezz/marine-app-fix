import React, { useState } from 'react';
import Register from './components/auth/Register';
import Login from './components/auth/Login';
import OceanExplorer from './components/oceano/OceanEplorer';
import AdminDashboard from './components/admin/AdminDashboard';
import Navigation from './components/navegation/Navigation';
import './App.css';

function App() {
    const [currentView, setCurrentView] = useState('register');
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isAdmin, setIsAdmin] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [registeredUsers, setRegisteredUsers] = useState([]);

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
    };

    const switchToLogin = () => setCurrentView('login');
    const switchToRegister = () => setCurrentView('register');

    const handleRegister = (data) => {
        const newUser = {
            ...data,
            id: Date.now(),
            registrationDate: new Date().toLocaleDateString()
        };
        setRegisteredUsers([...registeredUsers, newUser]);
        // Después de un registro exitoso, llevamos al usuario a la pantalla de login
        setCurrentView('login');
    };

    const handleLogin = (data) => {
        setIsLoggedIn(true);
        setCurrentUser(data);
        if (data.email === 'admin@oceano.com') {
            setIsAdmin(true);
            setCurrentView('admin');
        } else {
            setCurrentView('ocean');
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setCurrentUser(null);
        setIsAdmin(false);
        setCurrentView('register');
    };

    const switchToOcean = () => {
        setCurrentView('ocean');
    };

    const switchToAdmin = () => {
        if (isAdmin) {
            setCurrentView('admin');
        }
    };

    if (!isLoggedIn) {
        return (
            <div className={`App ${isDarkMode ? 'dark-mode' : ''}`}>
                <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900">
                    {currentView === 'register' ? (
                        <Register
                            onSwitchToLogin={switchToLogin}
                            onRegister={handleRegister}
                        />
                    ) : (
                        <Login
                            onSwitchToRegister={switchToRegister}
                            onLogin={handleLogin}
                        />
                    )}
                </div>
            </div>
        );
    }

    const appClass = `App min-h-screen ${isDarkMode ? 'dark-mode bg-gray-900 text-white' : 'bg-gray-50 text-gray-800'}`;

    return (
        <div className={appClass}>
            <Navigation
                currentUser={currentUser}
                isAdmin={isAdmin}
                onLogout={handleLogout}
                onNavigateOcean={switchToOcean}
                onNavigateAdmin={switchToAdmin}
                isDarkMode={isDarkMode}
                toggleDarkMode={toggleDarkMode}
            />
            <main className="p-4 md:p-8">
                {currentView === 'ocean' && (
                    <OceanExplorer isDarkMode={isDarkMode} currentUser={currentUser} />
                )}
                {currentView === 'admin' && isAdmin && (
                    <AdminDashboard
                        isDarkMode={isDarkMode}
                        registeredUsers={registeredUsers}
                    />
                )}
            </main>
        </div>
    );
}

export default App;
