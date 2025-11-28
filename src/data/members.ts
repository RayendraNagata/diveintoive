export type Member = {
    id: string; // kebab-case, dipakai di URL
    stageName: string;
    fullName: string;
    nativeName: string;
    birthDate: string; // format YYYY-MM-DD
    nationality: string;
    positions: string[]; // daftar posisi
    rolesSummary: string; // ringkasan singkat untuk card
    image: string;        // path to member image
    about: string;        // paragraf utama di profile
    funFacts: string[];   // beberapa fun fact singkat
    recommendedClips: {
        title: string;
        description: string;
        url: string; // boleh placeholder "#" untuk sekarang
    }[];
};

export const members: Member[] = [
    {
        id: "yujin",
        stageName: "Yujin",
        fullName: "An Yu-jin",
        nativeName: "안유진",
        birthDate: "2003-09-01",
        nationality: "South Korean",
        positions: ["Leader", "Main Vocalist", "Lead Dancer"],
        rolesSummary: "Leader, main vocalist and lead dancer.",
        image: "/images/members/yujin2.jpg",
        about:
            "Yujin is the leader of IVE and one of the group’s main vocalists. Before debuting in IVE, she was already known to the public through the project group IZ*ONE. She is often praised for her stable live vocals, bright presence, and the way she guides the team on and off stage.",
        funFacts: [
            "She previously promoted as a member of the project group IZ*ONE.",
            "She attended the School of Performing Arts Seoul.",
            "She is often chosen as a reliable center for live stages and special performances.",
            "She has appeared as an MC on music programs, showing natural hosting skills."
        ],
        recommendedClips: [
            {
                title: "Yujin focus – performance",
                description: "A stage that highlights her stable live vocals and strong dance lines.",
                url: "#"
            },
            {
                title: "Variety appearance",
                description: "Shows her bright personality and leadership in a relaxed setting.",
                url: "#"
            }
        ]
    },
    {
        id: "gaeul",
        stageName: "Gaeul",
        fullName: "Kim Ga-eul",
        nativeName: "김가을",
        birthDate: "2002-09-24",
        nationality: "South Korean",
        positions: ["Main Dancer", "Lead Rapper", "Sub Vocalist"],
        rolesSummary: "Main dancer, lead rapper and the oldest member of IVE.",
        image: "/images/members/gaeul1.jpg",
        about:
            "Gaeul is IVE’s oldest member and main dancer. Her stage name means “autumn” in Korean, and she is known for her clean dance lines and calm, composed presence. On stage she brings sharp performance and controlled power, balancing the group’s overall choreography.",
        funFacts: [
            "She is the oldest member of IVE.",
            "Her stage name means “autumn” in Korean.",
            "She is often praised for precise and tidy dance lines in group choreographies.",
            "Despite her calm image, she enjoys joking around with the younger members."
        ],
        recommendedClips: [
            {
                title: "Dance-focused performance",
                description: "A performance that shows how she anchors the choreography as main dancer.",
                url: "#"
            },
            {
                title: "Rap highlight",
                description: "A clip where her rap tone and timing stand out clearly.",
                url: "#"
            }
        ]
    },
    {
        id: "rei",
        stageName: "Rei",
        fullName: "Naoi Rei",
        nativeName: "直井れい / 레이",
        birthDate: "2004-02-03",
        nationality: "Japanese",
        positions: ["Main Rapper", "Sub Vocalist"],
        rolesSummary: "Japanese main rapper with a deep, unique tone.",
        image: "/images/members/rei2.jpg",
        about:
            "Rei is the Japanese member of IVE and the group’s main rapper. She is known for her deep-toned voice, relaxed rap style, and expressive facial expressions on stage. Fans often associate her with a warm, gentle personality that contrasts with her charismatic performance.",
        funFacts: [
            "She was born in Nagoya, Japan and later moved to Korea to train.",
            "Her low-toned rap style stands out compared to many other girl group rappers.",
            "She enjoys drawing and often personalizes letters or notes with small doodles.",
            "She has mentioned that she likes simple, comfortable fashion with small unique details."
        ],
        recommendedClips: [
            {
                title: "Rap-focused stage",
                description: "Highlights her deep rap tone and relaxed flow during a live performance.",
                url: "#"
            },
            {
                title: "Behind-the-scenes clip",
                description: "Shows her gentle personality and how she interacts with the members.",
                url: "#"
            }
        ]
    },
    {
        id: "wonyoung",
        stageName: "Wonyoung",
        fullName: "Jang Won-young",
        nativeName: "장원영",
        birthDate: "2004-08-31",
        nationality: "South Korean",
        positions: ["Vocalist", "Dancer", "Visual"],
        rolesSummary: "Vocalist, dancer and one of the group’s main visuals.",
        image: "/images/members/wony1.jpg",
        about:
            "Wonyoung is a vocalist, dancer, and one of the representative visuals of IVE. She first gained attention through the survival show Produce 48 and promoted as the center of IZ*ONE before debuting again in IVE. She is known for her tall height, elegant image, and confident stage presence.",
        funFacts: [
            "She previously promoted as the center of the project group IZ*ONE.",
            "Her tall height and proportions often draw attention in group photos and stages.",
            "She has experience as an MC for music and fashion-related programs.",
            "She often talks about enjoying fashion styling and trying different concepts."
        ],
        recommendedClips: [
            {
                title: "Center-focused stage",
                description: "Shows her ability to lead formations and maintain strong expressions.",
                url: "#"
            },
            {
                title: "Interview or MC clip",
                description: "Highlights her confident speaking tone and hosting skills.",
                url: "#"
            }
        ]
    },
    {
        id: "liz",
        stageName: "Liz",
        fullName: "Kim Ji-won",
        nativeName: "김지원",
        birthDate: "2004-11-21",
        nationality: "South Korean",
        positions: ["Main Vocalist"],
        rolesSummary: "Main vocalist with a warm, rich vocal tone.",
        image: "/images/members/liz1.jpg",
        about:
            "Liz is the main vocalist of IVE, known for her warm tone and emotional delivery. She was born on Jeju Island and is often described as shy and soft-spoken off stage, but powerful when she sings. Her vocals add depth and color to IVE’s tracks, especially in choruses and ad-libs.",
        funFacts: [
            "She was born on Jeju Island, South Korea.",
            "Fans often describe her voice as warm and comforting.",
            "She has a quieter personality but becomes very focused when recording or performing.",
            "She has mentioned enjoying listening to ballads and vocal-focused songs."
        ],
        recommendedClips: [
            {
                title: "Live vocal performance",
                description: "A stage where her main vocal lines and high notes stand out clearly.",
                url: "#"
            },
            {
                title: "Vocal-focused clip",
                description: "A recording or behind-the-scenes video that shows her practicing or singing live.",
                url: "#"
            }
        ]
    },
    {
        id: "leeseo",
        stageName: "Leeseo",
        fullName: "Lee Hyun-seo",
        nativeName: "이현서 / 이서",
        birthDate: "2007-02-21",
        nationality: "South Korean",
        positions: ["Lead Dancer", "Sub Vocalist", "Maknae"],
        rolesSummary: "Lead dancer, sub vocalist and the youngest member of IVE.",
        image: "/images/members/leeseo1.jpg",
        about:
            "Leeseo is the youngest member of IVE, serving as a lead dancer and sub vocalist. She was a kids model before joining Starship Entertainment as a trainee. On stage she brings bright energy and sharp movements, while off stage she is often described as cheerful and full of aegyo.",
        funFacts: [
            "She is the youngest member (maknae) of IVE.",
            "Before debuting, she worked as a kids model.",
            "Other members often describe her as a mood-maker with a bright personality.",
            "She has a lot of natural aegyo, especially when interacting with the older members."
        ],
        recommendedClips: [
            {
                title: "Dance-focused fancam",
                description: "Shows her sharp movements and energy as a lead dancer.",
                url: "#"
            },
            {
                title: "Variety or behind-the-scenes clip",
                description: "Highlights her cheerful personality and playful interactions.",
                url: "#"
            }
        ]
    }
];
