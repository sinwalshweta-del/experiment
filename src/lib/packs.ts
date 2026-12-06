/**
 * Personalised sticker packs (Claude Design boards 31 and 32).
 *
 * Each pack lives at /pack/<token>, a private page only the storyteller is
 * sent. The token is long and random so the page can't be guessed; nothing on
 * it names the person or quotes their story. Files sit in /public/packs/<token>/.
 */
export type Pack = {
  token: string;
  storyIds: string[];
  title: string;
  kicker: string;
  tagline: string;
  letter: { greeting: string; paragraphs: string[]; sign: string };
  stickers: { file: string; name: string }[];
  /** File name of the "download everything" zip in the pack folder. */
  zip: string;
  /** The line under the envelope in the approval email. */
  emailBlurb: string;
  /** Optional wording for packs that are not stickers (e.g. keepsakes). Defaults keep the sticker wording. */
  copy?: {
    subtitle?: string;
    reveal?: string;
    sheet?: string;
    footnote?: string;
    emailInside?: string;
    emailCta?: string;
  };
};

export const PACKS: Pack[] = [
  {
    token: "DZWs3ifDJJT243XbpHNLaq",
    // Kirti's story
    storyIds: ["0e23f1c1-f394-4d63-9c03-f58836b07c65"],
    title: "Things You Took Back",
    kicker: "Things You",
    tagline: "Your peace. Your standards. Your playlist.",
    letter: {
      greeting: "Hey you,",
      paragraphs: [
        "Some signals aren’t worth decoding. Wanting something clear and consistent was never asking for too much.",
        "That was a lot of plot twists for less than a month. You read it right, you said it out loud, and now your story helps the next person spot the same mess a little sooner. You’re not the only one.",
        "Keep the standards. Keep the sparkle. The next chapter is all yours, main character.",
      ],
      sign: "With love,\nGATHER",
    },
    stickers: [
      { file: "sticker-1.png", name: "He couldn’t handle the patakha" },
      { file: "sticker-2.png", name: "Mixed signals? Better playlist now" },
      { file: "sticker-3.png", name: "Main character pass" },
    ],
    zip: "things-you-took-back.zip",
    emailBlurb:
      "Download it now and take back what’s yours: your peace, your standards, your playlist. It’s time to let go of what no longer serves you. Let the glow-up begin.",
  },
  {
    token: "KLAe1s8hGqpERfEuvZ4OTv",
    // Bhavik's story (Claude Design boards 36 + 37)
    storyIds: ["296524e8-3d84-44cb-b3f3-bd7593a35ffd"],
    title: "Better Chemistry",
    kicker: "Next up:",
    tagline: "Same vibe. Better match. Zero static.",
    letter: {
      greeting: "Hey you,",
      paragraphs: [
        "A few dates, a lot of mixed signals, and zero explanation. Not exactly the soundtrack anyone orders.",
        "So we’re calling it: next round, better chemistry. Clearer vibes, more fun, less decoding, more enjoying.",
        "And for the record, saying what you want out loud is the sexiest move on any dating app. Keep doing that.",
        "Stay honest. Keep the good tracks coming.",
      ],
      sign: "With love,\nGATHER",
    },
    stickers: [
      { file: "sticker-1.png", name: "Chemistry, please" },
      { file: "sticker-2.png", name: "Say what you’re after. That’s hot." },
      { file: "sticker-3.png", name: "Mixed signals? Change the track" },
    ],
    zip: "better-chemistry.zip",
    emailBlurb:
      "Download it now: a little manifesting, a better track, and a reminder that saying what you’re after is hot. Next up: better chemistry.",
  },
  {
    token: "9UlgFcSKPY7kwavoQsMGuE",
    // 12 Nov story (Claude Design board 54)
    storyIds: ["da5d24bc-8e11-4d7f-b88e-032c11325628"],
    title: "A whole lot of human.",
    kicker: "A whole lot of",
    tagline: "Three little keepsakes, made just for you.",
    letter: {
      greeting: "Hey,",
      paragraphs: [
        "I’ve been through something really similar, and I genuinely feel you.",
        "And honestly? What you were hoping for wasn’t too much. You liked someone, enjoyed spending time with him, and wanted to see where it could go. A bit of clarity and a little effort back are not wild things to want.",
        "So please don’t spend too long replaying conversations or wondering if you did something wrong. You didn’t. Some people just can’t give us the clarity or interest we’re hoping for. It’s disappointing, sure, but they’re not a puzzle you’re obliged to solve.",
        "Meanwhile, your life is very much still on. Get the good coffee. Make plans, meet people, laugh too loudly, say yes to the fun stuff. There are plenty more people to meet, and none of it needs to wait.",
      ],
      sign: "Big hug (and a latte on us, in spirit),\nTeam GATHER",
    },
    stickers: [
      { file: "sticker-1.png", name: "I see you. I feel you." },
      { file: "sticker-2.png", name: "Don’t lose that spark that makes you you" },
      { file: "sticker-3.png", name: "If the vibe isn’t mutual, make it a coffee date with yourself" },
    ],
    zip: "a-whole-lot-of-human.zip",
    emailBlurb:
      "Download it now: three little keepsakes for your feelings, your spark and your own good company.",
  },
  {
    token: "SNvDbJP5eGLurcQnEjOuDg",
    // 13 Nov story (Claude Design board 72), plus Shweta's test story
    storyIds: ["43ab034e-0f18-42ad-b849-fc314ad51bda", "c773f0f0-bb02-44b6-a1f6-64cc5680cf9c"],
    title: "A little something from the Good Times.",
    kicker: "A little something from the",
    tagline: "Three little keepsakes, made just for you.",
    letter: {
      greeting: "Hey Divyanshi!",
      paragraphs: [
        "Your story made me smile. Cute dates, long chats and lots of laughs!",
        "I wanted to put together a little something to celebrate the good bits, along with a Go-Out Kit for whatever comes next.",
        "So, gloss on, plans open. Go somewhere, try something, have a laugh and keep collecting good stories!",
        "Hope this makes you smile.",
      ],
      sign: "With love,\nTeam GATHER",
    },
    stickers: [
      { file: "good-times-memory-box.png", name: "The Good Times memory box" },
      { file: "go-out-kit.png", name: "The Go-Out Kit" },
      { file: "mixed-signals-mixtape.png", name: "The Mixed Signals mixtape" },
    ],
    zip: "the-good-times.zip",
    emailBlurb:
      "Open it now: a memory box for the good times, a Go-Out Kit for whatever comes next, and a mixtape that's still a great tape.",
    copy: {
      subtitle: "Three little keepsakes, made from your story.",
      reveal: "See your keepsakes",
      sheet: "The whole collection",
      footnote: "Save them, print them or keep them on your phone. They're yours.",
      emailInside: "3 keepsakes and a little note inside. No peeking till you open it.",
      emailCta: "Download & open",
    },
  },
];

export const packByToken = (token: string) => PACKS.find((p) => p.token === token);
export const packForStory = (storyId: string) => PACKS.find((p) => p.storyIds.includes(storyId));
export const packPath = (p: Pack) => `/packs/${p.token}`;
