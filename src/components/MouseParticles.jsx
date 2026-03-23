import { useEffect, useRef } from "react";

function MouseParticles({ className = "" }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let tick = 0;

    const pointer = { x: 0, y: 0, active: false };
    const ambient = [];
    const swarm = [];
    const cluster = [];
    const ambientCount = 110;
    const swarmCount = 140;
    const clusterCount = 70;

    const resize = () => {
      const { width, height } = wrap.getBoundingClientRect();
      canvas.width = Math.floor(width * DPR);
      canvas.height = Math.floor(height * DPR);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    };

    const init = () => {
      const { width, height } = wrap.getBoundingClientRect();
      ambient.length = 0;
      swarm.length = 0;
      cluster.length = 0;

      for (let i = 0; i < ambientCount; i += 1) {
        ambient.push({
          x: Math.random() * width,
          y: Math.random() * height,
          homeX: Math.random() * width,
          homeY: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.72,
          vy: (Math.random() - 0.5) * 0.72,
          size: 24 + Math.random() * 90,
          alpha: 0.34 + Math.random() * 0.35,
          isAccent: i % 4 === 0,
          shape: i % 5 === 0 ? "square" : "circle",
        });
      }

      for (let i = 0; i < swarmCount; i += 1) {
        swarm.push({
          x: Math.random() * width,
          y: Math.random() * height,
          homeX: Math.random() * width,
          homeY: Math.random() * height,
          vx: (Math.random() - 0.5) * 1.4,
          vy: (Math.random() - 0.5) * 1.4,
          size: 3 + Math.random() * 8,
          alpha: 0.45 + Math.random() * 0.45,
          hue: Math.random() > 0.5 ? 192 : 210,
        });
      }

      for (let i = 0; i < clusterCount; i += 1) {
        cluster.push({
          angle: Math.random() * Math.PI * 2,
          radius: 18 + Math.random() * 110,
          speed: 0.003 + Math.random() * 0.012,
          size: 2 + Math.random() * 8,
          alpha: 0.35 + Math.random() * 0.45,
        });
      }
      pointer.x = width / 2;
      pointer.y = height / 2;
    };

    const onMove = (event) => {
      const rect = wrap.getBoundingClientRect();
      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;
      const inside =
        localX >= 0 && localX <= rect.width && localY >= 0 && localY <= rect.height;

      if (inside) {
        pointer.x = localX;
        pointer.y = localY;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };

    const draw = () => {
      const { width, height } = wrap.getBoundingClientRect();
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      // Ambient layer: large circles/squares, subtle drift
      for (let i = 0; i < ambient.length; i += 1) {
        const p = ambient[i];
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const massFactor = Math.max(0.16, 1 - p.size / 130); // bigger particle = heavier
        const pull = pointer.active ? 0.09 : 0.009; // increased speed/chase
        const influence = Math.max(0, 500 - dist) * 0.0082;

        p.vx += (dx / dist) * pull * influence * massFactor;
        p.vy += (dy / dist) * pull * influence * massFactor;

        // avoid permanent clumping at cursor center
        if (pointer.active && dist < 48) {
          const repel = (48 - dist) * 0.06;
          p.vx -= (dx / dist) * repel;
          p.vy -= (dy / dist) * repel;
        }

        // soft spring back to its home position so particles scatter again
        p.vx += (p.homeX - p.x) * 0.0009;
        p.vy += (p.homeY - p.y) * 0.0009;

        p.vx *= pointer.active ? 0.958 : 0.985;
        p.vy *= pointer.active ? 0.958 : 0.985;
        const speedCap = pointer.active ? 6.8 : 2.2;
        p.vx = Math.max(-speedCap, Math.min(speedCap, p.vx));
        p.vy = Math.max(-speedCap, Math.min(speedCap, p.vy));

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -120) p.x = width + 120;
        if (p.x > width + 120) p.x = -120;
        if (p.y < -120) p.y = height + 120;
        if (p.y > height + 120) p.y = -120;

        const fill = p.isAccent
          ? `hsla(190, 34%, 32%, ${p.alpha})`
          : `hsla(223, 14%, 12%, ${p.alpha})`;

        if (p.shape === "square") {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.x + p.y) * 0.0008);
          ctx.fillStyle = fill;
          ctx.strokeStyle = "hsla(220, 18%, 6%, 0.65)";
          ctx.lineWidth = 2;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.strokeRect(-p.size / 2, -p.size / 2, p.size, p.size);
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.fillStyle = fill;
          ctx.strokeStyle = "hsla(220, 18%, 6%, 0.65)";
          ctx.lineWidth = 2;
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Swarm layer: fast cursor-chasing particles
      for (let i = 0; i < swarm.length; i += 1) {
        const p = swarm[i];
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        const pull = pointer.active ? 0.34 : 0.03;
        const influence = Math.max(0, 380 - dist) * 0.015;

        p.vx += (dx / dist) * pull * influence;
        p.vy += (dy / dist) * pull * influence;

        if (pointer.active && dist < 26) {
          const repel = (26 - dist) * 0.16;
          p.vx -= (dx / dist) * repel;
          p.vy -= (dy / dist) * repel;
        }

        p.vx += (p.homeX - p.x) * 0.0016;
        p.vy += (p.homeY - p.y) * 0.0016;

        p.vx *= pointer.active ? 0.93 : 0.974;
        p.vy *= pointer.active ? 0.93 : 0.974;
        const speedCap = pointer.active ? 13.5 : 5.2;
        p.vx = Math.max(-speedCap, Math.min(speedCap, p.vx));
        p.vy = Math.max(-speedCap, Math.min(speedCap, p.vy));
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.fillStyle = `hsla(${p.hue}, 78%, 68%, ${p.alpha})`;
        ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rotating center cluster (reference-style core)
      const centerX = width * 0.72;
      const centerY = height * 0.34;
      for (let i = 0; i < cluster.length; i += 1) {
        const c = cluster[i];
        c.angle += c.speed * (pointer.active ? 1.8 : 1.2);
        const wobble = 1 + Math.sin((tick + i * 7) * 0.02) * 0.08;
        const x = centerX + Math.cos(c.angle) * c.radius * wobble;
        const y = centerY + Math.sin(c.angle) * c.radius * wobble;

        const towardPointerX = (pointer.x - x) * 0.0045;
        const towardPointerY = (pointer.y - y) * 0.0045;

        ctx.beginPath();
        ctx.fillStyle =
          i % 5 === 0
            ? `hsla(188, 70%, 64%, ${c.alpha})`
            : `hsla(220, 10%, 36%, ${c.alpha})`;
        ctx.arc(x + towardPointerX, y + towardPointerY, c.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pointer glow
      if (pointer.active) {
        const radial = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          110,
        );
        radial.addColorStop(0, "rgba(59,130,246,0.26)");
        radial.addColorStop(0.45, "rgba(16,185,129,0.18)");
        radial.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = radial;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 110, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    const onResize = () => {
      resize();
      init();
    };

    window.addEventListener("resize", onResize);
      window.addEventListener("mousemove", onMove);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`absolute inset-0 ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

export default MouseParticles;

