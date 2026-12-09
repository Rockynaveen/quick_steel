"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type CSSProperties } from "react";
import { articles, faqs, navigation, services, type MenuItem } from "./home-content";

import { HowToUse, Journey, Newsletter, Voices } from "./home-sections";

const icons: Record<string, string> = {
  bill: "M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6m-6 4h6",
  education: "m2 9 10-5 10 5-10 5L2 9Zm4 2v6c3 3 9 3 12 0v-6m4-2v7",
  plane: "M22 2 9 15m13-13-5 20-5-10L2 7l20-5Z",
  wallet: "M3 6a2 2 0 0 1 2-2h13v4m-15-2v12a2 2 0 0 0 2 2h15V8H5a2 2 0 0 1-2-2Zm17 6h-5v4h5",
  shield: "M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Zm-3-10 2 2 4-4",
  chart: "M4 4v16h16M8 15l4-5 3 2 5-6",
  car: "m5 11 2-5h10l2 5m-15 6v3m16-3v3M4 11h16v6H4v-6Z",
  building: "m3 9 9-5 9 5H3Zm2 11h14M7 9v8m5-8v8m5-8v8",
};

function Brand() {
  return <a href="#home" className="brand"><Image src="/quick-settle-logo.jpg" alt="Quick Settle. Payments Made Simple." width={1600} height={547} unoptimized /></a>;
}

type Panel = { title: string; description: string; extra?: string };

function MenuList({ items, select, close }: { items: MenuItem[]; select: (label: string) => void; close: () => void }) {
  return <ul className="submenu">{items.map(({ label, href, children }) => (
    <li key={label}>
      {children ? <details><summary>{label}</summary><MenuList items={children} select={select} close={close} /></details>
        : href ? <a href={href} onClick={close}>{label}</a>
        : <button onClick={() => select(label)}>{label}</button>}
    </li>
  ))}</ul>;
}

