import {
    ArrowUpRight,
    Check,
    CreditCard,
    LockKeyhole,
    Pause,
    Play,
    ShieldCheck,
    Sparkles,
    TrendingUp,
} from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";

import demoVideo from "@/assets/monetell-demo.mp4";
import { ModeToggle } from "@/components/mode-toggle";

import "./landing-page-design.css";

const featureCards = [
    {
        eyebrow: "UPLOAD & UNDERSTAND",
        title: "One-Tap Statement Analysis",
        description:
            "Upload your bank statement in PDF format and get an instant breakdown of your transactions. No manual categorization or spreadsheet work required.",
        visual: "statement",
    },
    {
        eyebrow: "AI-POWERED CATEGORIZATION",
        title: "AI-Powered Merchant Detection",
        description:
            "Automatically identifies merchants, payment methods, and spending categories using AI-powered transaction parsing for accurate financial insights.",
        visual: "merchants",
    },
    {
        eyebrow: "INSIGHTS THAT MATTER",
        title: "Interactive Spending Insights",
        description:
            "Visualize your expenses with intuitive charts, category-wise analysis, monthly trends, and detailed spending summaries to understand where your money goes.",
        visual: "insights",
    },
] as const;

const bars = [28, 42, 34, 60, 46, 71, 54, 80, 66, 92, 73, 100];

function Brand() {
    return (
        <Link className="landing-brand" to="/" aria-label="Monetell home">
            <span className="landing-brand-mark" aria-hidden="true">
                M
            </span>
            <span>monetell</span>
        </Link>
    );
}

function ReviewProof() {
    return (
        <div className="landing-proof">
            <div className="landing-avatars" aria-hidden="true">
                <span>AM</span>
                <span>RK</span>
                <span>SP</span>
                <span>JD</span>
                <span>+</span>
            </div>
            <div className="landing-rating">
                <div className="landing-stars" aria-label="5 out of 5 stars">
                    ★★★★★ <strong>5.0</strong>
                </div>
                <span>from 25+ reviews</span>
            </div>
        </div>
    );
}

function ProductDemoVideo() {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);

    const togglePlayback = () => {
        const video = videoRef.current;
        if (!video) return;

        if (video.paused) {
            void video.play().catch((error: unknown) => {
                console.error("Unable to play the Monetell product demo.", error);
            });
        } else {
            video.pause();
        }
    };

    return (
        <div className="showcase-video">
            <video
                ref={videoRef}
                src={demoVideo}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Monetell product demo"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
            />
            <span className="showcase-video-label">
                <span />
                PRODUCT PREVIEW
            </span>
            <button
                type="button"
                className="showcase-video-toggle"
                onClick={togglePlayback}
                aria-label={`${isPlaying ? "Pause" : "Play"} product demo`}
                aria-pressed={isPlaying}
            >
                {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                <span>{isPlaying ? "Pause" : "Play"} preview</span>
            </button>
        </div>
    );
}

function ShowcaseHighlights() {
    return (
        <ul className="showcase-highlights">
            <li>
                <Check size={14} />
                <span>Understand where your money goes</span>
            </li>
            <li>
                <Check size={14} />
                <span>Spot patterns before they grow</span>
            </li>
            <li>
                <Check size={14} />
                <span>Make your next move with confidence</span>
            </li>
        </ul>
    );
}

function StatementVisual() {
    return (
        <div className="feature-visual statement-visual" aria-hidden="true">
            <div className="statement-file">
                <span className="statement-file-icon">
                    <CreditCard size={19} />
                </span>
                <span className="statement-file-copy">
                    <strong>Bank statement.pdf</strong>
                    <small>PDF document · 2.4 MB</small>
                </span>
                <Check size={16} className="statement-check" />
            </div>
            <div className="statement-upload">
                <span>Statement uploaded</span>
                <strong>Ready to analyze</strong>
                <span className="statement-progress"><i /></span>
            </div>
            <div className="statement-button">
                View breakdown <ArrowUpRight size={13} />
            </div>
        </div>
    );
}

