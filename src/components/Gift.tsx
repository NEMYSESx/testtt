import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import './Gift.css';

interface GiftProps {
    onNext: () => void;
}

const Gift: React.FC<GiftProps> = ({ onNext }) => {
    const [isOpen, setIsOpen] = useState(false);

    const images = [
        "WhatsApp Image 2026-02-18 at 10.02.43 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.43 PM (2).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.43 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.44 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.44 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.45 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.45 PM (2).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.45 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.46 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.46 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.47 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.47 PM (2).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.47 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.48 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.48 PM (2).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.48 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.49 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.49 PM (2).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.49 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.50 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.50 PM (2).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.50 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.51 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.51 PM (2).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.51 PM (3).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.51 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.52 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.52 PM (2).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.52 PM.jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.53 PM (1).jpeg",
        "WhatsApp Image 2026-02-18 at 10.02.53 PM.jpeg"
    ];

    const handleOpen = () => {
        if (!isOpen) {
            setIsOpen(true);
            confetti({
                particleCount: 150,
                spread: 100,
                origin: { y: 0.6 }
            });
        }
    };

    return (
        <div className="gift-container">
            {!isOpen ? (
                <div className="gift-box" onClick={handleOpen}>
                    <div className="lid"></div>
                    <div className="box"></div>
                    <div className="ribbon-vertical"></div>
                    <div className="ribbon-horizontal"></div>
                    <div className="text-instruction">Click to Open!</div>
                </div>
            ) : (
                <div className="gift-content">
                    <h1>Here's your special gift!</h1>
                    <h1 className="age-header">Happy 18! SEND NUDES</h1>
                    <div className="gift-message">
                        <p>Wishing you the happiest of birthdays!</p>
                        <p>May this year bring you endless joy and laughter.</p>
                    </div>

                    <div className="photo-gallery">
                        {images.map((img, index) => (
                            <div
                                key={index}
                                className="memory-photo"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <img src={`/${img}`} alt={`Memory ${index + 1}`} />
                            </div>
                        ))}
                    </div>

                    <button className="next-button-gift" onClick={onNext}>
                        Grand Finale &rarr;
                    </button>
                </div>
            )}
        </div>
    );
};

export default Gift;
