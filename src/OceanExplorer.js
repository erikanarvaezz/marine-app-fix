import React from 'react';

const OceanExplorer = ({ currentUser, isDarkMode }) => {
    const modeClass = isDarkMode ? 'dark-mode' : 'light-mode';
    return (
        <div className={modeClass} style={{ padding: '2rem' }}>
            <h1>Explorador del Océano</h1>
            <p>¡Hola, {currentUser?.firstName}! Prepárate para sumergirte en la aventura.</p>
        </div>
    );
};

export default OceanExplorer;
