"use client";

import { Check, Copy, CreditCard } from "lucide-react";
import { CSSProperties, useState } from "react";
import { pickPaperClipAsset } from "@/lib/paper-clip-utils";

type BankCardVariant = "default" | "notebook";

type BankCardProps = {
    account: { bank_name: string, account_number: string, account_holder: string };
    variant?: BankCardVariant;
    clipSeed?: string;
};

export default function BankCard({ account, variant = "default", clipSeed }: BankCardProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(account.account_number);
            } else {
                // Fallback for HTTP
                const textArea = document.createElement("textarea");
                textArea.value = account.account_number;
                textArea.style.position = "fixed";
                textArea.style.left = "-9999px";
                document.body.appendChild(textArea);
                textArea.focus();
                textArea.select();
                try {
                    document.execCommand('copy');
                } catch (err) {
                    console.error('Fallback: Oops, unable to copy', err);
                }
                document.body.removeChild(textArea);
            }
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    if (variant === "notebook") {
        const notebookClipAsset = pickPaperClipAsset(
            clipSeed ?? `${account.bank_name}-${account.account_number}-${account.account_holder}`
        );
        const notebookClipStyle = {
            ["--soft-clip-image" as string]: `url("${notebookClipAsset}")`,
        } as CSSProperties;

        return (
            <div className="bank-card bank-card--notebook" style={notebookClipStyle}>
                <div className="bank-card-header">
                    <div>
                        <p className="bank-card-label">Bank Name</p>
                        <h3 className="bank-card-bank-name">{account.bank_name}</h3>
                    </div>
                    <CreditCard className="bank-card-icon" size={26} />
                </div>

                <div className="bank-card-section">
                    <p className="bank-card-label">Account Number</p>
                    <div className="bank-card-number-row">
                        <p className="bank-card-number">{account.account_number}</p>
                        <button
                            onClick={handleCopy}
                            className="bank-card-copy"
                            title="Copy Number"
                        >
                            {copied ? <Check size={14} className="text-green-700" /> : <Copy size={14} />}
                        </button>
                    </div>
                </div>

                <div className="bank-card-section">
                    <p className="bank-card-label">Account Holder</p>
                    <p className="bank-card-holder">{account.account_holder}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bank-card w-full max-w-sm bg-gradient-to-br from-slate-700 to-slate-800 text-white p-6 rounded-xl shadow-xl relative overflow-hidden group text-left">
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-500/20 rounded-full -ml-12 -mb-12 blur-xl"></div>

            <div className="relative z-10 flex flex-col h-full justify-between min-h-[180px]">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Bank Name</p>
                        <h3 className="text-xl font-bold font-serif tracking-wide">{account.bank_name}</h3>
                    </div>
                    <CreditCard className="text-slate-500/50" size={32} />
                </div>

                <div className="mt-6">
                    <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Account Number</p>
                    <div className="flex items-center justify-start gap-2">
                        <p className="text-2xl font-mono tracking-wider">{account.account_number}</p>
                        <button
                            onClick={handleCopy}
                            className="bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors ml-2"
                            title="Copy Number"
                        >
                            {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                        </button>
                    </div>
                </div>

                <div className="mt-4">
                    <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Account Holder</p>
                    <p className="text-sm font-medium uppercase tracking-wide opacity-90">{account.account_holder}</p>
                </div>
            </div>
        </div>
    );
}
