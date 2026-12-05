"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
    AlertCircle,
    CheckCircle2,
    Inbox,
    Loader2,
    Mail,
    Phone,
    RefreshCw,
    Trash2,
} from "lucide-react";
import { useRbacStore } from "@/store/rbac-store";

type InquiryStatus = "new" | "contacted" | "closed";

interface Inquiry {
    _id: string;
    name: string;
    phone: string;
    email?: string;
    course?: string;
    preferredContact: string;
    message?: string;
    locale?: string;
    sourcePath?: string;
    status: InquiryStatus;
    createdAt: string;
}

const STATUS_STYLES: Record<InquiryStatus, string> = {
    new: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/25",
    contacted: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/25",
    closed: "bg-gray-500/15 text-gray-600 dark:text-gray-400 border-gray-500/25",
};

const FILTERS: { value: "all" | InquiryStatus; label: string }[] = [
    { value: "all", label: "All" },
    { value: "new", label: "New" },
    { value: "contacted", label: "Contacted" },
    { value: "closed", label: "Closed" },
];

export default function AdminInquiriesPage() {
    const { currentUser } = useRbacStore();
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filter, setFilter] = useState<"all" | InquiryStatus>("all");
    const [busyId, setBusyId] = useState<string | null>(null);

    const load = useCallback(async () => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch("/api/inquiries", { cache: "no-store" });
            if (!res.ok) throw new Error("Failed to load inquiries");
            const data = (await res.json()) as Inquiry[];
            setInquiries(data);
        } catch {
            setError("Could not load inquiries. Please refresh and try again.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void load();
    }, [load]);

    const filtered = useMemo(
        () => (filter === "all" ? inquiries : inquiries.filter((item) => item.status === filter)),
        [filter, inquiries]
    );

    const counts = useMemo(
        () => ({
            all: inquiries.length,
            new: inquiries.filter((item) => item.status === "new").length,
            contacted: inquiries.filter((item) => item.status === "contacted").length,
            closed: inquiries.filter((item) => item.status === "closed").length,
        }),
        [inquiries]
    );

    const updateStatus = async (id: string, status: InquiryStatus) => {
        setBusyId(id);
        try {
            const res = await fetch(`/api/inquiries/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status }),
            });
            if (!res.ok) throw new Error("Update failed");
            setInquiries((current) =>
                current.map((item) => (item._id === id ? { ...item, status } : item))
            );
        } catch {
            setError("Could not update the inquiry status.");
        } finally {
            setBusyId(null);
        }
    };

    const remove = async (id: string) => {
        if (!window.confirm("Delete this inquiry permanently?")) return;
        setBusyId(id);
        try {
            const res = await fetch(`/api/inquiries/${id}`, { method: "DELETE" });
            if (!res.ok) throw new Error("Delete failed");
            setInquiries((current) => current.filter((item) => item._id !== id));
        } catch {
            setError("Could not delete the inquiry.");
        } finally {
            setBusyId(null);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inquiries</h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-white/40">
                        Admission and contact messages submitted through the public website.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={() => void load()}
                    disabled={loading}
                    className="admin-btn-secondary inline-flex items-center gap-2"
                >
                    <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
                    Refresh
                </button>
            </div>

            {error ? (
                <div className="flex items-start gap-3 rounded-xl border border-red-500/25 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {error}
                </div>
            ) : null}

            <div className="flex flex-wrap gap-2">
                {FILTERS.map((item) => (
                    <button
                        key={item.value}
                        type="button"
                        onClick={() => setFilter(item.value)}
                        aria-pressed={filter === item.value}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors ${
                            filter === item.value
                                ? "border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400"
                                : "border-gray-200 text-gray-500 hover:border-gray-300 dark:border-white/10 dark:text-white/50"
                        }`}
                    >
                        {item.label} ({counts[item.value]})
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="admin-card flex items-center gap-3 text-sm text-gray-500 dark:text-white/50">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading inquiries…
                </div>
            ) : filtered.length === 0 ? (
                <div className="admin-card flex flex-col items-center gap-3 py-12 text-center">
                    <Inbox className="h-8 w-8 text-gray-300 dark:text-white/20" />
                    <p className="text-sm text-gray-500 dark:text-white/50">
                        No inquiries in this view yet.
                    </p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filtered.map((inquiry) => (
                        <article key={inquiry._id} className="admin-card">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                <div className="min-w-0">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h2 className="text-base font-bold text-gray-900 dark:text-white">
                                            {inquiry.name}
                                        </h2>
                                        <span
                                            className={`rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${STATUS_STYLES[inquiry.status]}`}
                                        >
                                            {inquiry.status}
                                        </span>
                                        {inquiry.locale === "my" ? (
                                            <span className="rounded-full bg-gray-500/10 px-2 py-0.5 text-[10px] font-bold text-gray-500 dark:text-white/40">
                                                မြန်မာ
                                            </span>
                                        ) : null}
                                    </div>

                                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-white/45">
                                        <a
                                            href={`tel:${inquiry.phone.replace(/[^\d+]/g, "")}`}
                                            className="inline-flex items-center gap-1 font-semibold text-gray-700 hover:text-blue-600 dark:text-white/70"
                                        >
                                            <Phone className="h-3.5 w-3.5" />
                                            {inquiry.phone}
                                        </a>
                                        {inquiry.email ? (
                                            <a
                                                href={`mailto:${inquiry.email}`}
                                                className="inline-flex items-center gap-1 hover:text-blue-600"
                                            >
                                                <Mail className="h-3.5 w-3.5" />
                                                {inquiry.email}
                                            </a>
                                        ) : null}
                                        <span>Preferred: {inquiry.preferredContact}</span>
                                        {inquiry.course ? <span>Course: {inquiry.course}</span> : null}
                                        <span>{new Date(inquiry.createdAt).toLocaleString()}</span>
                                    </div>

                                    {inquiry.message ? (
                                        <p className="mt-3 whitespace-pre-line rounded-lg bg-gray-50 p-3 text-sm leading-relaxed text-gray-700 dark:bg-white/5 dark:text-white/70">
                                            {inquiry.message}
                                        </p>
                                    ) : null}
                                </div>

                                <div className="flex shrink-0 flex-wrap items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => void updateStatus(inquiry._id, "contacted")}
                                        disabled={busyId === inquiry._id || inquiry.status === "contacted"}
                                        className="inline-flex items-center gap-1 rounded-lg border border-blue-500/30 px-2.5 py-1.5 text-xs font-bold text-blue-600 disabled:opacity-40 dark:text-blue-400"
                                    >
                                        <CheckCircle2 className="h-3.5 w-3.5" />
                                        Contacted
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => void updateStatus(inquiry._id, "closed")}
                                        disabled={busyId === inquiry._id || inquiry.status === "closed"}
                                        className="rounded-lg border border-gray-300 px-2.5 py-1.5 text-xs font-bold text-gray-600 disabled:opacity-40 dark:border-white/15 dark:text-white/60"
                                    >
                                        Close
                                    </button>
                                    {currentUser?.role === "super_admin" ? (
                                        <button
                                            type="button"
                                            onClick={() => void remove(inquiry._id)}
                                            disabled={busyId === inquiry._id}
                                            className="rounded-lg border border-red-500/30 p-1.5 text-red-600 disabled:opacity-40 dark:text-red-400"
                                            aria-label="Delete inquiry"
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </button>
                                    ) : null}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}
