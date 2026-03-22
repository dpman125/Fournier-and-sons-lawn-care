const methods = [
    { icon: '💳', label: 'Credit Cards via PayPal' },
    { icon: '🅿️', label: 'PayPal' },
    { icon: '🏦', label: 'Checks' },
    { icon: '💵', label: 'Cash' },
    { icon: '📬', label: 'Money Orders' },
];

export default function Payment() {
    return (
        <section id="payment" className="section payment-section">
            <div className="container">
                <h2 className="section-title">Payment Methods</h2>
                <p className="section-subtitle">
                    We offer flexible payment options for your convenience
                </p>
                <div className="payment-grid">
                    {methods.map((m) => (
                        <div key={m.label} className="payment-card">
                            <span className="payment-icon">{m.icon}</span>
                            <span>{m.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
