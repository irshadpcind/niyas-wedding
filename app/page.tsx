import Image from "next/image";
import { CalendarPlus, Heart, MapPin, Navigation } from "lucide-react";
import { Countdown } from "@/components/countdown";
import { HeartDateReveal } from "@/components/heart-date-reveal";
import { InvitationGate } from "@/components/invitation-gate";
import { LockedMoment } from "@/components/locked-moment";
import { MusicPlayer } from "@/components/music-player";
import { Reveal } from "@/components/reveal";
import { TapBursts } from "@/components/tap-bursts";

const mapsUrl = "https://www.google.com/maps/dir/?api=1&destination=11.18177,76.03306";

function FloralCorner({ className }: { className: string }) {
  return (
    <div className={`floral-corner ${className}`} aria-hidden="true">
      <Image src="/images/floral-card.svg" alt="" width={750} height={500} />
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <InvitationGate />
      <TapBursts />
      <MusicPlayer />

      <section className="hero" id="invitation" aria-labelledby="hero-title">
        <div className="hero-full-photo" aria-hidden="true">
          <Image
            src="/images/niyas-salha.jpg"
            alt=""
            fill
            preload
            sizes="100vw"
            className="hero-image"
          />
        </div>
        <div className="hero-photo-shade" />

        <div className="hero-content">
          <p className="tiny-caps hero-kicker">The invitation is open</p>
          <h1 id="hero-title">
            <span>Niyas</span>
            <em>&amp;</em>
            <span>Salha</span>
          </h1>
          <p className="hero-note">are getting married!</p>
          <a className="scroll-love" href="#reveal">
            Scroll to reveal our date <span>↓</span>
          </a>
        </div>
      </section>

      <section className="reveal-section" id="reveal" aria-labelledby="reveal-title">
        <div className="doodle-ring ring-one" aria-hidden="true" />
        <div className="doodle-ring ring-two" aria-hidden="true" />
        <Reveal className="reveal-heading">
          <p className="script-kicker">A tiny surprise for you</p>
          <h2 id="reveal-title">Tap all three hearts</h2>
          <p>and reveal the day we say “I do”</p>
        </Reveal>

        <Reveal delay={0.1}>
          <HeartDateReveal />
        </Reveal>

        <Reveal delay={0.2}>
          <a className="pill-button pink-button" href="/niyas-salha-wedding.ics">
            <CalendarPlus aria-hidden="true" size={17} /> Add to my calendar
          </a>
        </Reveal>
      </section>

      <section className="invite-section" aria-labelledby="invite-title">
        <FloralCorner className="invite-floral-left" />
        <FloralCorner className="invite-floral-right" />

        <Reveal className="invite-card">
          <Heart className="invite-heart" aria-hidden="true" fill="currentColor" />
          <p className="tiny-caps">Together with our families</p>
          <h2 id="invite-title">We would love for you to be there</h2>
          <p>
            With happy hearts and the blessings of our families, we invite you to celebrate
            this beautiful beginning with us.
          </p>
          <div className="family-wishes" aria-label="Love, laughter and forever">
            <span>Love</span>
            <i>♥</i>
            <span>Laughter</span>
            <i>♥</i>
            <span>Forever</span>
          </div>
          <p className="presence-note">Your presence will make our day even more beautiful.</p>
        </Reveal>
      </section>

      <section className="love-photo-section">
        <Reveal className="love-photo-copy">
          <p className="script-kicker">Our favourite kind of magic</p>
          <h2>Finding home in each other</h2>
          <div className="squiggle" aria-hidden="true">♡ · ♡ · ♡</div>
        </Reveal>
        <LockedMoment />
      </section>

      <section className="countdown-section" aria-labelledby="countdown-title">
        <span className="mini-hearts" aria-hidden="true">♥ ♥ ♥</span>
        <Reveal>
          <p className="script-kicker">We&apos;re almost there</p>
          <h2 id="countdown-title">Counting down to our forever</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Countdown />
        </Reveal>
      </section>

      <section className="location-section" aria-labelledby="location-title">
        <Reveal className="location-card">
          <MapPin aria-hidden="true" className="location-pin" fill="currentColor" />
          <p className="script-kicker">Come celebrate with us</p>
          <h2 id="location-title">Follow the hearts</h2>
          <p className="coordinates">11.18177° N · 76.03306° E</p>
          <a className="pill-button purple-button" href={mapsUrl} target="_blank" rel="noreferrer">
            <Navigation aria-hidden="true" size={17} /> Show me the way
          </a>
        </Reveal>
        <div className="map-card">
          <iframe
            title="Wedding venue map"
            src="https://www.google.com/maps?q=11.18177,76.03306&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <span className="map-tape" aria-hidden="true" />
        </div>
      </section>

      <footer>
        <FloralCorner className="footer-floral" />
        <div className="footer-content">
          <p className="tiny-caps">We can&apos;t wait to celebrate with you</p>
          <div className="footer-names">Niyas <span>&amp;</span> Salha</div>
          <p className="footer-date">Sunday · September 13 · 2026</p>
          <span className="footer-heart" aria-hidden="true">♥</span>
        </div>
        <div className="wedding-credit">
          <span>Wedding arranged with love by</span>
          <strong>Seccru &amp; Team</strong>
        </div>
      </footer>
    </main>
  );
}
