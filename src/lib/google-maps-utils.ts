export function normalizeGoogleMapsUrl(raw: string | null | undefined): string {
    const value = (raw ?? "").trim();
    if (!value) return "";

    try {
        const url = new URL(value);
        const protocol = url.protocol.toLowerCase();
        if (protocol !== "https:" && protocol !== "http:") return "";

        const host = url.hostname.toLowerCase();
        const path = url.pathname.toLowerCase();
        const isGoogleDomain = /(^|\.)google\./.test(host);
        const isGoogleMapsHost = host === "maps.app.goo.gl" || host.startsWith("maps.google.");
        const isGoogleMapsPath = path.startsWith("/maps");
        const isGooGlMaps = host === "goo.gl" && path.startsWith("/maps");

        if (isGoogleMapsHost || (isGoogleDomain && isGoogleMapsPath) || isGooGlMaps) {
            return url.toString();
        }

        return "";
    } catch {
        return "";
    }
}

export function isGoogleMapsUrl(raw: string | null | undefined): boolean {
    return normalizeGoogleMapsUrl(raw).length > 0;
}
