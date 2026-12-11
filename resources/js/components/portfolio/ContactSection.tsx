import FadeContent from '@/components/FadeContent';
import {
    AlertCircle,
    ArrowUpRight,
    Calendar,
    CheckCircle2,
    ChevronRight,
    Layers,
    Loader2,
    Mail,
    MapPin,
    MessageCircle,
    PenLine,
    Rocket,
    Tag,
    User,
    type LucideIcon,
} from 'lucide-react';
import { type ChangeEvent, type FocusEvent, type FormEvent, Fragment, useRef, useState } from 'react';

const PROJECT_TYPE_OPTIONS = [
    'Website Design & Development',
    'Custom Web Application',
    'System Development',
    'Funnels & Automation',
    'UI/UX & Graphic Design',
    'Other',
] as const;

interface ProcessStepItem {
    number: string;
    title: string;
    description: string;
    Icon: LucideIcon;
}

const NEXT_STEPS: ProcessStepItem[] = [
    {
        number: '01',
        title: 'Message',
        description: "I'll review your message within 24 hours.",
        Icon: MessageCircle,
    },
    {
        number: '02',
        title: 'Discussion',
        description: "We'll discuss your requirements and project details.",
        Icon: Calendar,
    },
    {
        number: '03',
        title: 'Solution',
        description: "I'll provide the best solution and next steps.",
        Icon: Rocket,
    },
];

type ContactField = 'full_name' | 'email' | 'subject' | 'project_type' | 'project_details';

interface ContactFormValues {
    full_name: string;
    email: string;
    subject: string;
    project_type: string;
    project_details: string;
    website: string;
}

const INITIAL_VALUES: ContactFormValues = {
    full_name: '',
    email: '',
    subject: '',
    project_type: '',
    project_details: '',
    website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateField(name: ContactField, value: string): string {
    const trimmed = value.trim();

    switch (name) {
        case 'full_name':
            if (!trimmed) return 'Please enter your full name.';
            if (trimmed.length < 2) return 'Name must be at least 2 characters.';
            return '';
        case 'email':
            if (!trimmed) return 'Please enter your email address.';
            if (!EMAIL_PATTERN.test(trimmed)) return 'Enter an email address in the format you@example.com.';
            return '';
        case 'subject':
            if (!trimmed) return 'Please enter a subject for your inquiry.';
            if (trimmed.length < 2) return 'Subject must be at least 2 characters.';
            return '';
        case 'project_type':
            if (!trimmed) return 'Please select a project type.';
            return '';
        case 'project_details':
            if (!trimmed) return 'Please describe your project details.';
            if (trimmed.length < 10) return 'Please provide at least 10 characters about your project.';
            return '';
    }
}

function getXsrfToken(): string {
    if (typeof document === 'undefined') return '';
    const match = document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]+)/);
    return match ? decodeURIComponent(match[1]) : '';
}

