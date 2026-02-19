"use client";

import { FormEvent, useMemo, useState } from "react";
import { format } from "date-fns";

type Wish = {
    id: string;
    name: string;
    message: string;
    created_at: string;
};

type WishesSectionProps = {
    slug: string;
    wishes: any[];
};

const toWish = (value: any): Wish | null => {
    if (!value || typeof value !== "object") return null;
    const name = typeof value.name === "string" ? value.name.trim() : "";
    const message = typeof value.message === "string" ? value.message.trim() : "";
    const createdAt = typeof value.created_at === "string" ? value.created_at : new Date().toISOString();
    const id = typeof value.id === "string" ? value.id : `${name}-${createdAt}`;

    if (!name || !message) return null;
    return { id, name, message, created_at: createdAt };
};

export default function WishesSection({ slug, wishes }: WishesSectionProps) {
    const initialWishes = useMemo(
        () => (Array.isArray(wishes) ? wishes.map(toWish).filter((item): item is Wish => item !== null) : []),
        [wishes]
    );

    const [wishList, setWishList] = useState<Wish[]>(initialWishes);
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [isPending, setIsPending] = useState(false);

    const canSubmit = name.trim().length > 0 && message.trim().length > 0 && !isPending;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (!canSubmit) return;

        setIsPending(true);
        const newWish: Wish = {
            id: `${Date.now()}`,
            name: name.trim(),
            message: message.trim(),
            created_at: new Date().toISOString(),
        };

        window.setTimeout(() => {
            setWishList((prev) => [newWish, ...prev]);
            setName("");
            setMessage("");
            setIsPending(false);
        }, 300);
    };

    return (
        <div className="max-w-2xl mx-auto mt-12">
            <h3 className="text-2xl font-bold text-center mb-2 text-gray-800 font-serif">Wedding Wishes</h3>
            <p className="text-sm text-gray-500 text-center mb-8">
                Demo mode for "{slug}" (messages are local in browser session).
            </p>

            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 mb-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            name="name"
                            type="text"
                            required
                            placeholder="Your Name"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            className="block w-full rounded border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                        <input
                            name="message"
                            type="text"
                            required
                            placeholder="Write a wish..."
                            value={message}
                            onChange={(event) => setMessage(event.target.value)}
                            className="block w-full rounded border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={!canSubmit}
                        className="w-full bg-slate-800 text-white py-2 px-4 rounded hover:bg-slate-900 disabled:opacity-50 transition-colors"
                    >
                        {isPending ? "Posting..." : "Send Wish"}
                    </button>
                </form>
            </div>

            <div className="space-y-4">
                {wishList.length > 0 ? (
                    wishList.map((wish) => {
                        const createdAtDate = new Date(wish.created_at);
                        const dateText = Number.isNaN(createdAtDate.getTime())
                            ? "-"
                            : format(createdAtDate, "dd MMM yyyy");

                        return (
                            <div key={wish.id} className="bg-white p-4 rounded shadow-sm">
                                <h4 className="font-semibold text-gray-800">{wish.name}</h4>
                                <p className="text-gray-600 mt-1">{wish.message}</p>
                                <span className="text-xs text-gray-400 mt-2 block">{dateText}</span>
                            </div>
                        );
                    })
                ) : (
                    <p className="text-center text-gray-500 italic">No wishes yet. Be the first!</p>
                )}
            </div>
        </div>
    );
}
