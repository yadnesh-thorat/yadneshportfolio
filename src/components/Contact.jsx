import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'Full-Time Opportunity',
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please enter your name, email address, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const fieldClass =
    'w-full min-h-[44px] px-3.5 py-2.5 rounded-[6px] bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] text-[16px] placeholder:text-[var(--muted)] focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2';

  return (
    <section
      id="contact"
      style={{ backgroundColor: 'var(--field)', color: 'var(--on-field)' }}
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left 5 columns: Direct channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2
                className="heading-section mb-3"
                style={{ color: 'var(--on-field)' }}
              >
                Let’s Start a Conversation
              </h2>
              <p className="text-body text-white/85 max-w-[44ch]">
                Open to full-time software engineering roles and focused collaborations. Available for remote work or relocation.
              </p>
            </div>

            <dl className="space-y-4 pt-4 border-t border-white/20">
              <div>
                <dt className="text-small text-white/75">Direct Email</dt>
                <dd>
                  <a
                    href="mailto:yadneshwarthorat@gmail.com"
                    className="inline-flex items-center min-h-[44px] text-[17px] font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    yadneshwarthorat@gmail.com
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-small text-white/75">Location</dt>
                <dd className="text-[17px] font-medium text-white">
                  Pune, Maharashtra, India
                </dd>
              </div>
              <div>
                <dt className="text-small text-white/75">Profiles</dt>
                <dd className="flex flex-wrap gap-5 pt-1">
                  <a
                    href="https://github.com/yadnesh-thorat"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center min-h-[44px] text-[15px] font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/yadneshwar-thorat-5581a3259/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center min-h-[44px] text-[15px] font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    LinkedIn
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          {/* Right 7 columns: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[6px] bg-white/10 border border-white/20 p-6 sm:p-8">
              {submitted ? (
                <div className="py-8 space-y-4">
                  <h3 className="text-[22px] font-bold text-white">
                    Message Prepared
                  </h3>
                  <p className="text-body text-white/90 max-w-[52ch]">
                    Thanks, {formData.name}. Your inquiry is ready—you can also send directly to{' '}
                    <a
                      href="mailto:yadneshwarthorat@gmail.com"
                      className="underline text-white font-semibold"
                    >
                      yadneshwarthorat@gmail.com
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        inquiryType: 'Full-Time Opportunity',
                        message: '',
                      });
                    }}
                    className="min-h-[44px] px-5 py-2.5 rounded-[6px] bg-white text-[var(--field)] font-semibold text-[15px] active:scale-[0.97] transition-transform duration-150"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="rounded-[6px] bg-white text-[#8a1c1c] px-4 py-3 text-small font-medium"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-small font-medium text-white">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Yadneshwar Thorat"
                        className={fieldClass}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-small font-medium text-white">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="hello@example.com"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-inquiry" className="block text-small font-medium text-white">
                      Inquiry Type
                    </label>
                    <select
                      id="contact-inquiry"
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className={fieldClass}
                    >
                      <option>Full-Time Opportunity</option>
                      <option>Freelance Project</option>
                      <option>Technical Consultation</option>
                      <option>Other / General</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-small font-medium text-white">
                      Your Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about the role or project..."
                      className={`${fieldClass} resize-y`}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="min-h-[44px] px-6 py-2.5 rounded-[6px] bg-white text-[var(--field)] font-semibold text-[15px] hover:bg-white/90 active:scale-[0.97] transition-[transform,background-color] duration-150"
                    >
                      Send Message
                    </button>
                    <span className="text-small text-white/80">
                      Typically responds within 24 hours
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
