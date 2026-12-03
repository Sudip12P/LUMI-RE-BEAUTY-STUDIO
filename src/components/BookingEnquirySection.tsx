import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Info, MessageCircle } from 'lucide-react';
import { buildWhatsAppEnquiryUrl, salonConfig } from '../config/salonConfig';

interface BookingEnquirySectionProps {
  preselectedService: string;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  time: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingEnquirySection({
  preselectedService,
}: BookingEnquirySectionProps) {
  const { booking, servicesSection, signatureExperiences, contact } = salonConfig;
  const minDate = useMemo(() => getTodayIsoDate(), []);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    phone: '',
    email: '',
    service: preselectedService || '',
    date: '',
    time: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string | null>(null);
  const [previewSummary, setPreviewSummary] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      setSubmittedWhatsAppUrl(null);
    }
  }, [preselectedService]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = data.phone.replace(/[^0-9]/g, '');
    if (!data.phone.trim() || digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.service.trim()) {
      nextErrors.service = 'Please select your preferred beauty service.';
    }

    if (!data.date) {
      nextErrors.date = 'Please choose a preferred date.';
    } else if (data.date < minDate) {
      nextErrors.date = 'Please select today or an upcoming date.';
    }

    if (!data.time) {
      nextErrors.time = 'Please choose a preferred time window.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedWhatsAppUrl(null);
      return;
    }

    const url = buildWhatsAppEnquiryUrl({
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      service: values.service,
      date: values.date,
      time: values.time,
      message: values.message.trim(),
    });

    const summaryLines = [
      `Name: ${values.fullName.trim()}`,
      `Phone: ${values.phone.trim()}`,
      `Email: ${values.email.trim()}`,
      `Preferred Service: ${values.service}`,
      `Preferred Date: ${values.date}`,
      `Preferred Time: ${values.time}`,
      ...(values.message.trim() ? [`Message: ${values.message.trim()}`] : []),
    ].join('\n');

    setPreviewSummary(summaryLines);
    setSubmittedWhatsAppUrl(url);
    setCopied(false);
  };

  const handleCopyMessage = async () => {
    if (!previewSummary) return;
    try {
      await navigator.clipboard.writeText(previewSummary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmittedWhatsAppUrl(null);
    setPreviewSummary('');
    setCopied(false);
  };

  const inputBaseClass =
    'w-full px-4 py-3 bg-[#FFFFFF] border rounded-sm text-sm text-[#49362F] placeholder:text-[#49362F]/40 transition-colors focus:outline-none focus:border-[#C6A46A]';

  return (
    <section id="booking" className="py-24 md:py-32 bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Guidance */}
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] text-[#A77B69] font-medium uppercase mb-4">
              {booking.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#49362F] font-medium mb-5">
              {booking.headline}
            </h2>
            <p className="text-base leading-relaxed text-[#49362F]/78 mb-8">
              {booking.supportingText}
            </p>

            {/* Clear Enquiry Notice (Not a Confirmed Booking) */}
            <div className="bg-[#F5EEE8] border border-[#D8BFAE]/75 rounded-sm p-6 mb-8">
              <div className="flex items-start gap-3">
                <Info
                  className="w-4 h-4 text-[#A77B69] shrink-0 mt-0.5"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-serif text-base text-[#49362F] font-medium mb-1.5">
                    Appointment Enquiry Only
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#49362F]/75">
                    {booking.enquiryNotice}
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#D8BFAE]/60 pt-6 text-xs leading-relaxed text-[#49362F]/65 space-y-2">
              <p>
                <span className="font-medium text-[#49362F]">Configurable WhatsApp Number:</span>{' '}
                Currently mapped to sample placeholder{' '}
                <span className="tabular-nums">{contact.whatsappDisplay}</span> in{' '}
                <code className="text-[#A77B69]">salonConfig.ts</code>.
              </p>
              <p>
                No account creation, online payment, or stored personal database is required.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#F5EEE8] border border-[#D8BFAE]/65 rounded-sm p-6 sm:p-10 shadow-[0_16px_42px_rgba(73,54,47,0.06)]">
              {submittedWhatsAppUrl ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div>
                    <p className="text-xs tracking-[0.18em] text-[#A77B69] uppercase font-medium mb-2">
                      Enquiry Prepared
                    </p>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#49362F] font-medium mb-3">
                      Ready to Send Your Appointment Enquiry
                    </h3>
                    <p className="text-sm leading-relaxed text-[#49362F]/80">
                      Your details have been validated and formatted into a prefilled WhatsApp enquiry message. Remember, this is an enquiry request—your appointment is confirmed only once the studio responds.
                    </p>
                  </div>

                  <div className="bg-[#FFFFFF] border border-[#D8BFAE]/75 rounded-sm p-5">
                    <p className="text-xs uppercase tracking-[0.14em] text-[#A77B69] mb-3 font-medium">
                      Prefilled Enquiry Message Preview
                    </p>
                    <pre className="font-sans text-sm text-[#49362F] whitespace-pre-wrap leading-relaxed">
                      {previewSummary}
                    </pre>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={submittedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium text-[#FFFFFF] bg-[#49362F] hover:bg-[#3A2A24] transition-colors rounded-sm whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C6A46A]" strokeWidth={1.6} aria-hidden="true" />
                      <span>Send Enquiry on WhatsApp</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-75" strokeWidth={1.6} aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-[#49362F] bg-[#FFFFFF] border border-[#D8BFAE] hover:border-[#49362F] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#A77B69]" strokeWidth={1.8} aria-hidden="true" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#A77B69]" strokeWidth={1.6} aria-hidden="true" />
                          <span>Copy Enquiry Text</span>
                        </>
                      )}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs font-medium text-[#A77B69] hover:text-[#49362F] underline underline-offset-4 cursor-pointer"
                  >
                    Edit enquiry details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="enquiry-full-name"
                        className="block text-xs font-medium text-[#49362F] mb-1.5"
                      >
                        Full Name <span className="text-[#A77B69]">*</span>
                      </label>
                      <input
                        id="enquiry-full-name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your full name"
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        className={`${inputBaseClass} ${
                          errors.fullName ? 'border-[#9F3A38]' : 'border-[#D8BFAE]'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#9F3A38]" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-medium text-[#49362F] mb-1.5"
                      >
                        Phone Number <span className="text-[#A77B69]">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="+1 / +44 / +91 phone number"
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className={`${inputBaseClass} ${
                          errors.phone ? 'border-[#9F3A38]' : 'border-[#D8BFAE]'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#9F3A38]" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email Address */}
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-medium text-[#49362F] mb-1.5"
                    >
                      Email Address <span className="text-[#A77B69]">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      className={`${inputBaseClass} ${
                        errors.email ? 'border-[#9F3A38]' : 'border-[#D8BFAE]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9F3A38]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Preferred Service */}
                  <div>
                    <label
                      htmlFor="enquiry-service"
                      className="block text-xs font-medium text-[#49362F] mb-1.5"
                    >
                      Preferred Service <span className="text-[#A77B69]">*</span>
                    </label>
                    <select
                      id="enquiry-service"
                      required
                      value={values.service}
                      onChange={(e) => handleChange('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      className={`${inputBaseClass} ${
                        errors.service ? 'border-[#9F3A38]' : 'border-[#D8BFAE]'
                      }`}
                    >
                      <option value="">Select a service or experience</option>
                      <optgroup label="Signature Experiences">
                        {signatureExperiences.items.map((exp) => (
                          <option key={exp.id} value={exp.preferredServiceValue}>
                            {exp.title}
                          </option>
                        ))}
                      </optgroup>
                      {servicesSection.categories.map((cat) => (
                        <optgroup key={cat.id} label={cat.title}>
                          <option value={cat.title}>{cat.title} (General Enquiry)</option>
                          {cat.services.map((srv) => (
                            <option
                              key={`${cat.id}-${srv.name}`}
                              value={`${cat.title} — ${srv.name}`}
                            >
                              {srv.name}
                            </option>
                          ))}
                        </optgroup>
                      ))}
                    </select>
                    {errors.service && (
                      <p className="mt-1.5 text-xs text-[#9F3A38]" role="alert">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  {/* Preferred Date & Time */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-date"
                        className="block text-xs font-medium text-[#49362F] mb-1.5"
                      >
                        Preferred Date <span className="text-[#A77B69]">*</span>
                      </label>
                      <input
                        id="enquiry-date"
                        type="date"
                        min={minDate}
                        required
                        value={values.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        className={`${inputBaseClass} tabular-nums ${
                          errors.date ? 'border-[#9F3A38]' : 'border-[#D8BFAE]'
                        }`}
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs text-[#9F3A38]" role="alert">
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-time"
                        className="block text-xs font-medium text-[#49362F] mb-1.5"
                      >
                        Preferred Time <span className="text-[#A77B69]">*</span>
                      </label>
                      <select
                        id="enquiry-time"
                        required
                        value={values.time}
                        onChange={(e) => handleChange('time', e.target.value)}
                        aria-invalid={Boolean(errors.time)}
                        className={`${inputBaseClass} ${
                          errors.time ? 'border-[#9F3A38]' : 'border-[#D8BFAE]'
                        }`}
                      >
                        <option value="">Select a time window</option>
                        {booking.preferredTimes.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && (
                        <p className="mt-1.5 text-xs text-[#9F3A38]" role="alert">
                          {errors.time}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Additional Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-medium text-[#49362F] mb-1.5"
                    >
                      Additional Message <span className="text-[#49362F]/50">(Optional)</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      rows={4}
                      placeholder="Share any preferences, occasion notes, or questions for our studio team..."
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      className={`${inputBaseClass} border-[#D8BFAE] resize-y`}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 text-sm font-medium text-[#FFFFFF] bg-[#49362F] hover:bg-[#3A2A24] transition-colors duration-200 rounded-sm cursor-pointer shadow-[0_6px_20px_rgba(73,54,47,0.15)]"
                    >
                      <MessageCircle className="w-4 h-4 text-[#C6A46A]" strokeWidth={1.6} aria-hidden="true" />
                      <span>Prepare WhatsApp Appointment Enquiry</span>
                    </button>
                    <p className="mt-3 text-xs text-center text-[#49362F]/65">
                      This sends an enquiry only and does not create an automatic confirmed booking.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
