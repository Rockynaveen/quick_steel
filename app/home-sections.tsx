"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";

const milestones = [
  ["The idea", "Finance close to home", "Make everyday financial services easier to find in neighborhoods and small towns."],
  ["The service catalogue", "One place to explore", "Bring payments, bookings, banking and financial products into a single catalogue."],
  ["The merchant experience", "More at the local counter", "Help merchants understand the services they could offer their communities."],
];

const guides = [
  ["Find a service", "Open Our Services and choose Prime Customer or Businesses. Select a card to see what the service covers."],
  ["Explore a bill payment", "Choose Utility Bill Payments to see eligible bill categories. Review the provider, account reference and amount before making a payment through an available provider."],
  ["Explore merchant services", "Switch to Businesses to find money transfers, Micro ATM, AePS and other services for your counter."],
];

export function Journey() {
  const trackRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const services = document.getElementById("services");
    const heading = services?.querySelector<HTMLElement>(".section-heading");
    if (!track || !services || !heading) return;

    let frame = 0;
    function update() {
      frame = 0;
      if (!track || !services || !heading) return;
      const viewportHeight = window.innerHeight;
      const { top } = track.getBoundingClientRect();
      const headingTop = services.getBoundingClientRect().top + heading.offsetTop;
      const distance = Math.max(1, headingTop - top + viewportHeight * .12);
      const progress = Math.min(1, Math.max(0, (viewportHeight - top) / distance));
      const reveal = Math.min(1, Math.max(0, (viewportHeight * .92 - headingTop) / (viewportHeight * .3)));
      track.style.setProperty("--journey-progress", `${progress * 100}%`);
      services.style.setProperty("--services-reveal", String(reveal));
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.cancelAnimationFrame(frame);
      services.style.removeProperty("--services-reveal");
    };
  }, []);

  return (
    <section id="journey" className="journey" aria-labelledby="journey-title">
      <div className="section wrap">
        <div className="journey-intro">
          <p className="eyebrow">OUR JOURNEY</p>
          <h2 id="journey-title">Making finance easier to reach</h2>
          <p>The Quick Settle concept starts with everyday needs and the local shops people already know.</p>
        </div>
        <ol className="journey-grid" ref={trackRef}>
          {milestones.map(([stage, title, description], index) => (
            <li key={stage}>
              <span className="journey-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <p className="journey-stage">{stage}</p>
                <h3>{title}</h3>
                <p className="journey-description">{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function HowToUse() {
  return (
    <section id="how-to" className="how-to" aria-labelledby="how-to-title">
      <div className="section wrap how-to-layout">
        <div className="how-to-intro">
          <p className="eyebrow">HOW TO USE QUICK SETTLE</p>
          <h2 id="how-to-title">Start with what you need</h2>
          <p>Find services for everyday payments or for your shop. Follow these guides to find the right category and see what each service covers.</p>
          <a className="button primary" href="#services">Browse services <span aria-hidden="true">↗</span></a>
        </div>
        <ol className="how-to-steps" role="list">
          {guides.map(([title, description], index) => (
            <li key={title} className="how-to-step">
              <span className="how-to-step-label">Step {String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const testimonialExamples = [
  {
    role: "Ravi · Neighborhood merchant",
    photo: "/testimonial-merchant.webp",
    quote: "When customers come in for groceries, they often ask where they can pay a bill or send money. I’d like to help them with both at my counter.",
  },
  {
    role: "Aman · Customer",
    photo: "/testimonial-customer.webp",
    language: "hi-Latn",
    quote: "Recharge aur bill payment ek hi jagah ho jaaye, toh kaafi aasani hogi. Har payment ke liye alag app kholne ki zaroorat nahi padegi.",
  },
  {
    role: "Neha · Household customer",
    photo: "/testimonial-payments.webp",
    quote: "I’d like one place to pay my electricity and water bills, recharge my phone, and see what’s still due.",
  },
  {
    role: "Priya · Shop owner",
    photo: "/testimonial-shop-owner.webp",
    quote: "Some customers only need to check their balance or withdraw cash. I’d like to offer those services when they stop by my shop.",
  },
  {
    role: "Kiran · Traveler",
    photo: "/testimonial-traveler.webp",
    quote: "For family trips, I’d like to check bus tickets and hotel options together before deciding what to book.",
  },
  {
    role: "Saira · Parent",
    photo: "/testimonial-parent.webp",
    quote: "School fees and transport fees come due on different days. I’d like an easier way to keep track of both.",
  },
];

function TestimonialCards({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div className={duplicate ? "testimonial-list testimonial-list-copy" : "testimonial-list"} aria-hidden={duplicate || undefined}>
      {testimonialExamples.map(({ role, quote, photo, language }) => (
        <figure key={role} className="testimonial-card">
          <Image className="testimonial-photo" src={photo} alt="" width={88} height={66} unoptimized />
          <blockquote><p lang={language}>{quote}</p></blockquote>
          <figcaption>{role}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Voices() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="testimonials" className="testimonials" aria-labelledby="testimonials-title">
      <div className="section wrap">
        <div className="testimonials-intro">
          <h2 id="testimonials-title">Customer and merchant perspectives</h2>
          <p>Sample testimonials with fictional names and portraits.</p>
        </div>
        <div className="testimonial-carousel-actions">
          <button
            type="button"
            className="testimonial-toggle"
            onClick={() => setPaused(!paused)}
            aria-controls="testimonial-carousel"
          >
            {paused ? "Resume scrolling" : "Pause scrolling"}
          </button>
        </div>
        <div id="testimonial-carousel" className="testimonial-carousel" data-paused={paused} tabIndex={0} role="group" aria-label="Testimonial cards">
          <div className="testimonial-track">
            <TestimonialCards />
            <TestimonialCards duplicate />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [status, setStatus] = useState("");

  function saveEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get("email")).trim();
    try {
      localStorage.setItem("quick-settel-newsletter-preview", email);
      setStatus("Email saved on this device for the preview.");
      event.currentTarget.reset();
    } catch {
      setStatus("This browser could not save your email.");
    }
  }

  return <section id="newsletter" className="newsletter" aria-labelledby="newsletter-title">
    <div className="newsletter-inner wrap">
      <div><p className="eyebrow">NEWSLETTER</p><h2 id="newsletter-title">Keep up with Quick Settle</h2><p id="newsletter-note">Preview signup. Your email stays in this browser.</p></div>
      <form onSubmit={saveEmail}>
        <label htmlFor="newsletter-email">Email address</label>
        <div className="newsletter-field">
          <input id="newsletter-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" aria-describedby="newsletter-note" required />
          <button className="button primary" type="submit">Save email <span aria-hidden="true">↗</span></button>
        </div>
        <p role="status">{status}</p>
      </form>
    </div>
  </section>;
}

