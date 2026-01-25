import { useRef, useEffect } from 'react';

export function LiveBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;

        // Optimized config for "Steel Black Technology" theme
        const config = {
            gridSize: 100,
            particleCount: 30,
            waveCount: 4,
            baseColor: '#030303',
            gridColor: 'rgba(255, 255, 255, 0.015)',
            metallicColor: 'rgba(100, 110, 130, 0.03)', // Subtle metallic grey/blue
            accentColor: 'rgba(255, 255, 255, 0.04)'
        };

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            opacity: number;

            constructor(w: number, h: number) {
                this.x = Math.random() * w;
                this.y = Math.random() * h;
                this.vx = (Math.random() - 0.5) * 0.12;
                this.vy = (Math.random() - 0.5) * 0.12;
                this.size = Math.random() * 0.8 + 0.4;
                this.opacity = Math.random() * 0.3 + 0.1;
            }

            update(w: number, h: number) {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0) this.x = w;
                if (this.x > w) this.x = 0;
                if (this.y < 0) this.y = h;
                if (this.y > h) this.y = 0;
            }

            draw(ctx: CanvasRenderingContext2D) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
                ctx.fill();
            }
        }

        let particles: Particle[] = [];

        const handleResize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            init();
        };

        const init = () => {
            particles = [];
            for (let i = 0; i < config.particleCount; i++) {
                particles.push(new Particle(canvas.width, canvas.height));
            }
        };

        const draw = (t: number) => {
            // 1. Deep Black Base
            ctx.fillStyle = config.baseColor;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // 2. Slow Flowing Tech Waves (Gradients)
            // Using subtle radial gradients that slowly orbit
            for (let i = 0; i < config.waveCount; i++) {
                const angle = (t * 0.0001) + (i * Math.PI * 0.5);
                const x = canvas.width / 2 + Math.cos(angle) * (canvas.width * 0.3);
                const y = canvas.height / 2 + Math.sin(angle * 1.2) * (canvas.height * 0.3);
                const radius = canvas.width * 0.7;

                const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
                grad.addColorStop(0, config.metallicColor);
                grad.addColorStop(1, 'transparent');

                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }

            // 3. Faint Static Grid
            ctx.strokeStyle = config.gridColor;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            for (let x = 0; x < canvas.width; x += config.gridSize) {
                ctx.moveTo(x, 0);
                ctx.lineTo(x, canvas.height);
            }
            for (let y = 0; y < canvas.height; y += config.gridSize) {
                ctx.moveTo(0, y);
                ctx.lineTo(canvas.width, y);
            }
            ctx.stroke();

            // 4. Subtle Light Pulses
            const pulse = (Math.sin(t * 0.0005) + 1) / 2;
            const pulseOpacity = 0.01 + (pulse * 0.02);
            ctx.fillStyle = `rgba(255, 255, 255, ${pulseOpacity})`;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // 5. Minimal Drifting Particles
            particles.forEach(p => {
                p.update(canvas.width, canvas.height);
                p.draw(ctx);
            });

            // 6. Geometric Accents (Minimal Hexagons)
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.01)';
            for (let i = 0; i < 3; i++) {
                const angle = (t * 0.00005) + i;
                const size = 200 + i * 100;
                ctx.save();
                ctx.translate(canvas.width * 0.8, canvas.height * 0.2);
                ctx.rotate(angle);
                ctx.beginPath();
                for (let j = 0; j < 6; j++) {
                    const hAngle = (j * Math.PI) / 3;
                    ctx.lineTo(size * Math.cos(hAngle), size * Math.sin(hAngle));
                }
                ctx.closePath();
                ctx.stroke();
                ctx.restore();
            }

            // 7. Digital Noise Texture
            for (let i = 0; i < 3000; i++) {
                const nx = Math.random() * canvas.width;
                const ny = Math.random() * canvas.height;
                ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.01})`;
                ctx.fillRect(nx, ny, 1, 1);
            }

            animationFrameId = requestAnimationFrame(draw);
        };

        window.addEventListener('resize', handleResize);
        handleResize();
        requestAnimationFrame(draw);

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0"
        />
    );
}
