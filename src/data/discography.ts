
export type Track = { title: string; type?: string };
export type Release = {
    id: string;
    title: string;
    releaseDate: string;
    type: string;
    description: string;
    coverImage?: string;
    tracks: Track[]
};

export const releases: Release[] = [
    {
        id: "eleven",
        title: "ELEVEN",
        releaseDate: "2021-12-01",
        type: "Single Album",
        description: "Debut release of IVE that introduced their confident and elegant concept.",
        coverImage: "/images/covers/IVE Eleven.png",
        tracks: [
            { title: "ELEVEN", type: "Title Track" },
            { title: "Take It" }
        ]
    },
    {
        id: "love-dive",
        title: "LOVE DIVE",
        releaseDate: "2022-04-05",
        type: "Single Album",
        description: "Breakout hit blending graceful visuals with catchy pop hooks.",
        coverImage: "/images/covers/ive love dive.png",
        tracks: [
            { title: "LOVE DIVE", type: "Title Track" },
            { title: "Royal" }
        ]
    },
    {
        id: "after-like",
        title: "After LIKE",
        releaseDate: "2022-08-22",
        type: "Single Album",
        description: "Energetic comeback with strong dance-oriented performance.",
        coverImage: "/images/covers/IVE After Like.png",
        tracks: [
            { title: "After LIKE", type: "Title Track" },
            { title: "My Satisfaction" }
        ]
    },
    {
        id: "ive-ive",
        title: "I’VE IVE",
        releaseDate: "2023-04-10",
        type: "Full Album",
        description: "First full-length album showcasing a wide musical range for IVE.",
        coverImage: "/images/covers/IVE I'VE.jpg",
        tracks: [
            { title: "I AM", type: "Title Track" },
            { title: "Kitsch", type: "Title Track" },
            { title: "Blue Blood" },
            { title: "Lips" },
            { title: "Heroine" },
            { title: "Mine" },
            { title: "Hypnosis" },
            { title: "Not Your Girl" },
            { title: "Next Page" },
            { title: "Cherish" },
            { title: "Shine With Me" }
        ]
    },
    {
        id: "ive-switch",
        title: "IVE SWITCH",
        releaseDate: "2024-04-29",
        type: "EP",
        description: "Second Korean EP with mature styling and refined production.",
        coverImage: "/images/covers/IVE Switch.png",
        tracks: [
            { title: "HEYA", type: "Title Track" },
            { title: "Accendio", type: "Title Track" },
            { title: "Blue Heart" },
            { title: "Ice Queen" },
            { title: "WOW" },
            { title: "Reset" }
        ]
    },
    {
        id: "ive-empathy",
        title: "IVE EMPATHY",
        releaseDate: "2025-02-03",
        type: "EP",
        description: "Third Korean EP — explores deeper emotions and musical growth.",
        coverImage: "/images/covers/IVE Empathy.jpg",
        tracks: [
            { title: "Rebel Heart", type: "Pre-Release Single" },
            { title: "Attitude", type: "Single" },
            { title: "Closer" },
            { title: "Empathy" }
        ]
    },
    {
        id: "ive-secret",
        title: "IVE SECRET",
        releaseDate: "2025-08-25",
        type: "EP",
        description: "Fourth Korean EP released August 2025 with lead single \"XOXZ\".",
        coverImage: "/images/covers/IVE Secret.jpg",
        tracks: [
            { title: "XOXZ", type: "Title Track" },
            { title: "Wild Bird" },
            { title: "Dear, My Feelings" },
            { title: "GOTCHA (Baddest Eros)" },
            { title: "삐빅 (♡Beats)" },
            { title: "Midnight Kiss" }
        ]
    }
];
