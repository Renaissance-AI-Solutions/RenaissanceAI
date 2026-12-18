import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TIERS, REBUILD } from '../data/offers';
import { usePageMeta } from '../hooks/usePageMeta';
import './PricingPage.css';

export function PricingPage() {
    usePageMeta(
        'Pricing — Renaissance AI Solutions',
        'Website design, hosting, AI receptionists, and CRM for Mississippi small businesses. Plans from $49/month.'
    );
    const [annual, setAnnual] = useState(false);

    return (
        <main id="main-content" tabIndex={-1} className="pricing">
            <div className="container">
                <span className="badge">Simple Pricing</span>
                <h1 className="pricing__title">Plans That Pay For <span className="gradient-text">Themselves</span></h1>
                <p className="pricing__sub">Every plan starts with a website we build for you — free.</p>

                <div className="pricing__toggle glass">
                    <button className={!annual ? 'pricing__toggle-btn pricing__toggle-btn--on' : 'pricing__toggle-btn'} onClick={() => setAnnual(false)}>Monthly</button>
                    <button className={annual ? 'pricing__toggle-btn pricing__toggle-btn--on' : 'pricing__toggle-btn'} onClick={() => setAnnual(true)}>Annual <em>~25% off</em></button>
                </div>

                <div className="pricing__grid">
                    {TIERS.map((tier) => {
                        const link = annual ? tier.stripeAnnual : tier.stripeMonthly;
                        return (
                            <div key={tier.id} className={`pricing__card glass ${tier.highlight ? 'pricing__card--highlight' : ''}`}>
                                {tier.highlight && <span className="pricing__flag">Most Popular</span>}
                                <h2>{tier.name}</h2>
                                <p className="pricing__blurb">{tier.blurb}</p>
                                <div className="pricing__price">
                                    {annual ? <>${tier.annual}<span>/yr</span></> : <>${tier.monthly}<span>/mo</span></>}
                                </div>
                                <ul>
                                    {tier.features.map((f) => <li key={f}>{f}</li>)}
                                </ul>
                                {link
                                    ? <a className="btn btn-primary btn-lg" href={link}>Get started</a>
                                    : <Link className="btn btn-primary btn-lg" to="/local#contact">Talk to us</Link>}
                            </div>
                        );
                    })}
                </div>

                <div className="pricing__rebuild glass">
                    <h3>Already have hosting? Rebuild: ${REBUILD.price} one-time</h3>
                    <p>{REBUILD.blurb}</p>
                    {REBUILD.stripeLink
                        ? <a className="btn btn-ghost" href={REBUILD.stripeLink}>Rebuild my site</a>
                        : <Link className="btn btn-ghost" to="/local#contact">Ask about a rebuild</Link>}
                </div>
            </div>
        </main>
    );
}
