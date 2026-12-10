"use client";

import { X } from "lucide-react";
import { useEffect } from "react";
import LeadForm from "./forms/ManualCourseLeadForm";

interface CallbackModalProps {
    isOpen: boolean;
    onClose: () => void;
    source?: string;
}

export default function CallbackModal({ isOpen, onClose, source }: CallbackModalProps) {
    // Close on escape key
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    return (
        <>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div
                        onClick={onClose}
                        className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm cdpl-animate-fade-in"
                        aria-hidden="true"
                    />

                    {/* Modal Container */}
                    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6">
                        <div
                            className="relative w-full max-w-md cdpl-animate-modal-in"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="callback-modal-title"
                        >
                            {/* Close Button */}
                            <button
                                onClick={onClose}
                                className="absolute right-4 top-4 z-10 rounded-full bg-white/80 p-2 text-slate-500 hover:bg-white hover:text-slate-700 transition-colors"
                                aria-label="Close modal"
                            >
                                <X className="h-5 w-5" />
                            </button>

                            {/* Form Content */}
                            <LeadForm variant="default" className="shadow-2xl border-0" source={source} />
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
