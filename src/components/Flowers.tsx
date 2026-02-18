import React, { useEffect } from 'react';
import './Flowers.css';

interface FlowersProps {
    onNext: () => void;
}

const Flowers: React.FC<FlowersProps> = ({ onNext }) => {

    return (
        <div className="flowers-container">
            <div className="night"></div>
            <div className="flowers">
                {[1, 2, 3].map((i) => (
                    <div key={i} className={`flower flower--${i}`}>
                        <div className={`flower__leafs flower__leafs--${i}`}>
                            <div className="flower__leaf flower__leaf--1"></div>
                            <div className="flower__leaf flower__leaf--2"></div>
                            <div className="flower__leaf flower__leaf--3"></div>
                            <div className="flower__leaf flower__leaf--4"></div>
                            <div className="flower__white-circle"></div>

                            {[...Array(8)].map((_, idx) => (
                                <div key={idx} className={`flower__light flower__light--${idx + 1}`}></div>
                            ))}
                        </div>
                        <div className="flower__line">
                            {[...Array(6)].map((_, idx) => (
                                <div key={idx} className={`flower__line__leaf flower__line__leaf--${idx + 1}`}></div>
                            ))}
                        </div>
                    </div>
                ))}

                {/* Flower 4 (copy of structure) - The original HTML had a 4th flower using leaf--3 styles */}
                <div className="flower flower--4">
                    <div className="flower__leafs flower__leafs--3">
                        <div className="flower__leaf flower__leaf--1"></div>
                        <div className="flower__leaf flower__leaf--2"></div>
                        <div className="flower__leaf flower__leaf--3"></div>
                        <div className="flower__leaf flower__leaf--4"></div>
                        <div className="flower__white-circle"></div>

                        {[...Array(8)].map((_, idx) => (
                            <div key={idx} className={`flower__light flower__light--${idx + 1}`}></div>
                        ))}
                    </div>
                    <div className="flower__line">
                        <div className="flower__line__leaf flower__line__leaf--1"></div>
                        <div className="flower__line__leaf flower__line__leaf--2"></div>
                        <div className="flower__line__leaf flower__line__leaf--3"></div>
                        <div className="flower__line__leaf flower__line__leaf--4"></div>
                    </div>
                </div>


                <div className="grow-ans" style={{ "--d": "1.2s" } as any}>
                    <div className="flower__g-long">
                        <div className="flower__g-long__top"></div>
                        <div className="flower__g-long__bottom"></div>
                    </div>
                </div>

                <div className="growing-grass">
                    <div className="flower__grass flower__grass--1">
                        <div className="flower__grass--top"></div>
                        <div className="flower__grass--bottom"></div>
                        {[...Array(8)].map((_, idx) => (
                            <div key={idx} className={`flower__grass__leaf flower__grass__leaf--${idx + 1}`}></div>
                        ))}
                        <div className="flower__grass__overlay"></div>
                    </div>
                </div>

                <div className="growing-grass">
                    <div className="flower__grass flower__grass--2">
                        <div className="flower__grass--top"></div>
                        <div className="flower__grass--bottom"></div>
                        {[...Array(8)].map((_, idx) => (
                            <div key={idx} className={`flower__grass__leaf flower__grass__leaf--${idx + 1}`}></div>
                        ))}
                        <div className="flower__grass__overlay"></div>
                    </div>
                </div>

                <div className="grow-ans" style={{ "--d": "2.4s" } as any}>
                    <div className="flower__g-right flower__g-right--1">
                        <div className="leaf"></div>
                    </div>
                </div>

                <div className="grow-ans" style={{ "--d": "2.8s" } as any}>
                    <div className="flower__g-right flower__g-right--2">
                        <div className="leaf"></div>
                    </div>
                </div>

                <div className="grow-ans" style={{ "--d": "2.8s" } as any}>
                    <div className="flower__g-front">
                        {[...Array(8)].map((_, idx) => (
                            <div key={idx} className={`flower__g-front__leaf-wrapper flower__g-front__leaf-wrapper--${idx + 1}`}>
                                <div className="flower__g-front__leaf"></div>
                            </div>
                        ))}
                        <div className="flower__g-front__line"></div>
                    </div>
                </div>

                <div className="grow-ans" style={{ "--d": "3.2s" } as any}>
                    <div className="flower__g-fr">
                        <div className="leaf"></div>
                        {[...Array(8)].map((_, idx) => (
                            <div key={idx} className={`flower__g-fr__leaf flower__g-fr__leaf--${idx + 1}`}></div>
                        ))}
                    </div>
                </div>

                {[...Array(8)].map((_, i) => (
                    <div key={i} className={`long-g long-g--${i}`}>
                        {[...Array(4)].map((_, j) => (
                            <div key={j} className="grow-ans" style={{ "--d": `${3 + i * 0.2 + j * 0.2}s` } as any}>
                                <div className={`leaf leaf--${j}`}></div>
                            </div>
                        ))}
                    </div>
                ))}

            </div>

            <div className="bubbles">
                {[...Array(20)].map((_, idx) => (
                    <div key={idx} className="bubble">
                        <svg className="heart" viewBox="0 0 32 32">
                            <title>heart22</title>
                            <path d="M23.6 2c-3.363 0-6.258 2.736-7.599 5.594-1.342-2.858-4.237-5.594-7.601-5.594-4.637 0-8.4 3.764-8.4 8.401 0 9.433 9.516 11.906 16.001 21.232 6.13-9.268 15.999-12.1 15.999-21.232 0-4.637-3.763-8.401-8.4-8.401z"></path>
                        </svg>
                    </div>
                ))}
            </div>

            <button className="next-button-flowers" onClick={onNext}>
                It's game time, play game and win gift &rarr;
            </button>
        </div>
    );
};

export default Flowers;
