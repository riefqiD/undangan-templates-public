"use client";

import { FormEvent, useMemo, useState } from "react";

type Attendance = "yes" | "no" | "maybe";

type RSVPFormProps = {
    slug: string;
    inviteeId?: string;
};

type RSVPState = {
    name: string;
    attendance: Attendance;
    pax: string;
    message: string;
};

const initialState: RSVPState = {
    name: "",
    attendance: "yes",
    pax: "1",
    message: "",
};

export default function RSVPForm({ slug, inviteeId }: RSVPFormProps) {
    const [form, setForm] = useState<RSVPState>(initialState);
    const [isPending, setIsPending] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");
    const [statusType, setStatusType] = useState<"success" | "error" | "">("");

    const canSubmit = useMemo(() => form.name.trim().length > 0 && !isPending, [form.name, isPending]);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!canSubmit) return;

        setIsPending(true);
        setStatusType("");
        setStatusMessage("");

        window.setTimeout(() => {
            setIsPending(false);
            setStatusType("success");
            setStatusMessage(
                `Thanks ${form.name.trim()}, your RSVP for "${slug}" has been captured in demo mode (not saved to backend).`
            );
            setForm(initialState);
        }, 450);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 max-w-lg mx-auto">
            <h3 className="text-xl font-bold text-center mb-2 text-gray-800 font-serif">Can you attend?</h3>
            <p className="text-sm text-gray-500 text-center mb-6">
                Demo component for public template repo.
            </p>

            {statusType === "success" && (
                <div className="bg-green-50 text-green-700 p-4 rounded mb-6 text-center">
                    {statusMessage}
                </div>
            )}
            {statusType === "error" && (
                <div className="bg-red-50 text-red-700 p-4 rounded mb-6 text-center">
                    {statusMessage}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="slug" value={slug} />
                <input type="hidden" name="inviteeId" value={inviteeId || ""} />

                <div>
                    <label className="block text-sm font-medium text-gray-700">Your Name</label>
                    <input
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                        className="mt-1 block w-full rounded border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        placeholder="e.g. John Doe"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Attendance</label>
                    <select
                        name="attendance"
                        value={form.attendance}
                        onChange={(event) => setForm((prev) => ({ ...prev, attendance: event.target.value as Attendance }))}
                        className="mt-1 block w-full rounded border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    >
                        <option value="yes">Yes, I will attend</option>
                        <option value="no">Sorry, I cannot attend</option>
                        <option value="maybe">Unsure</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Total Guests (Pax)</label>
                    <input
                        name="pax"
                        type="number"
                        min="1"
                        max="5"
                        value={form.pax}
                        onChange={(event) => setForm((prev) => ({ ...prev, pax: event.target.value }))}
                        className="mt-1 block w-full rounded border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700">Message (Optional)</label>
                    <textarea
                        name="message"
                        rows={3}
                        value={form.message}
                        onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                        className="mt-1 block w-full rounded border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        placeholder="Any dietary restrictions or message?"
                    />
                </div>

                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={!canSubmit}
                        className="w-full bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                    >
                        {isPending ? "Sending..." : "Confirm Attendance"}
                    </button>
                </div>
            </form>
        </div>
    );
}
