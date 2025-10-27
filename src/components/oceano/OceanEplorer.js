import React, { useState, useEffect } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import './OceanExplorer.css';

const oceanZones = [
    {
        id: 1,
        name: 'Zona Superficial',
        depth: '0-200m',
        description: 'Zona llena de luz donde viven la mayoría de especies marinas',
        color: '#38bdf8',
        animals: [
            { name: 'Pez Payaso', danger: 1, emoji: '🐠', info: 'Vive en anémonas y es muy amigable' },
            { name: 'Tortuga Marina', danger: 1, emoji: '🐢', info: 'Puede vivir hasta 100 años' },
            { name: 'Delfín', danger: 1, emoji: '🐬', info: 'Muy inteligente y sociable' },
            { name: 'Estrella de Mar', danger: 1, emoji: '⭐', info: 'Puede regenerar sus brazos' }
        ]
    },
    {
        id: 2,
        name: 'Zona Crepuscular',
        depth: '200-1000m',
        description: 'Poca luz solar, comienzan a aparecer especies bioluminiscentes',
        color: '#0ea5e9',
        animals: [
            { name: 'Medusa', danger: 3, emoji: '🪼', info: 'Algunas especies son venenosas' },
            { name: 'Calamar', danger: 3, emoji: '🦑', info: 'Puede cambiar de color rápidamente' },
            { name: 'Pez Linterna', danger: 2, emoji: '🐟', info: 'Produce su propia luz' },
            { name: 'Mantarraya', danger: 2, emoji: '🦈', info: 'Es inofensiva si no se molesta' }
        ]
    },
    {
        id: 3,
        name: 'Zona de Medianoche',
        depth: '1000-4000m',
        description: 'Completa oscuridad, alta presión, criaturas extrañas y bioluminiscentes',
        color: '#0284c7',
        animals: [
            { name: 'Pez Abisal', danger: 4, emoji: '🐡', info: 'Tiene dientes enormes y brillantes' },
            { name: 'Pulpo Dumbo', danger: 2, emoji: '🐙', info: 'Parece tener orejas de elefante' },
            { name: 'Calamar Gigante', danger: 5, emoji: '🦑', info: 'Puede medir hasta 13 metros' },
            { name: 'Tiburón Duende', danger: 5, emoji: '🦈', info: 'Tiene mandíbulas extensibles' }
        ]
    },
    {
        id: 4,
        name: 'Zona Abisal',
        depth: '4000-6000m',
        description: 'Frío extremo, presión aplastante, los depredadores más peligrosos',
        color: '#075985',
        animals: [
            { name: 'Rape Abisal', danger: 6, emoji: '🐟', info: 'La hembra tiene una luz para atraer presas' },
            { name: 'Pez Víbora', danger: 6, emoji: '🐍', info: 'Dientes como agujas que brillan' },
            { name: 'Tiburón Anguila', danger: 7, emoji: '🦈', info: 'Uno de los más antiguos del océano' }
        ]
    },
    {
        id: 5,
        name: 'Fosa de las Marianas',
        depth: '6000-11000m',
        description: '¡El lugar más profundo y peligroso del océano!',
        color: '#0c4a6e',
        animals: [
            { name: 'Pez Caracol Abisal', danger: 8, emoji: '🐌', info: 'Sobrevive a presiones extremas' },
            { name: 'Anfípodo Gigante', danger: 7, emoji: '🦐', info: 'Del tamaño de tu mano' },
            { name: 'Pez piedra', danger: 5, emoji: '🪨', info: 'uno de los peces más venenosos del mundo, se camufla en el fondo.' },
            { name: 'Pez Globo', danger: 10, emoji: '🐡', info: 'No ataca, pero su veneno (tetrodotoxina) es extremadamente peligroso si se ingiere o se manipula mal.' }
        ]
    }
];

export default function OceanExplorer({ isDarkMode, currentUser }) {
    const [scrollPosition, setScrollPosition] = useState(0);
    const [selectedAnimal, setSelectedAnimal] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
            setScrollPosition(window.scrollY);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const currentDepth = Math.min(Math.floor(scrollPosition / 200), 11000);

    return (
        <div className={`ocean-explorer ${isDarkMode ? 'dark' : 'light'}`}>
            <div className="depth-indicator">
                <div className="depth-text">
                    📊 Profundidad: {currentDepth}m
                </div>
                <div className="user-info">
                    🧙‍♂️ {currentUser.nombres}
                </div>
            </div>

            <div className="ocean-header">
                <h1 className="main-title"> Descubre El Oceano</h1>
                <p className="subtitle">Desplázate hacia abajo para explorar las profundidades del mar</p>
                <ChevronDown className="scroll-icon" />
            </div>

            {oceanZones.map((zone) => (
                <div
                    key={zone.id}
                    className="ocean-zone"
                    style={{ backgroundColor: zone.color }}
                >
                    <div className="zone-content">
                        <h2 className="zone-title">{zone.name}</h2>
                        <p className="zone-depth">{zone.depth}</p>
                        <p className="zone-description">{zone.description}</p>

                        <div className="animals-grid">
                            {zone.animals.map((animal, idx) => (
                                <div
                                    key={idx}
                                    className="animal-card"
                                    onClick={() => setSelectedAnimal(animal)}
                                    style={{ animationDelay: `${idx * 0.2}s` }}
                                >
                                    <div className="animal-emoji">{animal.emoji}</div>
                                    <h3 className="animal-name">{animal.name}</h3>
                                    <div className="danger-level">
                                        {'⚠️'.repeat(Math.min(animal.danger, 5))}
                                    </div>
                                    <button className="info-button">
                                        <Info size={16} /> Ver más
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bubbles">
                        <div className="bubble-float" style={{ left: '10%', animationDuration: '4s' }}>○</div>
                        <div className="bubble-float" style={{ left: '30%', animationDuration: '5s' }}>○</div>
                        <div className="bubble-float" style={{ left: '50%', animationDuration: '6s' }}>○</div>
                        <div className="bubble-float" style={{ left: '70%', animationDuration: '4.5s' }}>○</div>
                        <div className="bubble-float" style={{ left: '90%', animationDuration: '5.5s' }}>○</div>
                    </div>
                </div>
            ))}

            {selectedAnimal && (
                <div className="modal-overlay" onClick={() => setSelectedAnimal(null)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="close-button" onClick={() => setSelectedAnimal(null)}>✕</button>
                        <div className="modal-emoji">{selectedAnimal.emoji}</div>
                        <h2 className="modal-title">{selectedAnimal.name}</h2>
                        <p className="modal-info">{selectedAnimal.info}</p>
                        <div className="modal-danger">
                            <strong>Nivel de Peligro:</strong>
                            <div className="danger-bars">
                                {Array.from({ length: 10 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className={`danger-bar ${i < selectedAnimal.danger ? 'active' : ''}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}