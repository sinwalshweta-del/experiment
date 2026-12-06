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
    // 12 Nov story (Claude Design board 54), plus Shweta's own test story for a dry run of the email
    storyIds: ["da5d24bc-8e11-4d7f-b88e-032c11325628", "c773f0f0-bb02-44b6-a1f6-64cc5680cf9c"],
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
];

export const packByToken = (token: string) => PACKS.find((p) => p.token === token);
export const packForStory = (storyId: string) => PACKS.find((p) => p.storyIds.includes(storyId));
export const packPath = (p: Pack) => `/packs/${p.token}`;
