import { useEffect, useRef } from 'react';

const ICONS = ['₹', '💳', '🪙', '📊', '🧾', '💰', '📈', '💵', '🏦', '📉'];

const FloatingIcons = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        // Clear any previously placed icons
        container.innerHTML = '';

        const count = 28;
        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            const icon = ICONS[Math.floor(Math.random() * ICONS.length)];

            const size = 16 + Math.random() * 28;           // 16–44px
            const x = Math.random() * 100;                  // 0–100 vw
            const y = Math.random() * 100;                  // 0–100 vh
            const duration = 6 + Math.random() * 10;        // 6–16s
            const delay = -Math.random() * 12;              // stagger start
            const opacity = 0.08 + Math.random() * 0.18;   // 0.08–0.26

            el.textContent = icon;
            el.style.cssText = `
        position: absolute;
        left: ${x}%;
        top: ${y}%;
        font-size: ${size}px;
        opacity: ${opacity};
        animation: bgIconDrift ${duration}s ${delay}s ease-in-out infinite;
        pointer-events: none;
        user-select: none;
        filter: drop-shadow(0 0 6px rgba(167,139,250,0.3));
        will-change: transform;
      `;
            container.appendChild(el);
        }
    }, []);

    return (
        <div
            ref={containerRef}
            style={{
                position: 'fixed',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
                zIndex: 0,
            }}
        />
    );
};

export default FloatingIcons;
