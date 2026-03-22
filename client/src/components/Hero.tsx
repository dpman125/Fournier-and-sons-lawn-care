export default function Hero() {
    return (
        <section id="home" className="hero">
            <div className="hero-overlay" />
            <div className="hero-content container">
                <p className="hero-badge">Locally Owned &amp; Operated · Joppa, MD</p>
                <h1>Fournier &amp; Sons<br />Lawn Care Service</h1>
                <p className="hero-subtitle">
                    Reliable lawn care for <strong>residential</strong> and{' '}
                    <strong>commercial</strong> customers. Free quotes available — call,
                    text, or email to get started.
                </p>
                <div className="hero-ctas">
                    <a href="#contact" className="btn btn-primary">
                        Get a Free Quote
                    </a>
                    <a href="#pricing" className="btn btn-outline">
                        View Pricing
                    </a>
                </div>
            </div>
        </section>
    );
}
