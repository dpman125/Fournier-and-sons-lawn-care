const services = [
    {
        icon: '🏡',
        title: 'Lawn Mowing',
        description: 'Clean, even cuts for a well-kept yard every time.',
    },
    {
        icon: '✂️',
        title: 'Basic Trimming',
        description:
            'Edging and trimming around walkways, fences, and landscaping.',
    },
    {
        icon: '🍃',
        title: 'Blower Cleanup',
        description:
            'Driveways, sidewalks, and patios cleared of clippings after every visit.',
    },
];

export default function Services() {
    return (
        <section id="services" className="section services-section">
            <div className="container">
                <h2 className="section-title">Our Services</h2>
                <p className="section-subtitle">Basic Lawn Care Package</p>

                <div className="services-grid">
                    {services.map((s) => (
                        <div key={s.title} className="service-card">
                            <span className="service-icon">{s.icon}</span>
                            <h3>{s.title}</h3>
                            <p>{s.description}</p>
                        </div>
                    ))}
                </div>

                <div className="scheduling-box">
                    <h3>Scheduling Options</h3>
                    <div className="schedule-options">
                        <div className="schedule-chip">
                            <strong>Weekly</strong>
                        </div>
                        <div className="schedule-chip">
                            <strong>Bi-Weekly</strong>
                        </div>
                    </div>
                    <p className="schedule-note">
                        No single cuts available. Bi-weekly customers are charged an
                        additional <strong>$5.00 per cut, per ¼ acre</strong>.
                    </p>
                </div>
            </div>
        </section>
    );
}
