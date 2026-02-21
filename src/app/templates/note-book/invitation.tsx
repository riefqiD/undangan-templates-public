"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, MapPin, Heart } from "lucide-react";
import { format } from "date-fns";
import RSVPForm from "@/app/[slug]/components/rsvp-form";
import WishesSection from "@/app/[slug]/components/wishes-section";
import BankCard from "@/app/[slug]/components/bank-card";
import GalleryGrid from "@/app/[slug]/components/gallery-grid";
import { normalizeGoogleMapsUrl } from "@/lib/google-maps-utils";
import { pickPaperClipAsset } from "@/lib/paper-clip-utils";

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

const useSoftReveal = <T extends HTMLElement>(threshold = 0.16) => {
    const ref = useRef<T | null>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold,
                rootMargin: "0px 0px -10% 0px",
            }
        );

        observer.observe(element);
        return () => observer.disconnect();
    }, [threshold]);

    return { ref, isVisible };
};

const SoftCurve = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" fillOpacity="1" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,112C672,96,768,96,864,112C960,128,1056,160,1152,160C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
    </svg>
);

const SoftCurveTop = ({ className }: { className?: string }) => (
    <svg className={className} viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"></path>
    </svg>
);

const NoteBookInvitation: React.FC<InvitationProps> = ({ wedding, invitee, wishes, slug }) => {
    const groomPhoto = wedding.groom_photo_url || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop";
    const bridePhoto = wedding.bride_photo_url || "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop";
    const coverImage = cleanText(
        wedding.cover_image_url,
        "https://images.unsplash.com/photo-1519225421980-715cb0202128?q=80&w=2000&auto=format&fit=crop"
    );

    const bankAccounts = Array.isArray(wedding.bank_accounts) ? wedding.bank_accounts.filter((b: any) => b.bank_name) : [];
    const galleryImages = (Array.isArray(wedding.gallery_images) ? wedding.gallery_images : [])
        .filter((image: unknown): image is string => typeof image === "string" && image.trim().length > 0);
    const themeConfig =
        wedding.theme_config && typeof wedding.theme_config === "object" && !Array.isArray(wedding.theme_config)
            ? wedding.theme_config
            : {};

    const groomName = cleanText(wedding.groom_name, "Groom");
    const brideName = cleanText(wedding.bride_name, "Bride");
    const groomShortName = firstName(wedding.groom_name, "Groom");
    const brideShortName = firstName(wedding.bride_name, "Bride");
    const inviteeName = cleanText(invitee?.name, "Honored Guest");
    const heroClipAsset = pickPaperClipAsset(`${slug}-${groomName}-${brideName}-hero`);
    const heroClipStyle = {
        ["--soft-clip-image" as string]: `url("${heroClipAsset}")`,
    } as React.CSSProperties;

    const coupleQuote =
        typeof themeConfig.couple_quote === "string" && themeConfig.couple_quote.trim().length > 0
            ? themeConfig.couple_quote.trim()
            : "And so we built a life we loved.";
    const groomBin = typeof themeConfig.groom_bin === "string" ? themeConfig.groom_bin.trim() : "";
    const brideBinti = typeof themeConfig.bride_binti === "string" ? themeConfig.bride_binti.trim() : "";
    const groomNickname = typeof themeConfig.groom_nickname === "string" ? themeConfig.groom_nickname.trim() : "";
    const brideNickname = typeof themeConfig.bride_nickname === "string" ? themeConfig.bride_nickname.trim() : "";
    const heroGroomName = groomNickname || groomShortName;
    const heroBrideName = brideNickname || brideShortName;

    const heroDate = formatDateValue(
        wedding.event_date || wedding.matrimony_date || wedding.reception_date,
        "EEEE, dd MMMM yyyy",
        format(new Date(), "EEEE, dd MMMM yyyy")
    );

    const matrimonyTitle = cleanText(wedding.matrimony_title, "Holy Matrimony");
    const receptionTitle = cleanText(wedding.reception_title, "Wedding Reception");

    const matrimonyDateTime = formatDateValue(
        wedding.matrimony_date || wedding.event_date,
        "EEEE, dd MMMM yyyy • HH:mm",
        "Date TBD"
    );
    const receptionDateTime = formatDateValue(
        wedding.reception_date || wedding.event_date,
        "EEEE, dd MMMM yyyy • HH:mm",
        "Date TBD"
    );

    const matrimonyLocation = cleanText(wedding.matrimony_location, cleanText(wedding.event_location, "Location TBD"));
    const receptionLocation = cleanText(wedding.reception_location, cleanText(wedding.event_location, "Location TBD"));
    const matrimonyAddress = cleanText(wedding.matrimony_address, cleanText(wedding.event_address));
    const receptionAddress = cleanText(wedding.reception_address, cleanText(wedding.event_address));

    const matrimonyMapUrl = normalizeGoogleMapsUrl(wedding.matrimony_map_url);
    const receptionMapUrl = normalizeGoogleMapsUrl(wedding.reception_map_url);
    const coupleReveal = useSoftReveal<HTMLElement>(0.18);
    const eventsReveal = useSoftReveal<HTMLElement>(0.16);
    const galleryReveal = useSoftReveal<HTMLElement>(0.16);
    const giftReveal = useSoftReveal<HTMLElement>(0.16);
    const rsvpReveal = useSoftReveal<HTMLElement>(0.16);
    const wishesReveal = useSoftReveal<HTMLElement>(0.16);

    return (
        <div className="note-book-template">
            <header className="soft-hero" style={{ backgroundImage: `url("${coverImage}")` }}>
                <div className="soft-hero-overlay" aria-hidden="true" />
                <div className="soft-glow soft-glow--top" aria-hidden="true" />
                <div className="soft-glow soft-glow--bottom" aria-hidden="true" />
                <div className="soft-hero-linework" aria-hidden="true">
                    <span className="soft-hero-line soft-hero-line--v1" />
                    <span className="soft-hero-line soft-hero-line--v2" />
                    <span className="soft-hero-line soft-hero-line--h1" />
                    <span className="soft-hero-line soft-hero-line--h2" />
                    <span className="soft-hero-node soft-hero-node--top" />
                    <span className="soft-hero-node soft-hero-node--bottom" />
                </div>

                <div className="soft-hero-shell" style={heroClipStyle}>
                    <p className="soft-hero-kicker">The Wedding Of</p>

                    <h1 className="soft-hero-title">
                        <span>{heroGroomName}</span>
                        <span className="soft-hero-amp">&</span>
                        <span>{heroBrideName}</span>
                    </h1>

                    <div className="soft-hero-divider" />

                    <p className="soft-hero-date">{heroDate}</p>

                    <div className="soft-hero-guest-chip">
                        <p className="soft-hero-guest-label">Invited Guest</p>
                        <p className="soft-hero-guest-name">{inviteeName}</p>
                    </div>
                </div>
            </header>

            <SoftCurve className="soft-curve soft-curve--hero-divider" />

            <section
                ref={coupleReveal.ref}
                className={`soft-section soft-section-couple soft-reveal-block soft-reveal-delay-1 ${coupleReveal.isVisible ? "is-visible" : ""}`}
            >
                <div className="soft-shell soft-shell--center">
                    <h2 className="soft-section-title">The Happy Couple</h2>

                    <div className="soft-couple-grid">
                        <article className="soft-couple-card-group">
                            <div className="soft-couple-card soft-couple-photo-card">
                                <img src={groomPhoto} alt="Groom" className="soft-couple-photo" />
                            </div>
                            <h3 className="soft-couple-name">{groomName}</h3>
                            {groomBin && <p className="soft-couple-lineage">{groomBin}</p>}
                            <p className="soft-couple-role">The Groom</p>
                        </article>

                        <Heart className="soft-couple-heart" size={32} />

                        <article className="soft-couple-card-group">
                            <div className="soft-couple-card soft-couple-photo-card">
                                <img src={bridePhoto} alt="Bride" className="soft-couple-photo" />
                            </div>
                            <h3 className="soft-couple-name">{brideName}</h3>
                            {brideBinti && <p className="soft-couple-lineage">{brideBinti}</p>}
                            <p className="soft-couple-role">The Bride</p>
                        </article>
                    </div>

                    <p className="soft-couple-quote">"{coupleQuote}"</p>
                </div>
            </section>

            <SoftCurveTop className="soft-curve soft-curve--top-divider" />

            <section
                ref={eventsReveal.ref}
                className={`soft-section soft-section-events soft-reveal-block soft-reveal-delay-2 ${eventsReveal.isVisible ? "is-visible" : ""}`}
            >
                <div className="soft-shell">
                    <h2 className="soft-section-title">Schedule of Events</h2>

                    <div className="soft-events-stack">
                        <article className="soft-event-card soft-event-card--matrimony">
                            <div className="soft-event-strip soft-event-strip--gold" />
                            <div className="soft-event-icon-wrap">
                                <Calendar size={40} />
                            </div>

                            <div className="soft-event-body">
                                <h3>{matrimonyTitle}</h3>
                                <p>{matrimonyDateTime}</p>
                                <div className="soft-event-location">
                                    <MapPin size={16} />
                                    <span>
                                        {matrimonyLocation}
                                        {matrimonyAddress && (
                                            <>
                                                <br />
                                                {matrimonyAddress}
                                            </>
                                        )}
                                    </span>
                                </div>
                            </div>

                            <div className="soft-event-action">
                                {matrimonyMapUrl && (
                                    <a
                                        href={matrimonyMapUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="soft-map-button soft-map-button--primary"
                                    >
                                        View Map
                                    </a>
                                )}
                            </div>
                        </article>

                        <article className="soft-event-card soft-event-card--reception">
                            <div className="soft-event-strip soft-event-strip--brown" />
                            <div className="soft-event-icon-wrap">
                                <Calendar size={40} />
                            </div>

                            <div className="soft-event-body">
                                <h3>{receptionTitle}</h3>
                                <p>{receptionDateTime}</p>
                                <div className="soft-event-location">
                                    <MapPin size={16} />
                                    <span>
                                        {receptionLocation}
                                        {receptionAddress && (
                                            <>
                                                <br />
                                                {receptionAddress}
                                            </>
                                        )}
                                    </span>
                                </div>
                            </div>

                            <div className="soft-event-action">
                                {receptionMapUrl && (
                                    <a
                                        href={receptionMapUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="soft-map-button soft-map-button--secondary"
                                    >
                                        View Map
                                    </a>
                                )}
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            <SoftCurve className="soft-curve soft-curve--bottom-divider" />

            <div className="soft-main-content">
                <section
                    id="gallery-section"
                    ref={galleryReveal.ref}
                    className={`soft-section soft-section-gallery soft-reveal-block soft-reveal-delay-1 ${galleryReveal.isVisible ? "is-visible" : ""}`}
                >
                    <div className="soft-shell soft-shell--center">
                        <h2 className="soft-section-title">Gallery</h2>
                        <p className="soft-section-description">Capturing our favorite moments before the celebration.</p>

                        <div className="soft-gallery-shell">
                            {galleryImages.length > 0 ? (
                                <GalleryGrid images={galleryImages} mode="marquee" />
                            ) : (
                                <div className="soft-gallery-empty">No photos available yet.</div>
                            )}
                        </div>
                    </div>
                </section>

                {bankAccounts.length > 0 && (
                    <section
                        ref={giftReveal.ref}
                        className={`soft-section soft-section-gift soft-reveal-block soft-reveal-delay-1 ${giftReveal.isVisible ? "is-visible" : ""}`}
                    >
                        <div className="soft-shell soft-shell--center">
                            <span className="soft-note-doodle soft-note-doodle--gift-heart" aria-hidden="true" />
                            <span className="soft-note-doodle soft-note-doodle--gift-scribble" aria-hidden="true" />
                            <h2 className="soft-section-title">Wedding Gift</h2>
                            <p className="soft-section-description">
                                For those who wish to send a gift, we have provided a digital envelope.
                            </p>
                            <div className="soft-bank-grid">
                                {bankAccounts.map((account: any, idx: number) => (
                                    <BankCard
                                        key={idx}
                                        account={account}
                                        variant="notebook"
                                        clipSeed={`${slug}-${account.bank_name}-${account.account_number}-${idx}`}
                                    />
                                ))}
                            </div>
                        </div>
                    </section>
                )}

                <section
                    ref={rsvpReveal.ref}
                    className={`soft-section soft-section-rsvp soft-reveal-block soft-reveal-delay-2 ${rsvpReveal.isVisible ? "is-visible" : ""}`}
                >
                    <div className="soft-shell soft-rsvp-shell">
                        <span className="soft-note-doodle soft-note-doodle--rsvp-heart" aria-hidden="true" />
                        <span className="soft-note-doodle soft-note-doodle--rsvp-scribble" aria-hidden="true" />
                        <h2 className="soft-section-title">Will You Attend?</h2>
                        <RSVPForm slug={slug} inviteeId={invitee?.id} />
                    </div>
                </section>

                <section
                    ref={wishesReveal.ref}
                    className={`soft-section soft-section-wishes soft-reveal-block soft-reveal-delay-1 ${wishesReveal.isVisible ? "is-visible" : ""}`}
                >
                    <div className="soft-shell soft-shell--center">
                        <span className="soft-note-doodle soft-note-doodle--wishes-heart" aria-hidden="true" />
                        <span className="soft-note-doodle soft-note-doodle--wishes-scribble" aria-hidden="true" />
                        <h2 className="soft-section-title">Best Wishes</h2>
                        <WishesSection slug={slug} wishes={wishes} />
                    </div>
                </section>

                <footer className="soft-footer">
                    <p>&copy; {new Date().getFullYear()} Undangan Online. Designed with Elegance.</p>
                </footer>
            </div>
        </div>
    );
};

export default NoteBookInvitation;
