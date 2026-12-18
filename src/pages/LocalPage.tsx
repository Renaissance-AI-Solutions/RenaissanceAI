import { Link } from 'react-router-dom';
import { TIERS } from '../data/offers';
import { Testimonials } from '../components/Testimonials';
import { LocalContactForm } from '../components/LocalContactForm';
import { usePageMeta } from '../hooks/usePageMeta';
import './LocalPage.css';

export function LocalPage() {
    usePageMeta(
        'Websites & AI for Mississippi Small Businesses — Renaissance AI Solutions',
        'Free custom website with affordable hosting, Google Business setup, and AI receptionists for Mississippi small businesses. Built in Neshoba County.'
    );
    return (
        <main id="main-content" tabIndex={-1} className="local">
            <section className="local__hero">
                <div className="container">
                    <span className="badge">Philadelphia, MS · Neshoba County · East-Central Mississippi</span>
                    <h1>Your customers are searching for you.<br /><span className="gradient-text">Can they find you?</span></h1>
                    <p className="local__story">
                        I spent nearly a decade on the West Coast building software for biotech labs.
                        Then I came home to Mississippi — to bring those same skills to the businesses
                        that raised me. No agencies, no outsourcing: you work directly with the engineer.
                    </p>
                    <a className="btn btn-primary btn-lg" href="#contact">Get a free website for your business</a>
                </div>
            </section>

            <section className="local__how">
                <div className="container">
                    <h2>How it works</h2>
                    <ol className="local__steps">
                        <li><strong>We build it first.</strong> A real website for your business — your hours, your menu or services, your phone — before you pay a dime.</li>
                        <li><strong>You look at it.</strong> We send you a live preview link. Don't like it? Tell us, or just say no thanks.</li>
                        <li><strong>Keep it from $49/month.</strong> Hosting, updates, and your Google presence handled. On your own domain within the week.</li>
                    </ol>
                </div>
            </section>

            <section className="local__services">
                <div className="container">
                    <h2>What we do for local businesses</h2>
                    <div className="local__service-grid">
                        <div className="glass"><h3>Websites that work</h3><p>Fast, mobile-first, findable on Google. Built by hand for your business — never a template farm.</p></div>
                        <div className="glass"><h3>Show up on Google</h3><p>Google Business Profile setup and review collection, so you're what people find when they search.</p></div>
                        <div className="glass"><h3>Never miss a call</h3><p>An AI receptionist answers when you can't — after hours, both hands busy — takes a message, books the job.</p></div>
                        <div className="glass"><h3>Know your customers</h3><p>Your own CRM tracks every lead, call, and job — the same system we run our own business on.</p></div>
                    </div>
                </div>
            </section>

            <section className="local__pricing">
                <div className="container">
                    <h2>Plans</h2>
                    <div className="local__tier-row">
                        {TIERS.map((t) => (
                            <div key={t.id} className="glass local__tier">
                                <strong>{t.name}</strong>
                                <span className="local__tier-price">${t.monthly}/mo</span>
                                <span className="local__tier-blurb">{t.blurb}</span>
                            </div>
                        ))}
                    </div>
                    <Link className="btn btn-ghost" to="/pricing">See full pricing →</Link>
                </div>
            </section>

            <Testimonials />

            <section className="local__contact" id="contact">
                <div className="container">
                    <h2>Tell us about your business</h2>
                    <p>Three fields. No spam, no pressure — we'll reach out within one business day.</p>
                    <LocalContactForm />
                </div>
            </section>
        </main>
    );
}
