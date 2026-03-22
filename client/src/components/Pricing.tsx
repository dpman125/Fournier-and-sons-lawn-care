const pricingData = [
    { type: 'Townhomes (standard)', price: '$25–$30' },
    { type: 'Townhomes (end unit)', price: '$30–$35' },
    { type: 'Duplexes', price: 'from $40' },
    { type: 'Up to ¼ acre', price: 'from $45' },
    { type: 'Up to ⅓ acre', price: 'from $50' },
    { type: 'Up to ½ acre', price: 'from $60' },
    { type: 'Up to ¾ acre', price: 'from $70' },
    { type: 'Up to 1 acre', price: 'from $85' },
];

const notes = [
    'No contracts are necessary for service.',
    'Initial lawn cuts may be higher than listed starting prices.',
    'Service outside listed areas will be considered.',
];

export default function Pricing() {
    return (
        <section id="pricing" className="section pricing-section">
            <div className="container">
                <h2 className="section-title">Pricing</h2>
                <p className="section-subtitle">
                    Starting rates — may vary depending on your property and needs
                </p>

                <div className="pricing-table-wrapper">
                    <table className="pricing-table">
                        <thead>
                            <tr>
                                <th>Property Type / Yard Size</th>
                                <th>Starting Price</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pricingData.map((row) => (
                                <tr key={row.type}>
                                    <td>{row.type}</td>
                                    <td className="price-cell">{row.price}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="estimator-box">
                    <h3>Quick Price Estimator</h3>
                    <p className="estimator-formula">
                        Estimated price ≈ <strong>$30 + ($60 × acreage)</strong>
                    </p>
                    <p className="estimator-note">
                        This is an approximation only. An employee must come out to provide
                        an exact quote.
                    </p>
                </div>

                <div className="pricing-notes">
                    <h3>Important Notes</h3>
                    <ul>
                        {notes.map((note) => (
                            <li key={note}>{note}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}
