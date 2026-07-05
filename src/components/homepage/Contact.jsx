import { Icon } from "@iconify/react";
import { useEffect, useState, useRef } from "react";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import Heading from "../ui/Heading";
import { trackEvent } from "../../utils/analytics.js";
import { prefersReducedMotion } from "../../utils/motion.js";

export default function Contact() {
  const [time, setTime] = useState(
    () =>
      new Date().toLocaleTimeString("en-US", {
        timeZone: "America/Phoenix",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      }),
  );
  // Tracks which email was just copied so we can show the "Copied" tooltip
  const [copiedEmail, setCopiedEmail] = useState(null);

  const emails = ["dosawaru@gmail.com", "dosawaru@asu.edu"];
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState(false);

  const heading = useRef(null);
  const body = useRef(null);
  const contactSection = useRef(null);

  // Fade the heading and body in when the section scrolls into view
  useEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set([heading.current, body.current], { opacity: 1, y: 0 });
      return;
    }

    ScrollTrigger.create({
      trigger: contactSection.current,
      start: "180px bottom",

      animation: gsap
        .timeline()
        .to(
          heading.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0,
        )
        .to(
          body.current,
          { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 },
          0.2,
        ),

      toggleActions: "play none none none",
    });
    ScrollTrigger.refresh();
  }, [contactSection]);

  // Keep the Arizona clock in the contact card ticking every second
  useEffect(() => {
    const id = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "America/Phoenix",
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Older browsers without the clipboard API fall back to a hidden textarea
  const fallbackCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch (e) {
      document.body.removeChild(ta);
      return false;
    }
  };

  const handleCopyEmail = async (email) => {
    let ok = false;
    if (navigator?.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        ok = true;
      } catch (e) {
        ok = fallbackCopy(email);
      }
    } else {
      ok = fallbackCopy(email);
    }

    if (ok) {
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(null), 2000);
    }
  };

  // Submit the form to Netlify and show a success/error message for 5s
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString(),
    })
      .then(() => {
        setFormSubmitted(true);
        setFormError(false);
        form.reset();
        setTimeout(() => setFormSubmitted(false), 5000);
      })
      .catch(() => {
        setFormError(true);
        setTimeout(() => setFormError(false), 5000);
      });
  };

  return (
    <section
      id="contact"
      className="my-24 overflow-hidden md:my-32"
      aria-label="contact me"
    >
      <Heading title="Contact" />
      <div
        ref={contactSection}
        className="mt-10 flex flex-col gap-20 md:grid md:grid-cols-6 md:px-12"
      >
        <div className="col-span-4">
          <h3
            ref={heading}
            className="reveal-hidden max-w-lg translate-y-10 text-heading-3 font-semibold leading-tight opacity-0 2xl:max-w-3xl"
          >
            Get in touch
          </h3>
          <p
            ref={body}
            className="reveal-hidden mt-4 max-w-md translate-y-10 text-body-2 text-accent-100 opacity-0 2xl:max-w-2xl"
          >
            I’m always open to feedback, collaboration, or simply
            exchanging stories and ideas. Reach out anytime!
          </p>
          <form
            name="contact"
            autoComplete="off"
            className="mt-10 font-grotesk"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
          >
            <input type="hidden" name="form-name" value="contact" />
            {/* Hidden honeypot: bots fill it in, real users never see it */}
            <div style={{ display: "none" }}>
              <label>
                Don't fill this out if you're human: <input name="bot-field" />
              </label>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2">
              <div className="relative z-0">
                <input
                  required
                  type="text"
                  id="name"
                  name="name"
                  className="peer block w-full appearance-none border-0 border-b border-accent-100 bg-transparent px-0 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-300/60"
                  placeholder=" "
                />
                <label
                  htmlFor="name"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 text-secondary-600 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 2xl:text-body-2"
                >
                  Your name
                </label>
              </div>
              <div className="relative z-0">
                <input
                  required
                  type="email"
                  name="email"
                  id="email"
                  className="peer block w-full appearance-none border-0 border-b border-accent-100 bg-transparent px-0 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-300/60"
                  placeholder=" "
                />
                <label
                  htmlFor="email"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 text-secondary-600 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 2xl:text-body-2"
                >
                  Your email
                </label>
              </div>
              <div className="relative z-0 sm:col-span-2">
                <textarea
                  required
                  id="message"
                  name="message"
                  rows="5"
                  className="peer block w-full appearance-none border-0 border-b border-accent-100 bg-transparent px-0 py-2.5 focus:outline-none focus:ring-2 focus:ring-accent-300/60"
                  placeholder=" "
                ></textarea>
                <label
                  htmlFor="message"
                  className="absolute top-3 -z-10 origin-[0] -translate-y-6 scale-75 transform text-body-3 text-secondary-600 duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75 2xl:text-body-2"
                >
                  Your message
                </label>
              </div>
            </div>
            <button
              type="submit"
              className="button group mt-10 cursor-none border duration-200 hover:border-accent-400 hover:bg-transparent"
            >
              <span className="relative">
                <span className="absolute bottom-2 h-1 w-0 cursor-none bg-secondary-700 opacity-90 duration-300 ease-out group-hover:w-full"></span>
                <span className="group-hover:text-accent-400">
                  Send Message
                </span>
              </span>
            </button>

            {/* Feedback shown after the form is submitted */}
            {formSubmitted && (
              <p className="mt-4 font-medium text-green-600">
                Thank you! Your message has been sent successfully.
              </p>
            )}
            {formError && (
              <p className="mt-4 font-medium text-red-600">
                Sorry, there was an error sending your message. Please try
                again.
              </p>
            )}
          </form>
        </div>
        <div className="col-span-2 grid grid-cols-1 gap-x-4 gap-y-8 text-accent-300 sm:grid-cols-2 sm:gap-y-0 md:grid-cols-1">
          <div className="space-y-3 ">
            <h4 className="text-body-1 font-semibold">Contact Details</h4>
            {/* Click an email to copy it to the clipboard */}
            <div className="flex flex-col space-y-3 text-body-2 ">
              {emails.map((address) => {
                const copied = copiedEmail === address;
                return (
                  <button
                    key={address}
                    type="button"
                    onClick={() => handleCopyEmail(address)}
                    className="group relative w-fit cursor-none"
                    aria-label={`Copy ${address} to clipboard`}
                  >
                    <span>{address}</span>
                    <span className="absolute bottom-0 left-0 h-[0.12em] w-0 rounded-full bg-secondary-600 duration-300 ease-in-out group-hover:w-full"></span>
                    <span
                      className={`pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 rounded bg-secondary-700 px-2 py-1 text-xs text-white transition-opacity duration-75 ${
                        copied ? "opacity-100" : "opacity-0"
                      }`}
                      aria-hidden={!copied}
                    >
                      Copied
                    </span>
                    <span className="sr-only" role="status" aria-live="polite">
                      {copied ? "Email copied to clipboard" : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="space-y-3 ">
            <h4 className="text-body-1 font-semibold">Links</h4>
            <div className="space-y-3 text-body-2">
              <a
                href="https://github.com/dosawaru"
                className="group flex items-center space-x-2"
                target="_blank"
                rel="noreferrer"
              >
                <Icon icon="mdi:github" color="#666" />
                <div className="relative">
                  <span>GitHub</span>
                  <span className="absolute bottom-0 left-0 h-[0.10em] w-0 rounded-full bg-secondary-600 duration-300 ease-in-out group-hover:w-full"></span>
                </div>
              </a>
              <a
                href="https://www.linkedin.com/in/daniel-osawaru/"
                className="group group flex w-fit items-center space-x-2"
                target="_blank"
                rel="noreferrer"
              >
                <Icon icon="mdi:linkedin" color="#666" />
                <div className="relative">
                  <span>LinkedIn</span>
                  <span className="absolute bottom-0 left-0 h-[0.12em] w-0 rounded-full bg-secondary-600 duration-300 ease-in-out group-hover:w-full"></span>
                </div>
              </a>
              <a
                href="/Daniel_Osawaru_Resume.pdf"
                className="group flex items-center space-x-2"
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  trackEvent({
                    category: "Resume",
                    action: "download_click",
                    label: "Contact Resume",
                  });
                }}
              >
                <Icon icon="mdi:file-document-outline" color="#666" />
                <div className="relative">
                  <span>Resume</span>
                  <span className="absolute bottom-0 left-0 h-[0.10em] w-0 rounded-full bg-secondary-600 duration-300 ease-in-out group-hover:w-full"></span>
                </div>
              </a>
            </div>
          </div>
          <div className="space-y-3 ">
            <h4 className="text-body-1 font-semibold">Location</h4>
            <div className="space-y-2 text-body-2">
              <p>
                Tempe, Arizona (MST)
                <br />
                {time}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
