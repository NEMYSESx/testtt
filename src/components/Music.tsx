import React, { useEffect, useRef, useState } from 'react';
import './Music.css';

interface Note {
  f: number;
  d: number;
  t: string;
  p: number; // paragraph index (0-3)
}

const notes: Note[] = [
  { f: 262, d: .5, t: "Hap", p: 0 },
  { f: 262, d: .5, t: "py\u00A0", p: 0 }, // \u00A0 is &nbsp;
  { f: 294, d: 1, t: "Birth", p: 0 },
  { f: 262, d: 1, t: "day\u00A0", p: 0 },
  { f: 349, d: 1, t: "To\u00A0", p: 0 },
  { f: 330, d: 2, t: "You", p: 0 },

  { f: 262, d: .5, t: "Hap", p: 1 },
  { f: 262, d: .5, t: "py\u00A0", p: 1 },
  { f: 294, d: 1, t: "Birth", p: 1 },
  { f: 262, d: 1, t: "day\u00A0", p: 1 },
  { f: 392, d: 1, t: "To\u00A0", p: 1 },
  { f: 349, d: 2, t: "You", p: 1 },

  { f: 262, d: .5, t: "Hap", p: 2 },
  { f: 262, d: .5, t: "py\u00A0", p: 2 },
  { f: 523, d: 1, t: "Birth", p: 2 },
  { f: 440, d: 1, t: "day\u00A0", p: 2 },
  { f: 349, d: 1, t: "Dear\u00A0", p: 2 },
  { f: 330, d: 1, t: "Tw", p: 2 },
  { f: 294, d: 3, t: "in", p: 2 },

  { f: 466, d: .5, t: "Hap", p: 3 },
  { f: 466, d: .5, t: "py\u00A0", p: 3 },
  { f: 440, d: 1, t: "Birth", p: 3 },
  { f: 349, d: 1, t: "day\u00A0", p: 3 },
  { f: 392, d: 1, t: "To\u00A0", p: 3 },
  { f: 349, d: 2, t: "You", p: 3 },
];

interface MusicProps {
  onNext: () => void;
}

const Music: React.FC<MusicProps> = ({ onNext }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const spanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Sound Class Logic
  const playSound = (index: number) => {
    if (!audioCtxRef.current) return;
    const note = notes[index];
    const dur = note.d;
    const currentSpeed = dur * 0.5; // Constant speed

    const oscillator = audioCtxRef.current.createOscillator();
    const gain = audioCtxRef.current.createGain();

    gain.gain.value = 0.15;
    oscillator.type = "triangle";
    oscillator.frequency.value = note.f;

    // Ramp gain down
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtxRef.current.currentTime + currentSpeed);

    oscillator.connect(gain);
    gain.connect(audioCtxRef.current.destination);

    oscillator.start(audioCtxRef.current.currentTime);

    // Animate span
    if (spanRefs.current[index]) {
      spanRefs.current[index]?.classList.add("jump");
    }

    oscillator.stop(audioCtxRef.current.currentTime + currentSpeed);

    oscillator.onended = () => {
      if (spanRefs.current[index]) {
        spanRefs.current[index]?.classList.remove("jump");
      }
      if (index < notes.length - 1) {
        playSound(index + 1);
      } else {
        setIsPlaying(false);
      }
    };
  };

  const startMusic = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    playSound(0);
  };

  // Visualizer Logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const colors = ["#93DFB8", "#FFC8BA", "#E3AAD6", "#B5D8EB", "#FFBDD8"];

    class Particle {
      x: number;
      y: number;
      r: number;
      l: number;
      a: number;
      rot: number;
      speed: number;
      rotSpeed: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.r = 15 + ~~(Math.random() * 20);
        this.l = 3 + ~~(Math.random() * 2);
        this.a = 2 * Math.PI / this.l;
        this.rot = Math.random() * Math.PI;
        this.speed = .05 + Math.random() / 2;
        this.rotSpeed = 0.005 + Math.random() * .005;
        this.color = colors[~~(Math.random() * colors.length)];
      }

      update() {
        if (this.y < -this.r) {
          this.y = height + this.r;
          this.x = Math.random() * width;
        }
        this.y -= this.speed;
        this.rot += this.rotSpeed;
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rot);
        ctx.beginPath();
        const r = this.r;
        ctx.moveTo(0, -r * 0.5);
        ctx.bezierCurveTo(r * 0.5, -r, r, -r * 0.5, 0, r);
        ctx.bezierCurveTo(-r, -r * 0.5, -r * 0.5, -r, 0, -r * 0.5);
        ctx.closePath();
        ctx.lineWidth = 4;
        ctx.strokeStyle = this.color;
        ctx.stroke();
        ctx.restore();
      }
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 20; i++) {
      particles.push(new Particle());
    }

    let requestId: number;
    const animate = () => {
      requestId = requestAnimationFrame(animate);
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => {
        p.update();
        p.draw();
      });
    };

    animate();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(requestId);
      window.removeEventListener('resize', handleResize);
      if (audioCtxRef.current) {
        audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  return (
    <div className="music-container">
      <canvas ref={canvasRef} className="music-canvas" />

      {!isPlaying && (
        <div className="please-click" onClick={startMusic}>
          Please click here<br /><span>&#9759;</span>
        </div>
      )}

      <div className="wishes">
        {[0, 1, 2, 3].map(pIndex => (
          <p key={pIndex}>
            {notes.filter(n => n.p === pIndex).map((note, i) => {
              // Calculate global index for ref
              // const globalIndex = notes.findIndex((n, idx) => n.p === pIndex && idx >= notes.indexOf(notes.find(nt => nt.p === pIndex)!) + i);
              // Actually simpler: just map over all notes and check if p matches
              // But we are rendering by paragraph.
              // Let's find the correct index in the master 'notes' array
              const noteIndex = notes.findIndex(n => n === note); // This might fail if identical notes objects, but current data has distinct objects
              return (
                <span
                  key={i}
                  ref={el => { spanRefs.current[noteIndex] = el; }}
                  className="word-span"
                >
                  {note.t}
                </span>
              );
            })}
          </p>
        ))}



        <button className="next-button" onClick={onNext}>
          Let's Cut the Cake &rarr;
        </button>
      </div>
    </div>
  );
};

export default Music;
