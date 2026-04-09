import { useEffect, useRef, useState } from 'react';

const SCAN_ICONS = [
    { icon: '₹', label: 'Transactions', x: '25%', y: '38%' },
    { icon: '💳', label: 'Card Expenses', x: '65%', y: '28%' },
    { icon: '🧾', label: 'Receipts', x: '45%', y: '60%' },
    { icon: '📊', label: 'Analytics', x: '75%', y: '60%' },
    { icon: '💰', label: 'Budget', x: '20%', y: '65%' },
];

const MagnifierOverlay = ({ onComplete }) => {
    const [scanned, setScanned] = useState([]);
    const [phase, setPhase] = useState('scanning'); // 'scanning' | 'done'
    const magnRef = useRef(null);
    const reqRef = useRef(null);
    const startRef = useRef(null);
    const duration = 2600; // ms

    // Waypoints the magnifier travels through (% of overlay width/height)
    const waypoints = [
        { x: 15, y: 30 },
        { x: 25, y: 38 },
        { x: 45, y: 25 },
        { x: 65, y: 28 },
        { x: 75, y: 60 },
        { x: 45, y: 60 },
        { x: 20, y: 65 },
        { x: 40, y: 48 },
    ];

    // Linear interpolation between waypoints
    const lerp = (a, b, t) => a + (b - a) * t;

    const getPosition = (progress) => {
        const segmentCount = waypoints.length - 1;
        const segmentProgress = progress * segmentCount;
        const segIdx = Math.min(Math.floor(segmentProgress), segmentCount - 1);
        const t = segmentProgress - segIdx;
        const from = waypoints[segIdx];
        const to = waypoints[segIdx + 1] || waypoints[segIdx];
        return { x: lerp(from.x, to.x, t), y: lerp(from.y, to.y, t) };
    };

    useEffect(() => {
        const animate = (ts) => {
            if (!startRef.current) startRef.current = ts;
            const elapsed = ts - startRef.current;
            const progress = Math.min(elapsed / duration, 1);

            const { x, y } = getPosition(progress);
            if (magnRef.current) {
                magnRef.current.style.left = `${x}%`;
                magnRef.current.style.top = `${y}%`;
            }

            // Mark icons as scanned when magnifier is close
            SCAN_ICONS.forEach((si, idx) => {
                const ix = parseFloat(si.x);
                const iy = parseFloat(si.y);
                const dist = Math.hypot(x - ix, y - iy);
                if (dist < 14 && !scanned.includes(idx)) {
                    setScanned(prev => [...prev, idx]);
                }
            });

            if (progress < 1) {
                reqRef.current = requestAnimationFrame(animate);
            } else {
                setPhase('done');
                setTimeout(() => onComplete && onComplete(), 400);
            }
        };

        reqRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(reqRef.current);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="magnifier-overlay" style={{ fontFamily: "'Outfit', sans-serif" }}>
            {/* Title */}
            <div style={{
                position: 'absolute', top: '12%', left: '50%', transform: 'translateX(-50%)',
                textAlign: 'center', color: 'white', zIndex: 10,
            }}>
                <div style={{
                    fontSize: '1.3rem', fontWeight: 700, letterSpacing: '0.06em',
                    background: 'linear-gradient(135deg,#a78bfa,#60a5fa)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    marginBottom: 6,
                }}>
                    🔍 Scanning Financial Records
                </div>
                <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)' }}>
                    Verifying your expense data…
                </div>
            </div>

            {/* Scan area background grid */}
            <div style={{
                position: 'absolute', left: '10%', top: '22%', width: '80%', height: '58%',
                border: '1px solid rgba(167,139,250,0.2)',
                borderRadius: 16,
                background: 'rgba(139,92,246,0.04)',
                overflow: 'hidden',
            }}>
                {/* Horizontal scan line sweeping */}
                <div style={{
                    position: 'absolute', top: 0, left: 0, height: '2px', width: '60%',
                    background: 'linear-gradient(90deg,transparent,rgba(167,139,250,0.8),transparent)',
                    animation: 'scanLine 1.2s linear infinite',
                }} />
                <style>{`
          @keyframes scanLine {
            0% { left: -60%; }
            100% { left: 110%; }
          }
        `}</style>
            </div>

            {/* Floating scan icons */}
            {SCAN_ICONS.map((si, idx) => {
                const isScanned = scanned.includes(idx);
                return (
                    <div key={idx} style={{
                        position: 'absolute',
                        left: si.x, top: si.y,
                        transform: 'translate(-50%,-50%)',
                        textAlign: 'center',
                        transition: 'all 0.35s ease',
                        zIndex: 5,
                    }}>
                        <div style={{
                            fontSize: isScanned ? '2.2rem' : '1.8rem',
                            filter: isScanned
                                ? 'drop-shadow(0 0 14px rgba(52,211,153,0.9))'
                                : 'drop-shadow(0 0 4px rgba(167,139,250,0.4))',
                            transition: 'all 0.35s ease',
                            transform: isScanned ? 'scale(1.25)' : 'scale(1)',
                        }}>
                            {si.icon}
                        </div>
                        <div style={{
                            fontSize: '0.6rem',
                            color: isScanned ? 'rgba(52,211,153,0.9)' : 'rgba(255,255,255,0.35)',
                            marginTop: 2,
                            fontWeight: 600,
                            letterSpacing: '0.04em',
                            transition: 'color 0.35s',
                        }}>
                            {isScanned ? '✓ ' : ''}{si.label}
                        </div>
                    </div>
                );
            })}

            {/* Magnifying glass */}
            <div ref={magnRef} style={{
                position: 'absolute',
                transform: 'translate(-50%,-50%)',
                zIndex: 20,
                pointerEvents: 'none',
                transition: 'left 0.05s linear, top 0.05s linear',
            }}>
                <div style={{
                    width: 72, height: 72,
                    borderRadius: '50%',
                    border: '3px solid rgba(167,139,250,0.9)',
                    background: 'rgba(139,92,246,0.08)',
                    boxShadow: '0 0 30px rgba(139,92,246,0.6), inset 0 0 20px rgba(139,92,246,0.1)',
                    position: 'relative',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                    {/* Lens shine */}
                    <div style={{
                        position: 'absolute', top: 8, left: 10,
                        width: 18, height: 12,
                        background: 'rgba(255,255,255,0.15)',
                        borderRadius: '50%',
                        transform: 'rotate(-30deg)',
                    }} />
                    <div style={{
                        fontSize: '1.4rem',
                        filter: 'drop-shadow(0 0 6px rgba(255,255,255,0.6))',
                        opacity: 0.7,
                    }}>🔍</div>
                </div>
                {/* Handle */}
                <div style={{
                    position: 'absolute', bottom: -22, right: -10,
                    width: 6, height: 28,
                    background: 'linear-gradient(180deg,rgba(167,139,250,0.8),rgba(99,102,241,0.5))',
                    borderRadius: 4,
                    transform: 'rotate(40deg)',
                    transformOrigin: 'top center',
                }} />
            </div>

            {/* Bottom progress bar */}
            <div style={{
                position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)',
                width: '60%', maxWidth: 320,
            }}>
                <div style={{
                    fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)',
                    textAlign: 'center', marginBottom: 8, letterSpacing: '0.08em',
                }}>
                    {phase === 'done' ? 'AUTHENTICATION COMPLETE' : 'AUTHENTICATING…'}
                </div>
                <div style={{
                    height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 99, overflow: 'hidden',
                }}>
                    <div style={{
                        height: '100%',
                        background: 'linear-gradient(90deg,#7c3aed,#60a5fa,#34d399)',
                        borderRadius: 99,
                        width: phase === 'done' ? '100%' : '70%',
                        transition: 'width 2.6s linear',
                    }} />
                </div>
            </div>
        </div>
    );
};

export default MagnifierOverlay;
