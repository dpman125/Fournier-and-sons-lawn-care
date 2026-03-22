export default function Contact() {
    return (
        <section id="contact" className="section contact-section">
            <div className="container">
                <h2 className="section-title">Get a Free Quote</h2>
                <p className="section-subtitle">
                    Reach out today — we'd love to hear from you
                </p>

                <div className="contact-grid">
                    <div className="contact-info-card">
                        <h3>Contact Us</h3>
                        <div className="contact-methods">
                            <div className="contact-method">
                                <span className="contact-icon">📞</span>
                                <div>
                                    <strong>Call or Text</strong>
                                    <p>(+1 (443) 879-7327)</p>
                                </div>
                            </div>
                            <div className="contact-method">
                                <span className="contact-icon">📧</span>
                                <div>
                                    <strong>Email</strong>
                                    <p>(Email coming soon)</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="contact-info-card">
                        <h3>What to Include</h3>
                        <ul className="contact-checklist">
                            <li>Your address or neighborhood</li>
                            <li>Approximate lot size</li>
                            <li>Weekly or bi-weekly preference</li>
                        </ul>
                    </div>

                    <div className="contact-info-card service-area-card">
                        <h3>Service Area</h3>
                        <p>
                            We currently serve <strong>Joppa, MD</strong>. Service to nearby
                            areas may be considered — don't hesitate to ask!
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
