"use client";

import React, { useEffect, useRef } from "react";
import { Calendar, Clock3, Heart, MapPin } from "lucide-react";
import { format } from "date-fns";
import RSVPForm from "@/app/[slug]/components/rsvp-form";
import WishesSection from "@/app/[slug]/components/wishes-section";
import BankCard from "@/app/[slug]/components/bank-card";
import GalleryGrid from "@/app/[slug]/components/gallery-grid";

interface InvitationProps {
    wedding: any;
    invitee: any;
    wishes: any[];
    slug: string;
}

const cleanText = (value: unknown, fallback = "") => {
    if (typeof value !== "string") return fallback;
    const trimmed = value.trim();
    return trimmed.length > 0 ? trimmed : fallback;
};

const firstName = (value: unknown, fallback: string) => {
    const fullName = cleanText(value, fallback);
    return fullName.split(" ")[0] || fallback;
};

const formatDateValue = (value: unknown, dateFormat: string, fallback: string) => {
    if (typeof value !== "string" || value.trim().length === 0) return fallback;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return fallback;
    return format(date, dateFormat);
};

const ScrollDepthInvitation: React.FC<InvitationProps> = ({ wedding, invitee, wishes, slug }) => {
    const templateRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const root = templateRef.current;
        if (!root) return;

        const reduceMotionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (reduceMotionMedia.matches) {
            root.style.setProperty("--warp-progress", "0");
            root.style.setProperty("--hero-lift", "0");
            root.style.setProperty("--hero-fade", "0");
            root.style.setProperty("--hero-zoom", "0");
            root.style.setProperty("--dark-reveal", "0");
            return;
        }

        let rafId = 0;

        const updateWarpProgress = () => {
            rafId = 0;
            const maxDistance = Math.max(window.innerHeight * 1.55, 1);
            const rawProgress = Math.min(1, Math.max(0, window.scrollY / maxDistance));
            const easedProgress = 1 - Math.pow(1 - rawProgress, 2.1);
            const heroMotion = Math.min(1, easedProgress / 0.35);
            const darkReveal = Math.min(1, Math.max(0, (easedProgress - 0.35) / 0.65));

            root.style.setProperty("--warp-progress", easedProgress.toFixed(4));
            root.style.setProperty("--hero-lift", heroMotion.toFixed(4));
            root.style.setProperty("--hero-fade", heroMotion.toFixed(4));
            root.style.setProperty("--hero-zoom", heroMotion.toFixed(4));
            root.style.setProperty("--dark-reveal", darkReveal.toFixed(4));
        };

        const requestUpdate = () => {
            if (rafId !== 0) return;
            rafId = window.requestAnimationFrame(updateWarpProgress);
        };

        const handlePreferenceChange = () => {
            if (reduceMotionMedia.matches) {
                root.style.setProperty("--warp-progress", "0");
                root.style.setProperty("--hero-lift", "0");
                root.style.setProperty("--hero-fade", "0");
                root.style.setProperty("--hero-zoom", "0");
                root.style.setProperty("--dark-reveal", "0");
                return;
            }
            requestUpdate();
        };

        updateWarpProgress();
        window.addEventListener("scroll", requestUpdate, { passive: true });
        window.addEventListener("resize", requestUpdate);
        if (typeof reduceMotionMedia.addEventListener === "function") {
            reduceMotionMedia.addEventListener("change", handlePreferenceChange);
        } else {
            reduceMotionMedia.addListener(handlePreferenceChange);
        }

        return () => {
            if (rafId !== 0) {
                window.cancelAnimationFrame(rafId);
            }
            window.removeEventListener("scroll", requestUpdate);
            window.removeEventListener("resize", requestUpdate);
            if (typeof reduceMotionMedia.removeEventListener === "function") {
                reduceMotionMedia.removeEventListener("change", handlePreferenceChange);
            } else {
                reduceMotionMedia.removeListener(handlePreferenceChange);
            }
        };
    }, []);

    const groomPhoto = wedding.groom_photo_url || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop";
    const bridePhoto = wedding.bride_photo_url || "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop";
    const heroImage = cleanText(
        wedding.cover_image_url,
        "https://images.pexels.com/photos/818649/pexels-photo-818649.jpeg?auto=compress&cs=tinysrgb&w=1600"
    );

    const bankAccounts = Array.isArray(wedding.bank_accounts) ? wedding.bank_accounts.filter((b: any) => b.bank_name) : [];
    const galleryImages = (Array.isArray(wedding.gallery_images) ? wedding.gallery_images : [])
        .filter((image: unknown): image is string => typeof image === "string" && image.trim().length > 0);
    const themeConfig =
        wedding.theme_config && typeof wedding.theme_config === "object" && !Array.isArray(wedding.theme_config)
            ? wedding.theme_config
            : {};

    const coupleQuote =
        typeof themeConfig.couple_quote === "string" && themeConfig.couple_quote.trim().length > 0
            ? themeConfig.couple_quote.trim()
            : "And so we built a life we loved.";

    const groomBin = typeof themeConfig.groom_bin === "string" ? themeConfig.groom_bin.trim() : "";
    const brideBinti = typeof themeConfig.bride_binti === "string" ? themeConfig.bride_binti.trim() : "";

    const groomName = cleanText(wedding.groom_name, "Groom");
    const brideName = cleanText(wedding.bride_name, "Bride");
    const groomShortName = firstName(wedding.groom_name, "Groom");
    const brideShortName = firstName(wedding.bride_name, "Bride");
    const inviteeName = cleanText(invitee?.name, "Honored Guest");

    const eventYear = (() => {
        if (typeof wedding.event_date !== "string") return new Date().getFullYear();
        const date = new Date(wedding.event_date);
        if (Number.isNaN(date.getTime())) return new Date().getFullYear();
        return date.getFullYear();
    })();
    const eventYearTail = String(eventYear).slice(-2);

    const mainDate = formatDateValue(
        wedding.event_date,
        "EEEE, dd MMMM yyyy",
        format(new Date(), "EEEE, dd MMMM yyyy")
    );

    const matrimonyDate = formatDateValue(
        wedding.matrimony_date || wedding.event_date,
        "EEEE, dd MMMM yyyy",
        "Date TBD"
    );
    const matrimonyTime = formatDateValue(
        wedding.matrimony_date || wedding.event_date,
        "HH:mm",
        "09:00"
    );
    const receptionDate = formatDateValue(
        wedding.reception_date || wedding.event_date,
        "EEEE, dd MMMM yyyy",
        "Date TBD"
    );
    const receptionTime = formatDateValue(
        wedding.reception_date,
        "HH:mm",
        "18:00"
    );

    const matrimonyTitle = cleanText(wedding.matrimony_title, "Holy Matrimony");
    const receptionTitle = cleanText(wedding.reception_title, "Wedding Reception");

    const matrimonyLocation = cleanText(wedding.matrimony_location, cleanText(wedding.event_location, "Location TBD"));
    const receptionLocation = cleanText(wedding.reception_location, cleanText(wedding.event_location, "Location TBD"));
    const matrimonyAddress = cleanText(wedding.matrimony_address, cleanText(wedding.event_address));
    const receptionAddress = cleanText(wedding.reception_address, cleanText(wedding.event_address));

    const matrimonyMapUrl = cleanText(wedding.matrimony_map_url);
    const receptionMapUrl = cleanText(wedding.reception_map_url);

    const scrollToCoupleSection = () => {
        const section = document.getElementById("couple-section");
        if (!section) return;
        section.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    return (
        <div className="scroll-depth-template" ref={templateRef}>
            <section className="hero-stage hero-stage--photo">
                <div className="hero-layer hero-photo" style={{ backgroundImage: `url("${heroImage}")` }} aria-hidden="true" />
                <div className="hero-layer hero-gallery-bg" aria-hidden="true" />
                <div className="hero-layer hero-rings-wrap" aria-hidden="true">
                    <span className="hero-ring hero-ring--left" />
                    <span className="hero-ring hero-ring--right" />
                </div>
                <div className="hero-layer hero-sphere-shadow" aria-hidden="true" />

                <div className="hero-layer hero-sphere-wrap" aria-hidden="true">
                    <div className="hero-sphere">
                        <svg className="hero-sphere-mesh" viewBox="0 0 320 320" preserveAspectRatio="xMidYMid meet">
                            <defs>
                                <pattern id="hero-mesh-grid" width="16" height="16" patternUnits="userSpaceOnUse">
                                    <path d="M0 8L8 0L16 8L8 16Z" fill="none" stroke="rgba(44,56,78,0.34)" strokeWidth="0.8" />
                                    <path d="M0 0L16 16M16 0L0 16" fill="none" stroke="rgba(44,56,78,0.22)" strokeWidth="0.6" />
                                </pattern>
                            </defs>
                            <circle cx="160" cy="160" r="146" fill="url(#hero-mesh-grid)" />
                            <circle cx="160" cy="160" r="146" fill="none" stroke="rgba(255,255,255,0.72)" strokeWidth="8" />
                            <ellipse cx="136" cy="120" rx="82" ry="52" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="3" />
                            <ellipse cx="186" cy="188" rx="70" ry="44" fill="none" stroke="rgba(23,35,58,0.22)" strokeWidth="2.4" />
                        </svg>
                    </div>
                </div>

                <div className="hero-caption">
                    <p className="hero-kicker">The Wedding Of</p>
                    <div className="hero-title-row">
                        <span className="hero-year hero-year--left">20</span>
                        <h1 className="hero-title">
                            {groomShortName}
                            <span className="hero-title-amp">&</span>
                            {brideShortName}
                        </h1>
                        <span className="hero-year hero-year--right">{eventYearTail}</span>
                    </div>
                    <p className="hero-date">{mainDate}</p>
                    <p className="hero-guest">
                        <span>Dear,</span>
                        <strong>{inviteeName}</strong>
                    </p>
                </div>

                <div className="hero-cta-wrap">
                    <button type="button" className="hero-cta" onClick={scrollToCoupleSection}>
                        Start exploring
                    </button>
                </div>
                <p className="hero-scroll">Scroll to continue</p>
            </section>

            <div className="chapter-stack">
                <section id="couple-section" className="chapter chapter-couple">
                    <div className="chapter-head">
                        <Heart className="chapter-icon" />
                        <h2>Groom & Bride</h2>
                        <p className="chapter-subtitle">"{coupleQuote}"</p>
                    </div>

                    <div className="couple-grid">
                        <article className="couple-card">
                            <div className="couple-photo">
                                <img src={groomPhoto} alt="Groom" />
                            </div>
                            <h3 className="couple-name">{groomName}</h3>
                            {groomBin && <p className="couple-lineage">{groomBin}</p>}
                            <p className="couple-role">The Groom</p>
                        </article>

                        <article className="couple-card">
                            <div className="couple-photo">
                                <img src={bridePhoto} alt="Bride" />
                            </div>
                            <h3 className="couple-name">{brideName}</h3>
                            {brideBinti && <p className="couple-lineage">{brideBinti}</p>}
                            <p className="couple-role">The Bride</p>
                        </article>
                    </div>
                </section>

                <section className="chapter chapter-events">
                    <div className="chapter-title-row">
                        <h2>Event Timeline</h2>
                        <span>Save The Date</span>
                    </div>

                    <div className="event-rail">
                        <article className="event-track event-track--matrimony">
                            <span className="event-node" aria-hidden="true" />
                            <div className="event-card event-card--matrimony">
                                <span className="event-label">
                                    <Heart size={14} /> Ceremony
                                </span>
                                <h3 className="event-title">{matrimonyTitle}</h3>

                                <div className="event-detail-list">
                                    <div className="event-detail">
                                        <Calendar />
                                        <div>{matrimonyDate}</div>
                                    </div>
                                    <div className="event-detail">
                                        <Clock3 />
                                        <div>{matrimonyTime}</div>
                                    </div>
                                    <div className="event-detail">
                                        <MapPin />
                                        <div>
                                            <strong>{matrimonyLocation}</strong>
                                            {matrimonyAddress && <span>{matrimonyAddress}</span>}
                                        </div>
                                    </div>
                                </div>

                                {matrimonyMapUrl && (
                                    <a href={matrimonyMapUrl} target="_blank" rel="noopener noreferrer" className="event-map-link">
                                        Open Map
                                    </a>
                                )}
                            </div>
                        </article>

                        <article className="event-track event-track--reception">
                            <span className="event-node" aria-hidden="true" />
                            <div className="event-card event-card--reception">
                                <span className="event-label">
                                    <Heart size={14} /> Reception
                                </span>
                                <h3 className="event-title">{receptionTitle}</h3>

                                <div className="event-detail-list">
                                    <div className="event-detail">
                                        <Calendar />
                                        <div>{receptionDate}</div>
                                    </div>
                                    <div className="event-detail">
                                        <Clock3 />
                                        <div>{receptionTime}</div>
                                    </div>
                                    <div className="event-detail">
                                        <MapPin />
                                        <div>
                                            <strong>{receptionLocation}</strong>
                                            {receptionAddress && <span>{receptionAddress}</span>}
                                        </div>
                                    </div>
                                </div>

                                {receptionMapUrl && (
                                    <a href={receptionMapUrl} target="_blank" rel="noopener noreferrer" className="event-map-link">
                                        Open Map
                                    </a>
                                )}
                            </div>
                        </article>
                    </div>
                </section>

                <section id="gallery-section" className="chapter chapter-gallery chapter-light">
                    <p className="chapter-kicker chapter-kicker-dark">Gallery</p>
                    <h2 className="chapter-title chapter-title-dark">Our Moments</h2>
                    <p className="chapter-description chapter-description-dark">
                        Capturing moments before the celebration.
                    </p>

                    {galleryImages.length > 0 ? (
                        <GalleryGrid images={galleryImages} />
                    ) : (
                        <div className="gallery-empty">No photos available yet.</div>
                    )}
                </section>

                {bankAccounts.length > 0 && (
                    <section className="chapter chapter-gift">
                        <p className="chapter-kicker">Wedding Gift</p>
                        <h2 className="chapter-title">Digital Envelope</h2>
                        <p className="chapter-description">
                            Your presence is the greatest gift. If you wish to share a token of love, the digital envelope is available below.
                        </p>
                        <div className="gift-layout">
                            {bankAccounts.map((account: any, idx: number) => (
                                <BankCard key={idx} account={account} />
                            ))}
                        </div>
                    </section>
                )}

                <section className="chapter chapter-rsvp">
                    <p className="chapter-kicker">RSVP</p>
                    <h2 className="chapter-title">Confirm Your Attendance</h2>
                    <p className="chapter-description">Please let us know your attendance so we can prepare the best celebration for you.</p>
                    <RSVPForm slug={slug} inviteeId={invitee.id} />
                </section>

                <section className="chapter chapter-wishes chapter-light">
                    <p className="chapter-kicker chapter-kicker-dark">Wishes</p>
                    <h2 className="chapter-title chapter-title-dark">Prayer & Wishes</h2>
                    <p className="chapter-description chapter-description-dark">Write your warm messages and blessings for the bride and groom.</p>
                    <WishesSection slug={slug} wishes={wishes} />
                </section>
            </div>

            <footer className="footer">{new Date().getFullYear()} Undangan Online</footer>
        </div>
    );
};

export default ScrollDepthInvitation;