function MerchantsVisual() {
    return (
        <div className="feature-visual merchants-visual" aria-hidden="true">
            <div className="merchant-visual-heading">
                <span>Merchants, automatically recognized</span>
                <span>•••</span>
            </div>
            {[
                ["Grocery", "Fresh Market", "-$64.83", "merchant-green"],
                ["Coffee & Cafe", "Daily Grind", "-$8.40", "merchant-orange"],
                ["Monthly service", "Streamly", "-$14.99", "merchant-blue"],
            ].map(([label, merchant, amount, color]) => (
                <div className="merchant-row" key={label}>
                    <span className={`merchant-icon ${color}`}>
                        <span />
                    </span>
                    <span className="merchant-copy">
                        <strong>{label}</strong>
                        <small>{merchant}</small>
                    </span>
                    <strong className="merchant-amount">{amount}</strong>
                </div>
            ))}
        </div>
    );
}

function InsightsVisual() {
    return (
        <div className="feature-visual insights-visual" aria-hidden="true">
            <div className="insights-heading">
                <span>Dining & takeaway</span>
                <strong>−18%</strong>
            </div>
            <div className="insights-chart">
                {bars.slice(0, 8).map((height, index) => (
                    <span
                        className={index === 6 ? "insight-bar insight-bar-highlight" : "insight-bar"}
                        key={index}
                        style={{ height: `${height}%` }}
                    />
                ))}
            </div>
            <div className="insights-labels">
                <span>W1</span>
                <span>W2</span>
                <span>W3</span>
                <span>W4</span>
            </div>
        </div>
    );
}

function FeatureVisual({ type }: { type: (typeof featureCards)[number]["visual"] }) {
    if (type === "statement") return <StatementVisual />;
    if (type === "merchants") return <MerchantsVisual />;
    return <InsightsVisual />;
}

function AgentConversation() {
    return (
        <div
            className="agent-chat"
            role="img"
            aria-label="Example conversation with the Monetell finance assistant"
        >
            <div className="agent-chat-header">
                <span className="agent-chat-avatar"><Sparkles size={13} /></span>
                <span><strong>Monetell AI</strong><small>Here to help</small></span>
                <i />
            </div>
            <div className="agent-message agent-message-user">
                How can I spend less on eating out?
            </div>
            <div className="agent-message agent-message-assistant">
                You spent 18% less on dining this month. Keep choosing home meals twice
                a week to stay on track.
            </div>
            <div className="agent-suggestions">
                <span>Show my subscriptions</span>
                <span>Where can I save?</span>
            </div>
            <div className="agent-input">
                <span>Ask about your finances...</span>
                <span><ArrowUpRight size={14} /></span>
            </div>
        </div>
    );
}