export default function Home({ heroStyle }: { heroStyle: "original" | "simple" }) {
  const [audience, setAudience] = useState<keyof typeof services>("Prime Customer");
  const [menu, setMenu] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [panel, setPanel] = useState<Panel>();
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => { setMenu(null); setMobile(false); };

  function show(title: string, description: string, extra?: string) {
    close();
    setPanel({ title, description, extra });
    dialog.current?.showModal();
  }

  function select(label: string, group?: string) {
    const catalogue = group === "Businesses" ? services.Businesses : services["Prime Customer"];
    const service = catalogue.find(([title]) => title === label);
    show(label, service?.[1] ?? "This page is awaiting Quick Settle content.");
  }

  return (
    <div id="home">
      <a className="skip" href="#main">Skip to content</a>
      <header className="header" onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
        <div className="header-inner">
          <Brand />
          <button className="menu-toggle" aria-expanded={mobile} aria-controls="site-nav" onClick={() => setMobile(!mobile)}>{mobile ? "Close" : "Menu"} <span aria-hidden="true">{mobile ? "×" : "☰"}</span></button>
          <nav id="site-nav" aria-label="Main navigation" className={mobile ? "nav open" : "nav"} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setMenu(null); }}>
            <div className="nav-item">
              <button type="button" aria-expanded={menu === "Home"} onClick={() => setMenu(menu === "Home" ? null : "Home")}>
                Home<span aria-hidden="true" className="chevron" />
              </button>
              {menu === "Home" && <ul className="submenu">
                <li><Link href="/" aria-current={heroStyle === "original" ? "page" : undefined} onClick={close}>Home 1</Link></li>
                <li><Link href="/home-2" aria-current={heroStyle === "simple" ? "page" : undefined} onClick={close}>Home 2</Link></li>
              </ul>}
            </div>
            {navigation.map(({ label, href, children }) => <div className="nav-item" key={label}>
              {children ? <>
                <button aria-expanded={menu === label} onClick={() => setMenu(menu === label ? null : label)}>{label}<span aria-hidden="true" className="chevron" /></button>
                {menu === label && <MenuList items={children} select={(item) => select(item, label)} close={close} />}
              </> : href ? <a href={href} onClick={close}>{label}</a>
                : <button onClick={() => show(label, "Explore flights, stays and holiday packages for your next trip.")}>{label}</button>}
            </div>)}
            <button className="login" onClick={() => show("Login", "Account access is unavailable in this homepage preview.")}>Login <span aria-hidden="true">↗</span></button>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" data-hero-style={heroStyle} aria-labelledby="hero-title">
          <div className="hero-copy wrap">
            <h1 id="hero-title">Everyday finance,<br /><em>closer to home.</em></h1>
            <p className="hero-description">Pay a bill, plan a trip, or bring digital banking to your shop with Quick Settle.</p>
            <div className="actions">
              <a className="button primary" href="#services">Explore services <span className="hero-button-icon" aria-hidden="true">↗</span></a>
              <a className="button secondary" href="#services" onClick={() => setAudience("Businesses")}>For businesses <span className="hero-button-icon" aria-hidden="true">↗</span></a>
            </div>
          </div>

          <div className="hero-art" aria-hidden="true">
            {[
              { card: "card-behind-left", title: "Micro ATM", note: "Cash withdrawal · Balance enquiry", icon: "wallet" },
              { card: "card-behind-right", title: "Utility Bill Payments", note: "Electricity · Water · Recharges", icon: "bill" },
              { card: "card-front", title: "ATM card concept", note: "••••  ••••  ••••  ••••" },
            ].map(({ card, title, note, icon }) => (
              <div className={`hero-card ${card}`} key={card}>
                <strong>Quick <i>Settle</i></strong>
                {icon ? (
                  <span className="hero-card-service-icon"><svg viewBox="0 0 24 24"><path d={icons[icon]} /></svg></span>
                ) : (
                  <div className="card-hardware"><span className="card-chip" /><span className="card-contactless">)))</span></div>
                )}
                <div className="card-caption">
                  <span className="card-tagline">{title}</span>
                  <span className="card-note">{note}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Journey />

        <section id="services" className="services-section" aria-labelledby="services-title">
          <div className="section wrap">
            <div className="section-heading">
              <div><p className="eyebrow">OUR SERVICES</p><h2 id="services-title">How can we help?</h2></div>
              <div className="switch" role="group" aria-label="Service audience">
                {(Object.keys(services) as (keyof typeof services)[]).map((label) => <button key={label} aria-pressed={audience === label} onClick={() => setAudience(label)}>{label}</button>)}
              </div>
            </div>
            <div className="service-stack" key={audience}>
              {services[audience].map(([title, description, icon, photo], index) => (
                <article className="service-card" key={title} style={{ "--stack-index": index } as CSSProperties}>
                  <div className="service-copy">
                    <span className="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[icon]} /></svg></span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <button className="button service-details" aria-label={`Learn more about ${title}`} onClick={() => show(title, description)}>
                      Learn more <span className="hero-button-icon" aria-hidden="true">↗</span>
                    </button>
                  </div>
                  <div className="service-photo">
                    <Image src={`/services-${photo}.webp`} alt="" fill unoptimized sizes="(max-width: 720px) 90vw, 50vw" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <HowToUse />

        <section id="company" className="community" aria-labelledby="community-title">
          <div className="section wrap">
            <div className="community-inner">
              <div className="community-copy">
                <p className="eyebrow">WHY QUICK SETTLE</p>
                <h2 id="community-title">Local shops.<br /><em>More possibilities.</em></h2>
                <p>Neighborhood stores can bring essential services to communities where banking and payments often mean a longer trip.</p>
                <a className="button community-link" href="#contact">Work with us <span className="hero-button-icon" aria-hidden="true">↗</span></a>
              </div>
              <div className="community-photo">
                <Image src="/why-quick-settle.webp" alt="A neighborhood shopkeeper serving a customer at dusk" fill unoptimized sizes="(max-width: 760px) 92vw, 50vw" />
              </div>
            </div>
            <ul className="community-list" role="list">
              {[
                ["building", "Give merchants more ways to serve", "Bring payments, bookings and basic banking together at one counter."],
                ["wallet", "Make services easier to find", "Help customers handle daily financial tasks through familiar local shops."],
                ["plane", "Support customers on the go", "Make it easier to find services for bills, travel, insurance and financing."],
              ].map(([icon, title, description]) => (
                <li key={title}>
                  <span className="service-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[icon]} /></svg></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Voices />

        <section id="blog" className="blog-section" aria-labelledby="blog-title">
          <div className="section wrap">
            <p className="eyebrow">OUR BLOG</p>
            <h2 id="blog-title">Guides for everyday finance</h2>
            <div className="article-grid">
              {articles.map(([category, title, description, extra, photo]) => (
                <article className="article" key={title}>
                  <div className="article-art">
                    <Image src={photo} alt="" fill unoptimized sizes="(max-width: 760px) 90vw, 32vw" />
                  </div>
                  <div className="article-copy">
                    <p className="article-category">{category}</p>
                    <h3>{title}</h3>
                    <p className="article-description">{description}</p>
                    <button type="button" className="article-link" aria-label={`Read guide: ${title}`} onClick={() => show(title, description, extra)}>
                      Read guide <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="faq" aria-labelledby="faq-title">
          <div className="wrap faq-inner">
            <div>
              <p className="eyebrow">HELP CENTRE</p>
              <h2 id="faq-title">Frequently asked questions</h2>
              <a className="button faq-contact" href="#contact">Contact us <span className="hero-button-icon" aria-hidden="true">↗</span></a>
            </div>
            <div className="faq-list">
              {faqs.map(([question, answer]) => (
                <details key={question} name="quick-settle-faq">
                  <summary>{question}<span className="faq-indicator" aria-hidden="true" /></summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <Newsletter />
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <div className="footer-brand">
            <Brand />
            <p>Everyday finance for individuals and local businesses.</p>
            <ul className="footer-socials" aria-label="Social profiles pending">
              <li title="Facebook profile pending"><span className="footer-social-icon" role="img" aria-label="Facebook"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8a22 22 0 0 0-2.5-.2c-2.4 0-4.1 1.5-4.1 4.2V10H8v3h2.7v8H14Z" /></svg></span></li>
              <li title="Instagram profile pending"><span className="footer-social-icon" role="img" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" /></svg></span></li>
              <li title="LinkedIn profile pending"><span className="footer-social-icon" role="img" aria-label="LinkedIn"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 9.5h3V20h-3zM8 4a1.7 1.7 0 1 0 0 3.4A1.7 1.7 0 0 0 8 4Zm3.5 5.5h2.9v1.4a3.2 3.2 0 0 1 2.8-1.6c3 0 3.4 1.9 3.4 4.4V20h-3v-5.6c0-1.3-.1-2.4-1.5-2.4-1.5 0-1.7 1.2-1.7 2.3V20h-2.9z" /></svg></span></li>
            </ul>
          </div>
          <nav className="footer-links" aria-label="Service links">
            <h2>Services</h2>
            <a href="#services" onClick={() => setAudience("Prime Customer")}>Prime Customer</a>
            <a href="#services" onClick={() => setAudience("Businesses")}>Businesses</a>
            <a href="#how-to">How to use Quick Settle</a>
          </nav>
          <nav className="footer-links" aria-label="Company links">
            <h2>Quick Settle</h2>
            <a href="#journey">Our Journey</a>
            <a href="#company">About Us</a>
            <a href="#blog">Blog</a>
          </nav>
          <div id="contact" className="footer-links footer-contact">
            <h2>Help &amp; contact</h2>
            <address>
              <a className="footer-phone footer-contact-row" href="tel:0955094841430">
                <span className="footer-contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h3l1 5-2 2a12 12 0 0 0 5 5l2-2 5 1v3a3 3 0 0 1-3 3C10 20 4 14 4 6a3 3 0 0 1 3-3Z" /></svg></span>
                <span><small>Call us</small>0955094841430</span>
              </a>
              <div className="footer-contact-row">
                <span className="footer-contact-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></svg></span>
                <p><small>Office address</small>
                  Flat No. 101, NK Towers<br />
                  Survey Nos. 72 and 73, near Capital Park Road<br />
                  Madhapur, Hyderabad, Telangana 500081
                </p>
              </div>
            </address>
            <a href="#faq">Frequently asked questions <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <div className="footer-credit"><span>© Quick Settle</span><span>Designed by <a href="https://sunseaz.com/">Sunseaz</a></span></div>
          <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </footer>

      <dialog ref={dialog} aria-labelledby="panel-title" className="panel">
        <form method="dialog"><button aria-label="Close details">×</button></form>
        <h2 id="panel-title">{panel?.title}</h2><p>{panel?.description}</p>{panel?.extra && <p>{panel.extra}</p>}
      </dialog>
    </div>
  );
}
