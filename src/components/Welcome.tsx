import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import './Welcome.css';

interface WelcomeProps {
    onNext: () => void;
}

const Welcome: React.FC<WelcomeProps> = ({ onNext }) => {
    const [showMessage, setShowMessage] = useState(false);

    const handleClick = () => {
        setShowMessage(true);
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.6 }
        });
    };

    return (
        <div className={`welcome-container ${showMessage ? 'bright' : ''}`}>
            {!showMessage ? (
                <button className="welcome-button" onClick={handleClick}>
                    Click Me
                </button>
            ) : (
                <div className="message-container">
                    <h1 className="pop-up-message">
                        hiiiiiiiii twinnnnnnnnnnnnnnnnn <br />
                        its your birthday <br />
                        lets celebrate
                    </h1>
                    <button className="continue-button" onClick={onNext}>
                        Let's Go! &rarr;
                    </button>
                </div>
            )}
        </div>
    );
};

export default Welcome;
