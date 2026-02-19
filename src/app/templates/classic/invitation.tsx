"use client";

import React from "react";
import { Calendar, MapPin, Heart } from "lucide-react";
import { format } from "date-fns";
import Link from "next/link";
import RSVPForm from "@/app/[slug]/components/rsvp-form";
import WishesSection from "@/app/[slug]/components/wishes-section";
import BankCard from "@/app/[slug]/components/bank-card";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

interface InvitationProps {
    wedding: any;
    invitee: any;
    wishes: any[];
    slug: string;
}

const ClassicInvitation: React.FC<InvitationProps> = ({ wedding, invitee, wishes, slug }) => {
    const groomPhoto = wedding.groom_photo_url || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop";
    const bridePhoto = wedding.bride_photo_url || "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop";

    const bankAccounts = Array.isArray(wedding.bank_accounts) ? wedding.bank_accounts.filter((b: any) => b.bank_name) : [];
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

    const heroAnim = useScrollAnimation();
    const coupleAnim = useScrollAnimation();
    const eventAnim = useScrollAnimation();
    const bankAnim = useScrollAnimation();
    const rsvpAnim = useScrollAnimation();
    const wishesAnim = useScrollAnimation();

    return (
        <div className="classic-template">
            <header
                className="classic-hero"
                style={{
                    backgroundImage: `url("${wedding.cover_image_url || "https://images.unsplash.com/photo-1519225421980-715cb0202128?q=80&w=2000&auto=format&fit=crop"}")`
                }}
            >
                <div className="classic-hero-overlay" />

                <div
                    ref={heroAnim.ref}
                    className={`classic-hero-content ${heroAnim.isVisible ? "is-visible animate-fade-in-up" : ""}`}
                >
                    <p className="classic-hero-kicker">The Wedding Of</p>

                    <h1 className="classic-hero-title">
                        {wedding.groom_name && wedding.bride_name
                            ? `${wedding.groom_name.split(" ")[0]} & ${wedding.bride_name.split(" ")[0]}`
                            : "Romeo & Juliet"}
                    </h1>

                    <div className="classic-hero-date-row">
                        <span className="classic-hero-date-line" />
                        <span>
                            {wedding.event_date
                                ? format(new Date(wedding.event_date), "dd MMMM yyyy")
                                : format(new Date(), "dd MMMM yyyy")}
                        </span>
                        <span className="classic-hero-date-line" />
                    </div>

                    <div className="classic-guest-chip animate-fade-in-up">
                        <p className="classic-guest-label">Dear Mr./Mrs./Ms.</p>
                        <p className="classic-guest-name">{invitee.name}</p>
                    </div>
                </div>
            </header>

            <section className="classic-section classic-section-couple">
                <div
                    ref={coupleAnim.ref}
                    className={`classic-section-shell classic-fade-block ${coupleAnim.isVisible ? "is-visible" : ""}`}
                >
                    <div className="classic-couple-head">
                        <Heart className="classic-couple-icon" size={32} />
                        <h2 className="classic-section-title">Groom & Bride</h2>
                        <p className="classic-couple-quote">"{coupleQuote}"</p>
                    </div>

                    <div className="classic-couple-grid">
                        <article className="classic-couple-person">
                            <div className="classic-person-photo-wrap">
                                <img src={groomPhoto} alt="Groom" className="classic-person-photo" />
                            </div>
                            <h3 className="classic-person-name">{wedding.groom_name || "Romeo Montague"}</h3>
                            {groomBin && <p className="classic-person-lineage">{groomBin}</p>}
                            <p className="classic-person-role">The Groom</p>
                        </article>

                        <article className="classic-couple-person">
                            <div className="classic-person-photo-wrap">
                                <img src={bridePhoto} alt="Bride" className="classic-person-photo" />
                            </div>
                            <h3 className="classic-person-name">{wedding.bride_name || "Juliet Capulet"}</h3>
                            {brideBinti && <p className="classic-person-lineage">{brideBinti}</p>}
                            <p className="classic-person-role">The Bride</p>
                        </article>
                    </div>
                </div>
            </section>

            <section className="classic-section classic-section-events">
                <div
                    ref={eventAnim.ref}
                    className={`classic-section-shell classic-events-shell classic-fade-block ${eventAnim.isVisible ? "is-visible" : ""}`}
                >
                    <h2 className="classic-section-title">Save The Date</h2>

                    <div className="classic-events-grid">
                        <article className="classic-event-card">
                            <div className="classic-event-head">
                                <Calendar size={24} />
                                <h3>{wedding.matrimony_title || "Holy Matrimony"}</h3>
                            </div>

                            <p className="classic-event-meta">
                                {wedding.matrimony_date
                                    ? format(new Date(wedding.matrimony_date), "EEEE, dd MMMM yyyy")
                                    : wedding.event_date
                                        ? format(new Date(wedding.event_date), "EEEE, dd MMMM yyyy")
                                        : "Saturday, 25 October 2025"}
                            </p>

                            <p className="classic-event-meta">
                                {wedding.matrimony_date
                                    ? format(new Date(wedding.matrimony_date), "hh:mm a")
                                    : wedding.event_date
                                        ? format(new Date(wedding.event_date), "hh:mm a")
                                        : "09:00 AM"}
                            </p>

                            <div className="classic-event-location">
                                <MapPin size={16} />
                                <p>
                                    {wedding.matrimony_location || wedding.event_location || "Cathedral of Santa Maria del Fiore"}
                                    <br />
                                    {wedding.matrimony_address || wedding.event_address || "Florence, Italy"}
                                </p>
                            </div>

                            {wedding.matrimony_map_url && (
                                <a
                                    href={wedding.matrimony_map_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="classic-map-link"
                                >
                                    <MapPin size={14} />
                                    View on Google Maps
                                </a>
                            )}
                        </article>

                        <article className="classic-event-card">
                            <div className="classic-event-head">
                                <Calendar size={24} />
                                <h3>{wedding.reception_title || "Wedding Reception"}</h3>
                            </div>

                            <p className="classic-event-meta">
                                {wedding.reception_date
                                    ? format(new Date(wedding.reception_date), "EEEE, dd MMMM yyyy")
                                    : wedding.event_date
                                        ? format(new Date(wedding.event_date), "EEEE, dd MMMM yyyy")
                                        : "Saturday, 25 October 2025"}
                            </p>

                            <p className="classic-event-meta">
                                {wedding.reception_date
                                    ? format(new Date(wedding.reception_date), "hh:mm a")
                                    : "Follows Matrimony"}
                            </p>

                            <div className="classic-event-location">
                                <MapPin size={16} />
                                <p>
                                    {wedding.reception_location || wedding.event_location || "Villa Cora"}
                                    <br />
                                    {wedding.reception_address || wedding.event_address || "Florence, Italy"}
                                </p>
                            </div>

                            {wedding.reception_map_url && (
                                <a
                                    href={wedding.reception_map_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="classic-map-link"
                                >
                                    <MapPin size={14} />
                                    View on Google Maps
                                </a>
                            )}
                        </article>
                    </div>
                </div>
            </section>

            {bankAccounts.length > 0 && (
                <section className="classic-section classic-section-gift">
                    <div
                        ref={bankAnim.ref}
                        className={`classic-section-shell classic-fade-block ${bankAnim.isVisible ? "is-visible" : ""}`}
                    >
                        <h2 className="classic-section-title">Wedding Gift</h2>
                        <p className="classic-section-description">
                            Your presence is the greatest gift of all. However, if you wish to honor us with a gift,
                            a digital envelope is available.
                        </p>

                        <div className="classic-bank-list">
                            {bankAccounts.map((account: any, idx: number) => (
                                <BankCard key={idx} account={account} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <section className="classic-section classic-section-rsvp">
                <div
                    ref={rsvpAnim.ref}
                    className={`classic-section-shell classic-fade-block ${rsvpAnim.isVisible ? "is-visible" : ""}`}
                >
                    <RSVPForm slug={slug} inviteeId={invitee.id} />
                </div>
            </section>

            <section className="classic-section classic-section-wishes">
                <div
                    ref={wishesAnim.ref}
                    className={`classic-section-shell classic-fade-block ${wishesAnim.isVisible ? "is-visible" : ""}`}
                >
                    <WishesSection slug={slug} wishes={wishes} />
                </div>
            </section>

            <footer className="classic-footer">
                <p>&copy; {new Date().getFullYear()} Undangan Online. Created with ❤️.</p>
                <div>
                    <Link href="/" className="classic-footer-link">
                        Create your own invitation
                    </Link>
                </div>
            </footer>
        </div>
    );
};

export default ClassicInvitation;
