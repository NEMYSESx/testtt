import React, { useEffect, useRef } from 'react';
import './Fireworks.css';

interface FireworksProps {
    onReset?: () => void;
}

const Fireworks: React.FC<FireworksProps> = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const c = canvas.getContext('2d');
        if (!c) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        let mouse = {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
        };

        let isMouseDown = false;

        const onMouseMove = (event: MouseEvent) => {
            mouse.x = event.clientX;
            mouse.y = event.clientY;
        };

        const onMouseDown = () => { isMouseDown = true; };
        const onMouseUp = () => { isMouseDown = false; };

        const onTouchStart = () => { isMouseDown = true; };
        const onTouchEnd = () => { isMouseDown = false; };
        const onTouchMove = (event: TouchEvent) => {
            // Stop scrolling
            // event.preventDefault(); // can cause issues with recent chrome passive listeners
            mouse.x = event.touches[0].pageX;
            mouse.y = event.touches[0].pageY;
        };

        const resize = () => {
            canvas.height = window.innerHeight;
            canvas.width = window.innerWidth;
        };

        window.addEventListener("mousemove", onMouseMove);
        window.addEventListener("resize", resize);
        window.addEventListener("mousedown", onMouseDown);
        window.addEventListener("mouseup", onMouseUp);
        canvas.addEventListener("touchstart", onTouchStart);
        canvas.addEventListener("touchmove", onTouchMove);
        canvas.addEventListener("touchend", onTouchEnd);

        // --- Animation Logic ---

        // Cannon Object
        class Cannon {
            x: number;
            y: number;
            width: number;
            height: number;
            angle: number;
            color: string;

            constructor(x: number, y: number, width: number, height: number, color: string) {
                this.x = x;
                this.y = y;
                this.width = width;
                this.height = height;
                this.angle = 0;
                this.color = color;
            }

            update() {
                let desiredAngle = Math.atan2(mouse.y - this.y, mouse.x - this.x);
                this.angle = desiredAngle;
                this.draw();
            }

            draw() {
                if (!c) return;
                c.save();
                c.translate(this.x, this.y);
                c.rotate(this.angle);
                c.beginPath();
                c.fillStyle = this.color;
                c.shadowColor = this.color;
                c.shadowBlur = 3;
                c.shadowOffsetX = 0;
                c.shadowOffsetY = 0;
                c.fillRect(0, -this.height / 2, this.width, this.height);
                c.closePath();
                c.restore();
            }
        }

        // Cannonball Object
        class Cannonball {
            x: number;
            y: number;
            dx: number;
            dy: number;
            radius: number;
            color: string;
            source: Cannon;
            timeToLive: number;

            constructor(x: number, y: number, dx: number, dy: number, radius: number, color: string, cannon: Cannon) {
                this.x = x;
                this.y = y;
                this.dx = dx;
                this.dy = -dy;
                this.radius = radius;
                this.color = color;
                this.source = cannon;
                this.timeToLive = canvas!.height / (canvas!.height + 800);

                this.init();
            }

            init() {
                this.x = Math.cos(this.source.angle) * this.source.width;
                this.y = Math.sin(this.source.angle) * this.source.width;
                this.x = this.x + (canvas!.width / 2);
                this.y = this.y + (canvas!.height);
                if (mouse.x - canvas!.width / 2 < 0) {
                    this.dx = -this.dx;
                }
                this.dy = Math.sin(this.source.angle) * 8;
                this.dx = Math.cos(this.source.angle) * 8;
            }

            update() {
                if (this.y + this.radius + this.dy > canvas!.height) {
                    this.dy = -this.dy;
                } else {
                    this.dy += gravity;
                }
                this.x += this.dx;
                this.y += this.dy;
                this.draw();
                this.timeToLive -= 0.01;
            }

            draw() {
                if (!c) return;
                c.save();
                c.beginPath();
                c.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
                c.shadowColor = this.color;
                c.shadowBlur = 5;
                c.shadowOffsetX = 0;
                c.shadowOffsetY = 0;
                c.fillStyle = this.color;
                c.fill();
                c.closePath();
                c.restore();
            }
        }

        // Particle Object
        class Particle {
            x: number;
            y: number;
            dx: number;
            dy: number;
            radius: number;
            color: string;
            timeToLive: number;

            constructor(x: number, y: number, dx: number, dy: number, radius: number, color: string) {
                this.x = x;
                this.y = y;
                this.dx = dx;
                this.dy = -dy;
                this.radius = radius;
                this.color = color;
                this.timeToLive = 1;
            }

            update() {
                if (this.y + this.radius + this.dy > canvas!.height) {
                    this.dy = -this.dy;
                }
                if (this.x + this.radius + this.dx > canvas!.width || this.x - this.radius + this.dx < 0) {
                    this.dx = -this.dx;
                }
                this.x += this.dx;
                this.y += this.dy;
                this.draw();
                this.timeToLive -= 0.01;
            }

            draw() {
                if (!c) return;
                c.save();
                c.beginPath();
                c.arc(this.x, this.y, 2, 0, Math.PI * 2, false);
                c.shadowColor = this.color;
                c.shadowBlur = 10;
                c.shadowOffsetX = 0;
                c.shadowOffsetY = 0;
                c.fillStyle = this.color;
                c.fill();
                c.closePath();
                c.restore();
            }
        }

        // Explosion Object
        class Explosion {
            particles: Particle[];
            source: Cannonball;

            constructor(cannonball: Cannonball, particleColors: string[]) {
                this.particles = [];
                this.source = cannonball;
                this.init(particleColors);
            }

            init(particleColors: string[]) {
                for (let i = 0; i < 10; i++) {
                    let dx = (Math.random() * 6) - 3;
                    let dy = (Math.random() * 6) - 3;
                    let randomColorIndex = Math.floor(Math.random() * particleColors.length);
                    let randomParticleColor = particleColors[randomColorIndex];
                    this.particles.push(new Particle(this.source.x, this.source.y, dx, dy, 1, randomParticleColor));
                }
            }

            update() {
                for (let i = 0; i < this.particles.length; i++) {
                    this.particles[i].update();
                    if (this.particles[i].timeToLive < 0) {
                        this.particles.splice(i, 1);
                    }
                }
            }
        }

        // Config
        let gravity = 0.08;
        let cannon: Cannon;
        let cannonballs: Cannonball[] = [];
        let explosions: Explosion[] = [];

        // Colors
        const colors = [
            { cannonballColor: "#fff", particleColors: ["#ff4747", "#00ceed", "#fff", "#ff00a6"] },
            { cannonballColor: "#fff", particleColors: ["#ff4747", "#00ceed", "#fff", "#ff00a6"] }, // Duplicated for frequency
        ];

        // Initialize
        cannon = new Cannon(canvas.width / 2, canvas.height, 40, 20, "white");

        let timer = 0;

        // Animation Loop
        let animId: number;
        const animate = () => {
            animId = requestAnimationFrame(animate);

            // Background
            c.fillStyle = "rgba(18, 18, 18, 0.2)";
            c.fillRect(0, 0, canvas.width, canvas.height);

            cannon.update();

            // Cannonballs
            for (let i = 0; i < cannonballs.length; i++) {
                cannonballs[i].update();
                if (cannonballs[i].timeToLive <= 0) {
                    // Explode
                    explosions.push(new Explosion(cannonballs[i], colors[0].particleColors)); // Using simple colors for now
                    cannonballs.splice(i, 1);
                }
            }

            // Explosions
            for (let j = 0; j < explosions.length; j++) {
                explosions[j].update();
                if (explosions[j].particles.length <= 0) {
                    explosions.splice(j, 1);
                }
            }

            // Auto fire or interaction
            if (isMouseDown || timer % 50 === 0) { // Auto fire every 50 frames
                // Just firing
                cannonballs.push(new Cannonball(mouse.x, mouse.y, 2, 2, 4, "white", cannon));
            }

            timer++;
        };

        animate();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener("mousemove", onMouseMove);
            window.removeEventListener("resize", resize);
            window.removeEventListener("mousedown", onMouseDown);
            window.removeEventListener("mouseup", onMouseUp);
            canvas.removeEventListener("touchstart", onTouchStart);
            canvas.removeEventListener("touchmove", onTouchMove);
            canvas.removeEventListener("touchend", onTouchEnd);
        };

    }, []);

    return (
        <div className="fireworks-container">
            <canvas ref={canvasRef} className="fireworks-canvas" />
            <div className="fireworks-text">
                <p>Happy Birthday!</p>
            </div>
        </div>
    );
};

export default Fireworks;
