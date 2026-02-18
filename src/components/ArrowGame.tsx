import React, { useEffect, useRef, useState } from 'react';
import './ArrowGame.css';

interface ArrowGameProps {
    onNext?: () => void;
}

declare global {
    interface Window {
        TweenMax: any;
        MorphSVGPlugin: any;
        Elastic: any;
        Linear: any;
        Back: any;
    }
}

const ArrowGame: React.FC<ArrowGameProps> = ({ onNext }) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const arrowsGroupRef = useRef<SVGGElement>(null);
    const [hits, setHits] = useState(0);

    useEffect(() => {
        if (!window.TweenMax || !window.MorphSVGPlugin) {
            console.error("GSAP libraries not loaded");
            return;
        }

        const svg = svgRef.current;
        if (!svg) return;

        const arrows = arrowsGroupRef.current;
        let cursor = svg.createSVGPoint();
        let randomAngle = 0;

        let target = { x: 900, y: 249.5 }; // center of target
        let lineSegment = { // target intersection line segment
            x1: 875, y1: 280, x2: 925, y2: 220
        };
        let pivot = { x: 100, y: 250 }; // bow rotation point

        const getMouseSVG = (e: MouseEvent) => {
            cursor.x = e.clientX;
            cursor.y = e.clientY;
            return cursor.matrixTransform(svg.getScreenCTM()!.inverse());
        };

        const getIntersection = (segment1: any, segment2: any) => {
            var dx1 = segment1.x2 - segment1.x1;
            var dy1 = segment1.y2 - segment1.y1;
            var dx2 = segment2.x2 - segment2.x1;
            var dy2 = segment2.y2 - segment2.y1;
            var cx = segment1.x1 - segment2.x1;
            var cy = segment1.y1 - segment2.y1;
            var denominator = dy2 * dx1 - dx2 * dy1;
            if (denominator === 0) {
                return null;
            }
            var ua = (dx2 * cy - dy2 * cx) / denominator;
            var ub = (dx1 * cy - dy1 * cx) / denominator;
            return {
                x: segment1.x1 + ua * dx1,
                y: segment1.y1 + ua * dy1,
                segment1: ua >= 0 && ua <= 1,
                segment2: ub >= 0 && ub <= 1
            };
        };

        const aim = (e: MouseEvent) => {
            var point = getMouseSVG(e);
            point.x = Math.min(point.x, pivot.x - 7);
            point.y = Math.max(point.y, pivot.y + 7);
            var dx = point.x - pivot.x;
            var dy = point.y - pivot.y;
            var angle = Math.atan2(dy, dx) + randomAngle;
            var bowAngle = angle - Math.PI;
            var distance = Math.min(Math.sqrt(dx * dx + dy * dy), 50);
            var scale = Math.min(Math.max(distance / 30, 1), 2);

            window.TweenMax.to("#bow", 0.3, {
                scaleX: scale,
                rotation: bowAngle + "rad",
                transformOrigin: "right center"
            });

            // arrowX unused in original logic? logic seems primarily visual update
            // var arrowX = Math.min(pivot.x - (1 / scale) * distance, 88);

            window.TweenMax.to(".arrow-angle", 0.3, {
                rotation: bowAngle + "rad",
                svgOrigin: "100 250"
            });
            window.TweenMax.to(".arrow-angle use", 0.3, {
                x: -distance
            });
            window.TweenMax.to("#bow polyline", 0.3, {
                attr: {
                    points: "88,200 " + Math.min(pivot.x - (1 / scale) * distance, 88) + ",250 88,300"
                }
            });

            var radius = distance * 9;
            var offset = {
                x: Math.cos(bowAngle) * radius,
                y: Math.sin(bowAngle) * radius
            };
            var arcWidth = offset.x * 3;

            window.TweenMax.to("#arc", 0.3, {
                attr: {
                    d: "M100,250c" + offset.x + "," + offset.y + "," + (arcWidth - offset.x) + "," + (offset.y + 50) + "," + arcWidth + ",50"
                },
                autoAlpha: distance / 60
            });
        };

        const loose = () => {
            window.removeEventListener("mousemove", aim);
            window.removeEventListener("mouseup", loose);

            window.TweenMax.to("#bow", 0.4, {
                scaleX: 1,
                transformOrigin: "right center",
                ease: window.Elastic.easeOut
            });
            window.TweenMax.to("#bow polyline", 0.4, {
                attr: { points: "88,200 88,250 88,300" },
                ease: window.Elastic.easeOut
            });

            var newArrow = document.createElementNS("http://www.w3.org/2000/svg", "use");
            newArrow.setAttributeNS("http://www.w3.org/1999/xlink", "href", "#arrow");
            arrows?.appendChild(newArrow);

            var path = window.MorphSVGPlugin.pathDataToBezier("#arc");

            window.TweenMax.to([newArrow], 0.5, {
                force3D: true,
                bezier: {
                    type: "cubic",
                    values: path,
                    autoRotate: ["x", "y", "rotation"]
                },
                onUpdate: hitTest,
                onUpdateParams: ["{self}"],
                onComplete: onMiss,
                ease: window.Linear.easeNone
            });

            window.TweenMax.to("#arc", 0.3, { opacity: 0 });
            window.TweenMax.set(".arrow-angle use", { opacity: 0 });
        };

        const hitTest = (tween: any) => {
            var arrow = tween.target[0];
            var transform = arrow._gsTransform;
            var radians = (transform.rotation * Math.PI) / 180;
            var arrowSegment = {
                x1: transform.x,
                y1: transform.y,
                x2: Math.cos(radians) * 60 + transform.x,
                y2: Math.sin(radians) * 60 + transform.y
            };

            var intersection = getIntersection(arrowSegment, lineSegment);
            if (intersection && intersection.segment1 && intersection.segment2) {
                tween.pause();
                var dx = intersection.x - target.x;
                var dy = intersection.y - target.y;
                var distance = Math.sqrt(dx * dx + dy * dy);
                var selector = ".hit";
                if (distance < 7) {
                    selector = ".loveyou";
                }
                showMessage(selector);

                // Check win condition
                if (selector === ".loveyou" || distance < 20) {
                    setHits(h => h + 1);
                }
            }
        };

        const onMiss = () => {
            showMessage(".missyou");
        };

        const showMessage = (selector: string) => {
            window.TweenMax.killTweensOf(selector);
            window.TweenMax.killChildTweensOf(selector);
            window.TweenMax.set(selector, { autoAlpha: 1 });

            if (selector === '.loveyou' || selector === '.missyou') {
                window.TweenMax.fromTo(selector, 1,
                    { scale: 0, transformOrigin: "center" },
                    { scale: 1, ease: window.Elastic.easeOut }
                );
                // Keep it visible longer or indefinitely? Let's hide it after a bit like the others
                window.TweenMax.to(selector, 0.3, { delay: 4, autoAlpha: 0 });
            } else {
                window.TweenMax.staggerFromTo(selector + " path", 0.5,
                    { rotation: -5, scale: 0, transformOrigin: "center" },
                    { scale: 1, ease: window.Back.easeOut }, 0.05
                );
                window.TweenMax.staggerTo(selector + " path", 0.3,
                    { delay: 2, rotation: 20, scale: 0, ease: window.Back.easeIn }, 0.03
                );
            }
        };

        const draw = (e: MouseEvent) => {
            randomAngle = Math.random() * Math.PI * 0.03 - 0.015;
            window.TweenMax.to(".arrow-angle use", 0.3, { opacity: 1 });
            window.addEventListener("mousemove", aim);
            window.addEventListener("mouseup", loose);
            aim(e);
        };

        window.addEventListener("mousedown", draw);
        // Initial aim
        // aim({ clientX: 320, clientY: 300 } as MouseEvent); 

        return () => {
            window.removeEventListener("mousedown", draw);
            window.removeEventListener("mousemove", aim);
            window.removeEventListener("mouseup", loose);
        };
    }, []);

    return (
        <div className="arrow-game-container">
            <svg ref={svgRef} id="game" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 400" overflow="visible">
                <linearGradient id="ArcGradient">
                    <stop offset="0" stopColor="#fff" stopOpacity=".2" />
                    <stop offset="50%" stopColor="#fff" stopOpacity="0" />
                </linearGradient>
                <path id="arc" fill="none" stroke="url(#ArcGradient)" strokeWidth="4" d="M100,250c250-400,550-400,800,0" pointerEvents="none" />
                <defs>
                    <g id="arrow">
                        <line x2="60" fill="none" stroke="#888" strokeWidth="2" />
                        <polygon fill="#888" points="64 0 58 2 56 0 58 -2" />
                        <polygon fill="#88ce02" points="2 -3 -4 -3 -1 0 -4 3 2 3 5 0" />
                    </g>
                </defs>
                <g id="target">
                    <path fill="#FFF" d="M924.2,274.2c-21.5,21.5-45.9,19.9-52,3.2c-4.4-12.1,2.4-29.2,14.2-41c11.8-11.8,29-18.6,41-14.2 C944.1,228.3,945.7,252.8,924.2,274.2z" />
                    <path fill="#F4531C" d="M915.8,265.8c-14.1,14.1-30.8,14.6-36,4.1c-4.1-8.3,0.5-21.3,9.7-30.5s22.2-13.8,30.5-9.7 C930.4,235,929.9,251.7,915.8,265.8z" />
                    <path fill="#FFF" d="M908.9,258.9c-8,8-17.9,9.2-21.6,3.5c-3.2-4.9-0.5-13.4,5.6-19.5c6.1-6.1,14.6-8.8,19.5-5.6 C918.1,241,916.9,250.9,908.9,258.9z" />
                    <path fill="#F4531C" d="M903.2,253.2c-2.9,2.9-6.7,3.6-8.3,1.7c-1.5-1.8-0.6-5.4,2-8c2.6-2.6,6.2-3.6,8-2 C906.8,246.5,906.1,250.2,903.2,253.2z" />
                </g>
                <g id="bow" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" pointerEvents="none">
                    <polyline fill="none" stroke="#ddd" strokeLinecap="round" points="88,200 88,250 88,300" />
                    <path fill="none" stroke="#88ce02" strokeWidth="3" strokeLinecap="round" d="M88,300 c0-10.1,12-25.1,12-50s-12-39.9-12-50" />
                </g>
                <g className="arrow-angle"><use x="100" y="250" xlinkHref="#arrow" /></g>
                <clipPath id="mask">
                    <polygon opacity=".5" points="0,0 1500,0 1500,200 970,290 950,240 925,220 875,280 890,295 920,310 0,350" pointerEvents="none" />
                </clipPath>
                <g className="arrows" clipPath="url(#mask)" pointerEvents="none" ref={arrowsGroupRef}></g>
                <g className="missyou" fill="#aaa" opacity="0" transform="translate(500, 250)" textAnchor="middle">
                    <text x="0" y="0" fontSize="50" fontWeight="bold" fontFamily="Lato, sans-serif">You Missed</text>
                </g>
                <g className="loveyou" fill="#F4531C" opacity="0" transform="translate(500, 100)" textAnchor="middle">
                    <text x="0" y="0" fontSize="40" fontWeight="bold" fontFamily="Lato, sans-serif">Yayyy you won the prize</text>
                </g>
                <g className="hit" fill="#ffcc00" opacity="0" transform="translate(180, -80) rotate(12) ">
                    <path d="M383 114L385 195 407 191 406 160 422 155 418 191 436 189 444 112 423 119 422 141 407 146 400 113" />
                    <path d="M449 185L453 113 477 112 464 186" />
                    <path d="M486 113L484 130 506 130 481 188 506 187 520 131 540 135 545 119" />
                    <path d="M526,195l5-20l22,5l-9,16L526,195z M558,164l32-44l-35-9l-19,51L558,164z" />
                </g>
            </svg>
            <div className="instructions">Draw back the arrow to hit the target!</div>

            {hits > 0 && (
                <button className="next-button-game" onClick={onNext}>
                    Victory! Continue &rarr;
                </button>
            )}
        </div>
    );
};

export default ArrowGame;