export function ContactSection() {
    const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
    const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
    const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitState, setSubmitState] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    const handleChange = (
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => {
        const { name, value } = event.target;
        setValues((prev) => ({ ...prev, [name]: value }));

        if (submitState?.type === 'error') {
            setSubmitState(null);
        }

        const field = name as ContactField;
        if (touched[field] || errors[field]) {
            const nextError = validateField(field, value);
            setErrors((prev) => {
                if (!nextError) {
                    const rest = { ...prev };
                    delete rest[field];
                    return rest;
                }
                return { ...prev, [field]: nextError };
            });
        }
    };

    const handleBlur = (
        event: FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
    ) => {
        const field = event.target.name as ContactField;
        if (!field || field === ('website' as string)) return;

        setTouched((prev) => ({ ...prev, [field]: true }));
        const nextError = validateField(field, event.target.value);
        setErrors((prev) => {
            if (!nextError) {
                const rest = { ...prev };
                delete rest[field];
                return rest;
            }
            return { ...prev, [field]: nextError };
        });
    };

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (isSubmitting) return;

        const fieldOrder: ContactField[] = [
            'full_name',
            'email',
            'subject',
            'project_type',
            'project_details',
        ];
        const validationErrors: Partial<Record<ContactField, string>> = {};

        for (const field of fieldOrder) {
            const msg = validateField(field, values[field]);
            if (msg) validationErrors[field] = msg;
        }

        if (Object.keys(validationErrors).length > 0) {
            setTouched({
                full_name: true,
                email: true,
                subject: true,
                project_type: true,
                project_details: true,
            });
            setErrors(validationErrors);
            setSubmitState(null);

            const firstInvalidField = fieldOrder.find((field) => validationErrors[field]);
            if (firstInvalidField && formRef.current) {
                const targetEl = formRef.current.elements.namedItem(firstInvalidField) as HTMLElement | null;
                targetEl?.focus();
            }
            return;
        }

        setIsSubmitting(true);
        setSubmitState(null);

        try {
            const response = await fetch('/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-XSRF-TOKEN': getXsrfToken(),
                },
                credentials: 'same-origin',
                body: JSON.stringify(values),
            });

            const data = await response.json().catch(() => ({}));

            if (response.status === 422 && data?.errors) {
                const serverErrors: Partial<Record<ContactField, string>> = {};
                for (const field of fieldOrder) {
                    const firstMsg = data.errors[field]?.[0];
                    if (firstMsg) serverErrors[field] = firstMsg;
                }
                setErrors(serverErrors);
                setSubmitState({
                    type: 'error',
                    message: data.message || 'Please check the highlighted fields and try again.',
                });
                return;
            }

            if (!response.ok) {
                setSubmitState({
                    type: 'error',
                    message:
                        data?.message ||
                        'Unable to send your message right now. Please try again or email me directly.',
                });
                return;
            }

            setValues(INITIAL_VALUES);
            setErrors({});
            setTouched({});
            setSubmitState({
                type: 'success',
                message:
                    data?.message ||
                    "Thank you! Your message has been sent. I'll get back to you soon.",
            });
        } catch {
            setSubmitState({
                type: 'error',
                message:
                    'Network error while sending your message. Please check your connection or email me directly.',
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section
            id="contact"
            aria-labelledby="contact-heading"
            className="mdl-contact-section relative z-20 scroll-mt-[calc(var(--mdl-nav-height)+1.5rem)] py-16 sm:py-20 lg:py-24"
        >
            <div className="mdl-container">
                <FadeContent duration={0.8} ease="power2.out" threshold={0.08} once={true}>
                    <div className="mdl-contact-panel p-6 sm:p-10 lg:p-12 xl:p-14">
                        {/* Main Two-Column Content */}
                        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
                            {/* Left Column: Introduction & Contact Details */}
                            <div className="min-w-0 lg:col-span-5">
                                <div className="mb-3 flex items-center gap-3">
                                    <span aria-hidden="true" className="h-[1.5px] w-7 bg-[#D9B36F]" />
                                    <p className="mdl-contact-eyebrow">Let&apos;s Work Together</p>
                                </div>

                                <h2 id="contact-heading" className="mdl-contact-heading uppercase">
                                    HAVE A PROJECT IN
                                    <br />
                                    MIND?{' '}
                                    <span className="text-[#D9B36F]">
                                        LET&apos;S BUILD
                                        <br />
                                        SOMETHING.
                                    </span>
                                </h2>

                                <p className="mt-5 max-w-[44ch] font-[Poppins] text-sm leading-[1.72] text-[#CFC9BC] sm:text-[15px]">
                                    I&apos;m always interested in discussing new projects, creative ideas, and
                                    opportunities to build meaningful digital solutions. Tell me what you&apos;re
                                    working on.
                                </p>

                                <dl className="mt-7 space-y-4 border-t border-[#D9B36F]/20 pt-6 font-[Poppins] text-sm">
                                    <div className="flex items-center gap-3.5">
                                        <div className="mdl-contact-detail-icon">
                                            <Mail className="size-4" aria-hidden="true" />
                                        </div>
                                        <div className="min-w-0">
                                            <dt className="text-[10.5px] font-semibold tracking-[0.16em] text-[#8E887E] uppercase">
                                                Email
                                            </dt>
                                            <dd className="mt-0.5 break-all">
                                                <a
                                                    href="mailto:michaeld000021@gmail.com"
                                                    className="font-medium text-[#F5F1E8] transition-colors hover:text-[#D9B36F]"
                                                >
                                                    michaeld000021@gmail.com
                                                </a>
                                            </dd>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3.5">
                                        <div className="mdl-contact-detail-icon">
                                            <MapPin className="size-4" aria-hidden="true" />
                                        </div>
                                        <div className="min-w-0">
                                            <dt className="text-[10.5px] font-semibold tracking-[0.16em] text-[#8E887E] uppercase">
                                                Location
                                            </dt>
                                            <dd className="mt-0.5 font-medium text-[#F5F1E8]">Philippines</dd>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3.5">
                                        <div className="mdl-contact-detail-icon">
                                            <Calendar className="size-4" aria-hidden="true" />
                                        </div>
                                        <div className="min-w-0">
                                            <dt className="text-[10.5px] font-semibold tracking-[0.16em] text-[#8E887E] uppercase">
                                                Availability
                                            </dt>
                                            <dd className="mt-0.5 font-medium text-[#F5F1E8]">
                                                Freelance and project opportunities
                                            </dd>
                                        </div>
                                    </div>
                                </dl>
                            </div>

                            {/* Right Column: Contact Form Surface */}
                            <div className="min-w-0 lg:col-span-7">
                                <form
                                    ref={formRef}
                                    action="/contact"
                                    method="POST"
                                    noValidate
                                    onSubmit={handleSubmit}
                                    aria-labelledby="contact-heading"
                                    className="mdl-contact-form-surface space-y-5 p-5 sm:p-7"
                                >
                                    {/* Honeypot field for spam protection */}
                                    <div className="mdl-contact-honeypot" aria-hidden="true">
                                        <label htmlFor="contact-website">Website</label>
                                        <input
                                            id="contact-website"
                                            type="text"
                                            name="website"
                                            tabIndex={-1}
                                            autoComplete="off"
                                            value={values.website}
                                            onChange={handleChange}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="contact-full-name" className="mdl-contact-label">
                                                Full Name <span className="text-[#D9B36F]" aria-hidden="true">*</span>
                                            </label>
                                            <div className="mdl-contact-field-wrap">
                                                <User className="mdl-contact-field-icon size-4" aria-hidden="true" />
                                                <input
                                                    id="contact-full-name"
                                                    name="full_name"
                                                    type="text"
                                                    required
                                                    minLength={2}
                                                    maxLength={120}
                                                    autoComplete="name"
                                                    enterKeyHint="next"
                                                    placeholder="Juan Dela Cruz"
                                                    value={values.full_name}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    aria-invalid={errors.full_name ? 'true' : 'false'}
                                                    aria-describedby={errors.full_name ? 'contact-full-name-error' : undefined}
                                                    className="mdl-contact-input"
                                                />
                                            </div>
                                            {errors.full_name && (
                                                <p
                                                    id="contact-full-name-error"
                                                    className="mt-1.5 flex items-center gap-1.5 font-[Poppins] text-xs text-[#F28B82]"
                                                >
                                                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                                                    <span>{errors.full_name}</span>
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label htmlFor="contact-email" className="mdl-contact-label">
                                                Email Address <span className="text-[#D9B36F]" aria-hidden="true">*</span>
                                            </label>
                                            <div className="mdl-contact-field-wrap">
                                                <Mail className="mdl-contact-field-icon size-4" aria-hidden="true" />
                                                <input
                                                    id="contact-email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    maxLength={180}
                                                    autoComplete="email"
                                                    autoCorrect="off"
                                                    autoCapitalize="none"
                                                    spellCheck={false}
                                                    enterKeyHint="next"
                                                    placeholder="you@example.com"
                                                    value={values.email}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    aria-invalid={errors.email ? 'true' : 'false'}
                                                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                                                    className="mdl-contact-input"
                                                />
                                            </div>
                                            {errors.email && (
                                                <p
                                                    id="contact-email-error"
                                                    className="mt-1.5 flex items-center gap-1.5 font-[Poppins] text-xs text-[#F28B82]"
                                                >
                                                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                                                    <span>{errors.email}</span>
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div>
                                            <label htmlFor="contact-subject" className="mdl-contact-label">
                                                Subject <span className="text-[#D9B36F]" aria-hidden="true">*</span>
                                            </label>
                                            <div className="mdl-contact-field-wrap">
                                                <Tag className="mdl-contact-field-icon size-4" aria-hidden="true" />
                                                <input
                                                    id="contact-subject"
                                                    name="subject"
                                                    type="text"
                                                    required
                                                    minLength={2}
                                                    maxLength={180}
                                                    enterKeyHint="next"
                                                    placeholder="Project inquiry"
                                                    value={values.subject}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    aria-invalid={errors.subject ? 'true' : 'false'}
                                                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                                                    className="mdl-contact-input"
                                                />
                                            </div>
                                            {errors.subject && (
                                                <p
                                                    id="contact-subject-error"
                                                    className="mt-1.5 flex items-center gap-1.5 font-[Poppins] text-xs text-[#F28B82]"
                                                >
                                                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                                                    <span>{errors.subject}</span>
                                                </p>
                                            )}
                                        </div>

                                        <div>
                                            <label htmlFor="contact-project-type" className="mdl-contact-label">
                                                Project Type <span className="text-[#D9B36F]" aria-hidden="true">*</span>
                                            </label>
                                            <div className="mdl-contact-field-wrap">
                                                <Layers className="mdl-contact-field-icon size-4" aria-hidden="true" />
                                                <select
                                                    id="contact-project-type"
                                                    name="project_type"
                                                    required
                                                    value={values.project_type}
                                                    onChange={handleChange}
                                                    onBlur={handleBlur}
                                                    aria-invalid={errors.project_type ? 'true' : 'false'}
                                                    aria-describedby={
                                                        errors.project_type ? 'contact-project-type-error' : undefined
                                                    }
                                                    className="mdl-contact-select"
                                                >
                                                    <option value="" disabled>
                                                        Select project type
                                                    </option>
                                                    {PROJECT_TYPE_OPTIONS.map((option) => (
                                                        <option key={option} value={option}>
                                                            {option}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                            {errors.project_type && (
                                                <p
                                                    id="contact-project-type-error"
                                                    className="mt-1.5 flex items-center gap-1.5 font-[Poppins] text-xs text-[#F28B82]"
                                                >
                                                    <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                                                    <span>{errors.project_type}</span>
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="contact-project-details" className="mdl-contact-label">
                                            Project Details <span className="text-[#D9B36F]" aria-hidden="true">*</span>
                                        </label>
                                        <div className="mdl-contact-field-wrap">
                                            <PenLine
                                                className="mdl-contact-field-icon mdl-contact-field-icon-textarea size-4"
                                                aria-hidden="true"
                                            />
                                            <textarea
                                                id="contact-project-details"
                                                name="project_details"
                                                required
                                                minLength={10}
                                                maxLength={4000}
                                                rows={5}
                                                placeholder="Tell me about your goals, timeline, and key features..."
                                                value={values.project_details}
                                                onChange={handleChange}
                                                onBlur={handleBlur}
                                                aria-invalid={errors.project_details ? 'true' : 'false'}
                                                aria-describedby={
                                                    errors.project_details ? 'contact-project-details-error' : undefined
                                                }
                                                className="mdl-contact-textarea"
                                            />
                                        </div>
                                        {errors.project_details && (
                                            <p
                                                id="contact-project-details-error"
                                                className="mt-1.5 flex items-center gap-1.5 font-[Poppins] text-xs text-[#F28B82]"
                                            >
                                                <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
                                                <span>{errors.project_details}</span>
                                            </p>
                                        )}
                                    </div>

                                    {submitState && (
                                        <div
                                            role={submitState.type === 'success' ? 'status' : 'alert'}
                                            aria-live="polite"
                                            className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 font-[Poppins] text-xs leading-relaxed sm:text-[13px] ${
                                                submitState.type === 'success'
                                                    ? 'border-[#D9B36F]/45 bg-[#D9B36F]/10 text-[#F5F1E8]'
                                                    : 'border-[#E06C60]/50 bg-[#E06C60]/10 text-[#F5D6D2]'
                                            }`}
                                        >
                                            {submitState.type === 'success' ? (
                                                <CheckCircle2
                                                    className="mt-0.5 size-4 shrink-0 text-[#D9B36F]"
                                                    aria-hidden="true"
                                                />
                                            ) : (
                                                <AlertCircle
                                                    className="mt-0.5 size-4 shrink-0 text-[#F28B82]"
                                                    aria-hidden="true"
                                                />
                                            )}
                                            <span>{submitState.message}</span>
                                        </div>
                                    )}

                                    <div className="pt-1">
                                        <button
                                            type="submit"
                                            disabled={isSubmitting}
                                            className="mdl-cta-button inline-flex min-h-[3.125rem] w-full cursor-pointer items-center justify-center gap-2.5 uppercase disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto sm:min-w-[13.5rem]"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                                                    <span>Sending...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <span>Send Message</span>
                                                    <ArrowUpRight className="mdl-cta-arrow size-4" aria-hidden="true" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Bottom Process Strip: What Happens Next? */}
                        <div className="mt-10 border-t border-[#D9B36F]/22 pt-7 sm:mt-12 sm:pt-8">
                            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-7">
                                <div className="flex items-center gap-3 lg:col-span-3 lg:border-r lg:border-[#D9B36F]/20 lg:pr-5">
                                    <Layers className="size-5 shrink-0 text-[#D9B36F]" strokeWidth={1.7} aria-hidden="true" />
                                    <p className="font-[Poppins] text-[11px] font-semibold tracking-[0.18em] text-[#D9B36F] uppercase">
                                        What Happens Next?
                                    </p>
                                </div>

                                <ol className="grid grid-cols-1 gap-5 border-l border-[#D9B36F]/25 pl-5 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center md:gap-4 md:border-l-0 md:pl-0 lg:col-span-9 lg:gap-5">
                                    {NEXT_STEPS.map(({ number, title, description, Icon }, index) => (
                                        <Fragment key={number}>
                                            <li className="relative flex items-center gap-3.5">
                                                <span
                                                    aria-hidden="true"
                                                    className="absolute top-1/2 -left-[1.47rem] size-2 -translate-y-1/2 rounded-full bg-[#D9B36F] shadow-[0_0_0_4px_#100F0C] md:hidden"
                                                />
                                                <Icon
                                                    className="size-6 shrink-0 text-[#D9B36F] lg:size-7"
                                                    strokeWidth={1.6}
                                                    aria-hidden="true"
                                                />
                                                <div className="min-w-0">
                                                    <p className="font-[Poppins] text-[11px] font-semibold tracking-[0.14em] text-[#F5F1E8] uppercase">
                                                        <span className="text-[#D9B36F]">{number}</span> — {title}
                                                    </p>
                                                    <p className="mt-1 font-[Poppins] text-xs leading-[1.55] text-[#CFC9BC] lg:text-[12.5px]">
                                                        {description}
                                                    </p>
                                                </div>
                                            </li>

                                            {index < NEXT_STEPS.length - 1 && (
                                                <li
                                                    aria-hidden="true"
                                                    className="hidden md:flex md:items-center md:gap-2.5 lg:gap-3"
                                                >
                                                    <span className="h-9 w-px bg-[#D9B36F]/18" />
                                                    <ChevronRight
                                                        className="size-4 text-[#D9B36F]/75"
                                                        strokeWidth={1.75}
                                                    />
                                                </li>
                                            )}
                                        </Fragment>
                                    ))}
                                </ol>
                            </div>
                        </div>
                    </div>
                </FadeContent>
            </div>
        </section>
    );
}

export default ContactSection;