function LandingPageDesign() {
    return (
        <main className="landing-page">
            <header className="landing-header">
                <div className="landing-header-inner">
                    <Brand />
                    <nav className="landing-nav" aria-label="Main navigation">
                        <a href="#product">Product</a>
                        <a href="#features">Features</a>
                        <a href="#how-it-works">How it works</a>
                    </nav>
                    <div className="landing-header-actions">
                        <ModeToggle />
                        <Link className="landing-login" to="/auth">
                            Log in
                        </Link>
                        <Link className="landing-pill landing-pill-dark landing-signup" to="/auth">
                            Sign Up
                        </Link>
                    </div>
                </div>
            </header>

            <section className="landing-hero" id="product">
                <div className="landing-announcement">
                    <Sparkles size={13} />
                    <span>A little more clarity, every day.</span>
                </div>
                <h1>AI-Powered<br />Personal Finance</h1>
                <p className="landing-hero-copy">
                    Securely analyze your expenses, discover spending patterns, and get
                    personalized recommendations for smarter financial decisions.
                </p>
                <div className="landing-hero-actions">
                    <Link className="landing-pill landing-pill-dark" to="/auth">
                        Sign Up
                    </Link>
                    <Link className="landing-pill landing-pill-outline" to="/app">
                        Get Started
                    </Link>
                </div>
                <ReviewProof />

                <div className="landing-product-showcase" id="how-it-works">
                    <div className="showcase-copy">
                        <span className="showcase-eyebrow">YOUR MONEY, AT A GLANCE</span>
                        <h2>Less guesswork.<br />More possibility.</h2>
                        <p>Meet your finances in a whole new light.</p>
                        <ShowcaseHighlights />
                        <div className="showcase-note">
                            <span><TrendingUp size={16} /></span>
                            <span>
                                <strong>Clarity that adds up</strong>
                                <small>A better money habit starts here</small>
                            </span>
                        </div>
                    </div>
                    <ProductDemoVideo />
                </div>
                <p className="showcase-caption">
                    A clearer picture. A calmer relationship with money.
                </p>
            </section>

            <section className="landing-features" id="features">
                <div className="landing-section-heading">
                    <span>Features</span>
                    <h2>Everything you need to<br />understand your spending</h2>
                </div>
                <div className="feature-grid">
                    {featureCards.map((feature) => (
                        <article className="feature-card" key={feature.title}>
                            <FeatureVisual type={feature.visual} />
                            <span className="feature-eyebrow">{feature.eyebrow}</span>
                            <h3>{feature.title}</h3>
                            <p>{feature.description}</p>
                        </article>
                    ))}
                    <article className="feature-card feature-card-wide agent-card">
                        <div className="agent-copy">
                            <span className="feature-eyebrow">YOUR PERSONAL FINANCE AI</span>
                            <h3>Personal Finance AI Agent</h3>
                            <p>
                                Ask anything about your finances, explore spending patterns,
                                compare trends, and get personalized insights that make your
                                financial goals easier to reach.
                            </p>
                        </div>
                        <AgentConversation />
                    </article>
                    <article
                        className="feature-card feature-card-wide security-card"
                        id="privacy"
                    >
                        <div className="security-copy">
                            <span className="feature-eyebrow">YOUR DATA, YOUR CONTROL</span>
                            <h3>Private &amp; Secure</h3>
                            <p>
                                Your financial data is encrypted and processed securely. We
                                prioritize your privacy so you stay in complete control of
                                your banking information.
                            </p>
                        </div>
                        <div className="security-panel">
                            <span className="security-emblem"><ShieldCheck size={30} /></span>
                            <strong>Private by design.</strong>
                            <span className="security-line"><LockKeyhole size={11} /> Your data stays yours</span>
                            <span className="security-verified"><Check size={11} /> Always encrypted</span>
                        </div>
                    </article>
                </div>
                <div className="privacy-note">
                    <LockKeyhole size={13} />
                    <span>Your finances are personal. Your data stays that way.</span>
                </div>
            </section>

            <footer className="landing-footer">
                <div className="footer-cta">
                    <div>
                        <span className="footer-eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
                        <h2>Make room for<br />a better money story.</h2>
                    </div>
                    <Link className="footer-cta-button" to="/auth">
                        Sign Up <ArrowUpRight size={15} />
                    </Link>
                </div>
                <div className="footer-bottom">
                    <div className="footer-brand-block">
                        <Brand />
                        <p>A little clarity goes a long way.</p>
                    </div>
                    <nav className="footer-links" aria-label="Footer navigation">
                        <a href="#product">Product</a>
                        <a href="#features">Features</a>
                        <a href="#privacy">Privacy</a>
                        <a href="#terms">Terms</a>
                    </nav>
                    <small>© 2026 Monetell. All rights reserved.</small>
                </div>
            </footer>
        </main>
    );
}

export default LandingPageDesign;
