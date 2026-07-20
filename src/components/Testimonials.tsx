import testimonials from '../data/testimonials.json';
import './Testimonials.css';

interface Testimonial { name: string; business: string; location: string; quote: string; }

export const Testimonials = () => {
    const items = testimonials as Testimonial[];
    if (items.length === 0) return null;
    return (
        <section id="testimonials" className="testimonials">
            <div className="container">
                <span className="badge">What Clients Say</span>
                <h2 className="testimonials__title">Real Results, <span className="gradient-text">Real People</span></h2>
                <div className="testimonials__grid">
                    {items.map((t) => (
                        <figure key={t.name + t.business} className="testimonials__card glass">
                            <blockquote>“{t.quote}”</blockquote>
                            <figcaption>
                                <strong>{t.name}</strong>
                                <span>{t.business} — {t.location}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
};
