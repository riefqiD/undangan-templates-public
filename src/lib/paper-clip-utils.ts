const PAPER_CLIP_ASSETS = ["/Paper Pin.png", "/Paperclips.png"] as const;

export const pickPaperClipAsset = (seed: string) => {
    let hash = 0;
    for (let i = 0; i < seed.length; i += 1) {
        hash = (hash * 31 + seed.charCodeAt(i)) | 0;
    }

    const index = Math.abs(hash) % PAPER_CLIP_ASSETS.length;
    return PAPER_CLIP_ASSETS[index];
};
