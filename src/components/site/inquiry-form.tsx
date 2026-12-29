"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useI18n } from "@/lib/i18n/provider";
import { site, telHref, whatsappHref } from "@/content/site";
import { courses } from "@/content/courses";

type Status = "idle" | "submitting" | "success" | "error";

type FieldErrors = {
    name?: string;
    phone?: string;
    email?: string;
    course?: string;
    preferredContact?: string;
};

export function InquiryForm({
    defaultCourse = "",
    compact = false,
}: {
    defaultCourse?: string;
    compact?: boolean;
}) {
    const { t, pick, locale } = useI18n();
    const pathname = usePathname();
    const [status, setStatus] = useState<Status>("idle");
    const [serverError, setServerError] = useState("");
    const [errors, setErrors] = useState<FieldErrors>({});
    const [form, setForm] = useState({
        name: "",
        phone: "",
        email: "",
        course: defaultCourse,
        preferredContact: "phone",
        message: "",
        website: "",
    });

    const update = (field: keyof typeof form, value: string) => {
        setForm((current) => ({ ...current, [field]: value }));
        setErrors((current) => ({ ...current, [field]: undefined }));
    };

    const validate = () => {
        const next: FieldErrors = {};

        if (form.name.trim().length < 2) next.name = t("admission.form.invalidName");
        if (!/^[0-9+\-()\s]{7,30}$/.test(form.phone.trim())) {
            next.phone = t("admission.form.invalidPhone");
        }
        if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
            next.email = locale === "my" ? "မှန်ကန်သော အီးမေးလ် ထည့်ပါ။" : "Please enter a valid email address.";
        }
        if (form.preferredContact === "email" && !form.email.trim()) {
            next.email = locale === "my" ? "အီးမေးလ် ထည့်ပါ။" : "Please enter your email address.";
        }
        if (!form.course) next.course = t("admission.form.invalidCourse");

        setErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setServerError("");

        if (!validate()) return;

        setStatus("submitting");
        try {
            const response = await fetch("/api/inquiries", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: form.name,
                    phone: form.phone,
                    email: form.email,
                    course: form.course,
                    preferredContact: form.preferredContact,
                    message: form.message,
                    website: form.website,
                    locale,
                    sourcePath: pathname,
                }),
            });

            if (!response.ok) {
                const data = (await response.json().catch(() => null)) as
                    | { error?: string }
                    | null;
                throw new Error(data?.error || "Request failed");
            }

            setStatus("success");
            setForm({
                name: "",
                phone: "",
                email: "",
                course: defaultCourse,
                preferredContact: "phone",
                message: "",
                website: "",
            });
        } catch (error) {
            setServerError(
                error instanceof Error && error.message
                    ? error.message
                    : t("form.errorBody")
            );
            setStatus("error");
        }
    };

    if (status === "success") {
        return (
            <div
                className="rounded-[1.5rem] border border-gold-300 bg-gold-50 p-6 sm:p-8"
                role="status"
                aria-live="polite"
            >
                <CheckCircle2 className="h-10 w-10 text-gold-600" aria-hidden="true" />
                <h3 className="mt-4 font-display text-2xl text-navy-900">
                    {t("form.successTitle")}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                    {t("form.successBody")}
                </p>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <a href={telHref(site.phones[0])} className="btn btn-navy">
                        {t("common.callNow")} · {site.phones[0]}
                    </a>
                    <a
                        href={whatsappHref()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                    >
                        {t("common.chatWhatsapp")}
                    </a>
                </div>
                <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-navy-700 underline underline-offset-4"
                >
                    {locale === "my" ? "နောက်ထပ် စာတစ်စောင် ပို့ရန်" : "Send another message"}
                </button>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {status === "error" ? (
                <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                        <strong className="block font-semibold">
                            {t("form.errorTitle")}
                        </strong>
                        {serverError || t("form.errorBody")}
                    </span>
                </div>
            ) : null}

            <div className={compact ? "space-y-5" : "grid gap-5 sm:grid-cols-2"}>
                <div>
                    <label className="label-lux" htmlFor="inquiry-name">
                        {t("common.name")} <span className="text-red-600">*</span>
                    </label>
                    <input
                        id="inquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(event) => update("name", event.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "inquiry-name-error" : undefined}
                        className="input-lux"
                        placeholder={t("admission.form.namePlaceholder")}
                    />
                    {errors.name ? (
                        <p id="inquiry-name-error" className="mt-1 text-xs text-red-700">
                            {errors.name}
                        </p>
                    ) : null}
                </div>

                <div>
                    <label className="label-lux" htmlFor="inquiry-phone">
                        {t("common.phoneNumber")} <span className="text-red-600">*</span>
                    </label>
                    <input
                        id="inquiry-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        required
                        value={form.phone}
                        onChange={(event) => update("phone", event.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "inquiry-phone-error" : undefined}
                        className="input-lux"
                        placeholder={t("admission.form.phonePlaceholder")}
                    />
                    {errors.phone ? (
                        <p id="inquiry-phone-error" className="mt-1 text-xs text-red-700">
                            {errors.phone}
                        </p>
                    ) : null}
                </div>
            </div>

            <div className={compact ? "space-y-5" : "grid gap-5 sm:grid-cols-2"}>
                <div>
                    <label className="label-lux" htmlFor="inquiry-email">
                        {t("common.email")}{" "}
                        <span className="font-normal text-charcoal/45">
                            ({t("common.optional")})
                        </span>
                    </label>
                    <input
                        id="inquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(event) => update("email", event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "inquiry-email-error" : undefined}
                        className="input-lux"
                        placeholder={t("admission.form.emailPlaceholder")}
                    />
                    {errors.email ? (
                        <p id="inquiry-email-error" className="mt-1 text-xs text-red-700">
                            {errors.email}
                        </p>
                    ) : null}
                </div>

                <div>
                    <label className="label-lux" htmlFor="inquiry-course">
                        {t("common.interestedCourse")} <span className="text-red-600">*</span>
                    </label>
                    <select
                        id="inquiry-course"
                        name="course"
                        required
                        value={form.course}
                        onChange={(event) => update("course", event.target.value)}
                        aria-invalid={Boolean(errors.course)}
                        aria-describedby={
                            errors.course ? "inquiry-course-help inquiry-course-error" : "inquiry-course-help"
                        }
                        className="input-lux"
                    >
                        <option value="">{t("common.selectCourse")}</option>
                        {courses.map((course) => (
                            <option key={course.slug} value={course.slug}>
                                {pick(course.title)}
                            </option>
                        ))}
                        <option value="not-sure">{t("admission.form.notSure")}</option>
                    </select>
                    <p id="inquiry-course-help" className="mt-1 text-xs text-charcoal/50">
                        {t("admission.form.courseHelp")}
                    </p>
                    {errors.course ? (
                        <p id="inquiry-course-error" className="mt-1 text-xs text-red-700">
                            {errors.course}
                        </p>
                    ) : null}
                </div>
            </div>

            <fieldset>
                <legend className="label-lux">{t("common.preferredContact")}</legend>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {(
                        [
                            ["phone", t("admission.form.contactPhone")],
                            ["viber", t("admission.form.contactViber")],
                            ["whatsapp", t("admission.form.contactWhatsapp")],
                            ["email", t("admission.form.contactEmail")],
                        ] as const
                    ).map(([value, label]) => (
                        <label
                            key={value}
                            className={`flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2.5 text-xs font-semibold transition-colors ${
                                form.preferredContact === value
                                    ? "border-gold-500 bg-gold-50 text-navy-950"
                                    : "border-navy-900/15 bg-card text-charcoal/65 hover:border-gold-400"
                            }`}
                        >
                            <input
                                type="radio"
                                name="preferredContact"
                                value={value}
                                checked={form.preferredContact === value}
                                onChange={(event) => update("preferredContact", event.target.value)}
                                className="accent-gold-600"
                            />
                            {label}
                        </label>
                    ))}
                </div>
                <p className="mt-1 text-xs text-charcoal/50">
                    {t("admission.form.contactHelp")}
                </p>
            </fieldset>

            <div>
                <label className="label-lux" htmlFor="inquiry-message">
                    {t("common.message")}{" "}
                    <span className="font-normal text-charcoal/45">
                        ({t("common.optional")})
                    </span>
                </label>
                <textarea
                    id="inquiry-message"
                    name="message"
                    rows={compact ? 3 : 4}
                    maxLength={1500}
                    value={form.message}
                    onChange={(event) => update("message", event.target.value)}
                    className="input-lux resize-y"
                    placeholder={t("admission.form.messagePlaceholder")}
                />
            </div>

            {/* Honeypot: hidden from people, tempting for bots. */}
            <div className="hidden" aria-hidden="true">
                <label htmlFor="inquiry-website">{t("admission.form.honeypot")}</label>
                <input
                    id="inquiry-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(event) => update("website", event.target.value)}
                />
            </div>

            <p className="text-xs leading-relaxed text-charcoal/50">
                {t("admission.form.privacy")}
            </p>

            <button
                type="submit"
                disabled={status === "submitting"}
                className="btn btn-gold w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
            >
                {status === "submitting" ? (
                    <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        {t("common.sending")}
                    </>
                ) : (
                    <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        {t("common.sendInquiry")}
                    </>
                )}
            </button>
            <div aria-live="polite" className="sr-only">
                {status === "submitting" ? t("common.sending") : ""}
            </div>
        </form>
    );
}
