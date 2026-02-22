import { useEffect, useRef, useState } from 'react';
import './VoiceAIInfographic.css';

const AnimatedNumber = ({ end, prefix = '', suffix = '', duration = 2000 }: { end: number; prefix?: string; suffix?: string; duration?: number }) => {
    const [count, setCount] = useState(0);
    const [started, setStarted] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !started) {
                    setStarted(true);
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [started]);

    useEffect(() => {
        if (!started) return;
        let startTime: number;
        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [started, end, duration]);

    return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
};

export const VoiceAIInfographic = () => {
    return (
        <section id="voice-ai" className="voice-ai">
            <div className="container">
                <div className="voice-ai__header">
                    <span className="badge">Cost Comparison</span>
                    <h2 className="voice-ai__title">
                        The Cost of Inefficiency vs.{' '}
                        <span className="gradient-text">The Power of Voice AI</span>
                    </h2>
                    <p className="voice-ai__desc">
                        See how much your organization can save by replacing traditional
                        receptionist roles with an intelligent, always-on Voice AI
                        that runs <strong>entirely on your local hardware</strong>.
                    </p>
                </div>

                <div className="voice-ai__comparison">
                    {/* Traditional Receptionist */}
                    <div className="comparison-card comparison-card--old">
                        <div className="comparison-card__header">
                            <div className="comparison-card__icon comparison-card__icon--old">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                                    <circle cx="12" cy="7" r="4" />
                                </svg>
                            </div>
                            <h3 className="comparison-card__title">Traditional Receptionist</h3>
                        </div>

                        <div className="comparison-card__metrics">
                            <div className="metric">
                                <div className="metric__icon">⏰</div>
                                <div className="metric__content">
                                    <span className="metric__label">Availability</span>
                                    <span className="metric__value metric__value--old">40 hrs/week</span>
                                    <span className="metric__note">Subject to sick days, holidays, turnover</span>
                                </div>
                            </div>

                            <div className="metric">
                                <div className="metric__icon">💰</div>
                                <div className="metric__content">
                                    <span className="metric__label">Annual Cost</span>
                                    <span className="metric__value metric__value--old">
                                        $<AnimatedNumber end={45000} /> – $<AnimatedNumber end={65000} />+
                                    </span>
                                    <span className="metric__note">Plus benefits, taxes, training, & overhead</span>
                                </div>
                            </div>

                            <div className="metric">
                                <div className="metric__icon">📞</div>
                                <div className="metric__content">
                                    <span className="metric__label">Call Capacity</span>
                                    <span className="metric__value metric__value--old">1 call at a time</span>
                                    <span className="metric__note">Missed calls = missed revenue</span>
                                </div>
                            </div>

                            <div className="metric">
                                <div className="metric__icon">📝</div>
                                <div className="metric__content">
                                    <span className="metric__label">Data Accuracy</span>
                                    <span className="metric__value metric__value--old">Prone to error</span>
                                    <span className="metric__note">Manual entry, inconsistent formatting</span>
                                </div>
                            </div>

                            <div className="metric">
                                <div className="metric__icon">🔒</div>
                                <div className="metric__content">
                                    <span className="metric__label">Data Privacy</span>
                                    <span className="metric__value metric__value--old">Varies</span>
                                    <span className="metric__note">Dependent on individual compliance</span>
                                </div>
                            </div>
                        </div>

                        <div className="comparison-card__total comparison-card__total--old">
                            <span>Est. Annual Cost</span>
                            <span className="comparison-card__total-amount">
                                $<AnimatedNumber end={55000} />+
                            </span>
                        </div>
                    </div>

                    {/* VS Divider */}
                    <div className="comparison-vs">
                        <span>VS</span>
                    </div>

                    {/* Renaissance Voice AI */}
                    <div className="comparison-card comparison-card--new">
                        <div className="comparison-card__ribbon">Recommended</div>
                        <div className="comparison-card__header">
                            <div className="comparison-card__icon comparison-card__icon--new">
                                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                                    <line x1="12" y1="19" x2="12" y2="23" />
                                    <line x1="8" y1="23" x2="16" y2="23" />
                                </svg>
                            </div>
                            <h3 className="comparison-card__title">Renaissance Voice AI</h3>
                            <span className="comparison-card__subtitle">Local Apple Silicon Architecture</span>
                        </div>

                        <div className="comparison-card__metrics">
                            <div className="metric">
                                <div className="metric__icon">⚡</div>
                                <div className="metric__content">
                                    <span className="metric__label">Availability</span>
                                    <span className="metric__value metric__value--new">24/7/365</span>
                                    <span className="metric__note">Never sleeps, never calls in sick</span>
                                </div>
                            </div>

                            <div className="metric">
                                <div className="metric__icon">💎</div>
                                <div className="metric__content">
                                    <span className="metric__label">Monthly Cost</span>
                                    <span className="metric__value metric__value--new">
                                        $<AnimatedNumber end={500} /> – $<AnimatedNumber end={1500} />/mo
                                    </span>
                                    <span className="metric__note">A fraction of a single employee's salary</span>
                                </div>
                            </div>

                            <div className="metric">
                                <div className="metric__icon">🔥</div>
                                <div className="metric__content">
                                    <span className="metric__label">Call Capacity</span>
                                    <span className="metric__value metric__value--new">Unlimited concurrent</span>
                                    <span className="metric__note">Never miss a call again</span>
                                </div>
                            </div>

                            <div className="metric">
                                <div className="metric__icon">✅</div>
                                <div className="metric__content">
                                    <span className="metric__label">Data Accuracy</span>
                                    <span className="metric__value metric__value--new">100% accurate</span>
                                    <span className="metric__note">Instant, structured logging to your CRM</span>
                                </div>
                            </div>

                            <div className="metric">
                                <div className="metric__icon">🛡️</div>
                                <div className="metric__content">
                                    <span className="metric__label">Data Privacy</span>
                                    <span className="metric__value metric__value--new">100% Local — HIPAA</span>
                                    <span className="metric__note">Zero data leaves your premises</span>
                                </div>
                            </div>
                        </div>

                        <div className="comparison-card__total comparison-card__total--new">
                            <span>Est. Annual Cost</span>
                            <span className="comparison-card__total-amount">
                                $<AnimatedNumber end={6000} /> – $<AnimatedNumber end={18000} />
                            </span>
                        </div>
                    </div>
                </div>

                <div className="voice-ai__savings">
                    <div className="savings-card glass-strong">
                        <div className="savings-card__icon">🏦</div>
                        <div className="savings-card__content">
                            <h3 className="savings-card__title">
                                Save Up to $<AnimatedNumber end={49000} duration={2500} />+ Per Year
                            </h3>
                            <p className="savings-card__desc">
                                Because our Voice AI solutions run <strong>locally on Apple Silicon</strong>,
                                your patients' or clients' sensitive data never leaves your building.
                                Full HIPAA compliance out of the box — no legal liability from
                                third-party cloud providers.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
