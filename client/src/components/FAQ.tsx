import { useState } from 'react';

const faqs = [
    {
        question: 'Do you only service Joppa, MD?',
        answer:
            "At this time, we're only considering clients in Joppa, MD, but service to nearby areas may be considered \u2014 contact us for details.",
    },
    {
        question: "What's included in the basic lawn care package?",
        answer:
            'Basic trimming and blower cleanup are included with every lawn care visit.',
    },
    {
        question: 'Do you do one-time / single cuts?',
        answer:
            'Currently, we offer weekly or bi-weekly service only. No single cuts are available at this time.',
    },
    {
        question: 'Do I need to sign a contract?',
        answer: 'No — no contracts are necessary.',
    },
    {
        question: 'Why might the first cut cost more?',
        answer:
            'Initial lawn cuts may be higher depending on the level of overgrowth and overall condition of the lawn.',
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (i: number) => {
        setOpenIndex(openIndex === i ? null : i);
    };

    return (
        <section id="faq" className="section faq-section">
            <div className="container">
                <h2 className="section-title">Frequently Asked Questions</h2>
                <div className="faq-list">
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            className={`faq-item ${openIndex === i ? 'open' : ''}`}
                        >
                            <button className="faq-question" onClick={() => toggle(i)}>
                                <span>{faq.question}</span>
                                <span className="faq-chevron">{openIndex === i ? '−' : '+'}</span>
                            </button>
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
