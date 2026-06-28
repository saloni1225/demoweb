"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Contact.module.css";
import { initContactEntrance, initMagneticButton } from "@/animations/contactAnimations";

type FormState = { name: string; email: string; message: string };
type ErrorState = Partial<FormState>;

function validate(form: FormState): ErrorState {
  const errors: ErrorState = {};
  if (!form.name.trim())                             errors.name    = "Name is required";
  if (!form.email.trim())                            errors.email   = "Email is required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                                                     errors.email   = "Enter a valid email";
  if (!form.message.trim())                          errors.message = "Tell us about your project";
  return errors;
}

export default function Contact() {
  const sectionRef  = useRef<HTMLElement>(null);
  const magnetRef   = useRef<HTMLAnchorElement>(null);
  const [sending, setSending]   = useState(false);
  const [sent, setSent]         = useState(false);
  const [form, setForm]         = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors]     = useState<ErrorState>({});
  const [touched, setTouched]   = useState<Partial<Record<keyof FormState, boolean>>>({});

  useEffect(() => {
    if (!sectionRef.current) return;
    initContactEntrance(sectionRef.current);
    if (magnetRef.current) return initMagneticButton(magnetRef.current);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (touched[name as keyof FormState]) {
      setErrors((p) => ({ ...p, [name]: validate({ ...form, [name]: value })[name as keyof FormState] }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = e.target;
    setTouched((p) => ({ ...p, [name]: true }));
    setErrors((p) => ({ ...p, [name]: validate(form)[name as keyof FormState] }));
  };

  const handleSubmit = (e: React.MouseEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1600);
  };

  const fields: Array<{ name: keyof FormState; label: string; type: string }> = [
    { name: "name",    label: "Your name",     type: "text"  },
    { name: "email",   label: "Email address", type: "email" },
  ];

  return (
    <section ref={sectionRef} className={styles.section} id="contact">
      <div className={styles.topRule} />
      <div className={styles.inner}>
        {/* Left */}
        <div className={styles.left}>
          <span data-contact="label" className={`t-label ${styles.label}`} style={{ opacity: 0 }}>
            Get in touch
          </span>
          <div data-contact="heading" className={`t-display ${styles.heading}`} style={{ clipPath: "inset(0 0 100% 0)" }}>
            Let&apos;s<br /><span className={styles.headingAccent}>build</span><br />together.
          </div>
          <p data-contact="sub" className={`t-body ${styles.sub}`} style={{ opacity: 0 }}>
            Tell us about your project. We respond within 24 hours.
          </p>
          <div className={styles.magnetWrap}>
            <a ref={magnetRef} href="mailto:hello@studio.com" className={styles.magnetBtn} data-cursor>
              <span>hello@studio.com</span>
              <span className={styles.magnetArrow}>↗</span>
            </a>
          </div>
        </div>

        {/* Right */}
        <div className={styles.right}>
          <div className={styles.form}>
            {fields.map((field) => (
              <div key={field.name} data-contact="field" className={styles.field} style={{ opacity: 0 }}>
                <label className={`t-label ${styles.fieldLabel}`} htmlFor={field.name}>
                  {field.label}
                </label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  value={form[field.name]}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={`${styles.input} ${touched[field.name] && errors[field.name] ? styles.inputError : ""}`}
                  autoComplete="off"
                  aria-describedby={errors[field.name] ? `${field.name}-err` : undefined}
                />
                <div className={styles.inputLine} />
                {touched[field.name] && errors[field.name] && (
                  <span id={`${field.name}-err`} className={styles.errorMsg} role="alert">
                    {errors[field.name]}
                  </span>
                )}
              </div>
            ))}

            <div data-contact="field" className={styles.field} style={{ opacity: 0 }}>
              <label className={`t-label ${styles.fieldLabel}`} htmlFor="message">Project brief</label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                onBlur={handleBlur}
                className={`${styles.input} ${styles.textarea} ${touched.message && errors.message ? styles.inputError : ""}`}
                aria-describedby={errors.message ? "message-err" : undefined}
              />
              <div className={styles.inputLine} />
              {touched.message && errors.message && (
                <span id="message-err" className={styles.errorMsg} role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <div data-contact="btn" className={styles.submitWrap} style={{ opacity: 0 }}>
              <button
                onClick={handleSubmit}
                className={`${styles.submitBtn} ${sending ? styles.submitSending : ""} ${sent ? styles.submitSent : ""}`}
                disabled={sending || sent}
                aria-live="polite"
                data-cursor
              >
                {sent ? "Message sent ✓" : sending ? "Sending…" : "Send message →"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
