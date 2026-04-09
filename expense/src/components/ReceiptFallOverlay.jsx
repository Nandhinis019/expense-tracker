import { useEffect, useState } from 'react';

const RECEIPT_ICONS = ['🧾', '💳', '₹', '📊', '💰', '🏦', '📈', '🪙'];

const LEDGER_ITEMS = [
    { icon: '🍕', label: 'Food & Dining', amount: '₹ 3,240', color: '#f472b6' },
    { icon: '🚌', label: 'Transport', amount: '₹ 1,800', color: '#60a5fa' },
    { icon: '🛒', label: 'Shopping', amount: '₹ 4,560', color: '#a78bfa' },
    { icon: '💡', label: 'Utilities', amount: '₹ 2,100', color: '#34d399' },
    { icon: '🎬', label: 'Entertainment', amount: '₹ 980', color: '#fb923c' },
    { icon: '🏥', label: 'Health', amount: '₹ 1,500', color: '#f87171' },
];

const ReceiptFallOverlay = ({ onComplete }) => {
    const [phase, setPhase] = useState('falling');     // 'falling' | 'organizing' | 'done'
    const [receipts] = useState(() =>
        Array.from({ length: 14 }, (_, i) => ({
            id: i,
            icon: RECEIPT_ICONS[i % RECEIPT_ICONS.length],
            x: 5 + Math.random() * 85,
            delay: Math.random() * 900,
            rot: -20 + Math.random() * 40,
            rot2: -8 + Math.random() * 16,
            size: 1.4 + Math.random() * 1.4,
        }))
    );

    useEffect(() => {
        const t1 = setTimeout(() => setPhase('organizing'), 1400);
        const t2 = setTimeout(() => setPhase('done'), 2800);
        const t3 = setTimeout(() => onComplete && onComplete(), 3300);
        return () => [t1, t2, t3].forEach(clearTimeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="receipt-overlay" style={{ fontFamily: "'Outfit', sans-serif" }}>
            {/* Header */}
            <div style={{
                position: 'absolute', top: '8%', left: '50%', transform: 'translateX(-50%)',
                textAlign: 'center', color: 'white', zIndex: 20, width: '80%',
            }}>
                <div style={{
                    fontSize: '1.4rem', fontWeight: 700,
                    background: 'linear-gradient(135deg,#34d399,#60a5fa)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                    marginBottom: 4,
                }}>
                    {phase === 'falling' ? '📥 Collecting Expenses…' : phase === 'organizing' ? '📂 Organizing Records…' : '✅ Dashboard Ready!'}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.06em' }}>
                    {phase === 'falling' ? 'Gathering your financial data' : phase === 'organizing' ? 'Categorizing transactions' : 'Redirecting to your dashboard'}
                </div>
            </div>

            {/* Falling receipts */}
            {phase === 'falling' && receipts.map(r => (
                <div key={r.id} style={{
                    position: 'absolute',
                    left: `${r.x}%`,
                    top: 0,
                    fontSize: `${r.size}rem`,
                    animation: `receiptFallAnim 1.1s ${r.delay}ms cubic-bezier(0.25,0.46,0.45,0.94) forwards`,
                    opacity: 0,
                    filter: 'drop-shadow(0 0 8px rgba(52,211,153,0.5))',
                    '--rot': `${r.rot}deg`,
                    '--rot2': `${r.rot2}deg`,
                }}>
                    {r.icon}
                </div>
            ))}

            {/* Ledger assembles during organizing / done */}
            <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%,-50%)',
                width: '88%', maxWidth: 380,
                opacity: phase === 'falling' ? 0 : 1,
                transition: 'opacity 0.5s ease',
                zIndex: 10,
            }}>
                <div style={{
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: 20,
                    padding: '20px 24px',
                    backdropFilter: 'blur(20px)',
                    boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
                }}>
                    <div style={{
                        fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)',
                        letterSpacing: '0.12em', marginBottom: 14, fontWeight: 600,
                    }}>
                        📋 EXPENSE LEDGER
                    </div>

                    {LEDGER_ITEMS.map((item, i) => (
                        <div key={i} style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            padding: '10px 0',
                            borderBottom: i < LEDGER_ITEMS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
                            animation: phase !== 'falling' ? `ledgerAssemble 0.5s ${i * 120}ms ease-out both` : 'none',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <div style={{
                                    width: 36, height: 36, borderRadius: 10,
                                    background: `${item.color}22`,
                                    border: `1px solid ${item.color}44`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '1rem',
                                }}>
                                    {item.icon}
                                </div>
                                <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', fontWeight: 500 }}>
                                    {item.label}
                                </span>
                            </div>
                            <span style={{ color: item.color, fontSize: '0.85rem', fontWeight: 700 }}>
                                {item.amount}
                            </span>
                        </div>
                    ))}

                    {/* Total bar */}
                    <div style={{
                        marginTop: 14, paddingTop: 12,
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    }}>
                        <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.8rem', fontWeight: 600 }}>
                            TOTAL EXPENSES
                        </span>
                        <span style={{
                            background: 'linear-gradient(135deg,#34d399,#60a5fa)',
                            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                            fontWeight: 800, fontSize: '1rem',
                        }}>
                            ₹ 14,180
                        </span>
                    </div>
                </div>
            </div>

            {/* Inline keyframes */}
            <style>{`
        @keyframes receiptFallAnim {
          0%   { transform: translateY(-80px) rotate(var(--rot)) scale(0.7); opacity: 0; }
          15%  { opacity: 1; }
          80%  { transform: translateY(55vh) rotate(var(--rot2)) scale(1); opacity: 1; }
          100% { transform: translateY(60vh) rotate(0deg) scale(1); opacity: 0.3; }
        }
        @keyframes ledgerAssemble {
          0%   { opacity: 0; transform: translateY(18px) scale(0.92); }
          60%  { transform: translateY(-3px) scale(1.01); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
        </div>
    );
};

export default ReceiptFallOverlay;
