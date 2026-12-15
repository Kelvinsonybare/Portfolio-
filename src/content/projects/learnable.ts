import type { Project } from "@/lib/types";

// Sources: Kelvin's LearnAble PRD, the LearnAble Brand Guidelines (v1.0, 2026)
// and the live MVP at kelvinsonybare-learnable.vercel.app (tested end to end,
// December 2026). Screens show real app states; "Ada" is a test profile.
const img = (name: string, alt: string, width: number, height: number, caption?: string) => ({
  src: `/images/projects/learnable/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});
const page = (name: string, alt: string, caption?: string) => img(name, alt, 1920, 1080, caption);
const phone = (name: string, alt: string, caption?: string) => img(`screen-${name}`, alt, 780, 1688, caption);

export const learnable: Project = {
  slug: "learnable",
  title: "LearnAble",
  subtitle: "Brand identity and live MVP for an inclusive learning app",
  description:
    "An inclusive learning app for children aged 3 to 12: a full brand identity, mascot and design system, and a live MVP with audio instructions, gentle feedback and a parent dashboard.",
  intro:
    "LearnAble is a calm, friendly learning app for children who need a little extra support with reading, numbers, memory and everyday words, including children with dyslexia, ADHD or autism. I wrote the product requirements, designed the brand identity from the ground up and took it to a live MVP: 25 activities, audio for every instruction, child profiles and a progress dashboard for parents and teachers.",
  categories: ["Product Design", "Brand Identity", "Design Systems", "UI Design"],
  year: "2026",
  role: "Product design · Brand identity · UX & UI",
  status: "Live MVP",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Vercel"],
  disciplines: ["Product requirements", "Brand identity", "Mascot design", "Design system", "Accessible UX", "PWA"],
  tint: "#F28C28",
  liveUrl: "https://kelvinsonybare-learnable.vercel.app",
  liveLabel: "Try the live app",
  cover: img(
    "cover",
    "The LearnAble logo and the line “Every child can learn. At their own pace.” beside three phones showing an activity intro, a correct answer and a memory game, on a warm yellow sun.",
    2400,
    1500,
  ),
  results: [
    { value: "25", label: "Activities across four kinds of learning", kind: "scope" },
    { value: "0", label: "Timers, penalties or buzzers: built for children who learn differently", kind: "spec" },
    { value: "100%", label: "Instructions that can be heard aloud", kind: "spec" },
    { value: "Live", label: "MVP with accounts, child profiles and a parent dashboard", kind: "status" },
  ],
  repoUrl: "https://github.com/Kelvinsonybare/Kelvinsonybare-learnable",
  film: {
    src: "/videos/learnable-film.mp4",
    poster: "/videos/learnable-film.jpg",
    width: 1080,
    height: 1350,
    description:
      "“Every child can learn. At their own pace.” Sunny appears on a warm sun, the four kinds of learning arrive one by one, a letters activity plays with a gentle hint, and the film closes on the LearnAble logo and palette.",
    caption: "Brand film · 16 s · 4:5 · sound on",
  },
  loops: [
    {
      src: "/videos/learnable-logo-intro.mp4",
      poster: "/videos/learnable-logo-intro.jpg",
      width: 1920,
      height: 1080,
      description:
        "LearnAble logo intro: Sunny’s face rises, the sprout grows leaf by leaf, “Learn” and “Able” rise, Sunny cheers and the sprout waves once, then the line “Every child can learn. At their own pace.” appears.",
      caption: "Logo intro · 4.6 s · the sprout grows, then the name",
    },
  ],
  motionUrl: "/motion/learnable",
  featured: true,
  order: 2.5,
  published: true,
  sections: [
    {
      id: "problem",
      eyebrow: "The problem",
      heading: "Most learning apps are built for winning",
      body: [
        "Many children’s apps are fast, noisy and competitive. Children who learn differently are left behind by timers, crowded screens and written instructions they can’t read yet.",
        "LearnAble takes the opposite approach. Every instruction can be heard aloud. Nothing is timed. A wrong answer gets a gentle hint, not a buzzer. Each screen asks one thing at a time, with big buttons and clear pictures.",
      ],
      callout: "Every child can learn. At their own pace.",
      images: [page("story", "The brand story page: “Every child can learn. At their own pace.” beside Sunny the mascot and the line “every child is able to learn”.")],
    },
    {
      id: "principles",
      eyebrow: "Brand foundation",
      heading: "Five values that shape every screen",
      items: [
        { title: "Clear", body: "One idea per screen. Plain words, big type and audio for every instruction." },
        { title: "Patient", body: "No timers, no rush, no penalties. Try again as many times as you need." },
        { title: "Kind", body: "Encouragement over correction. Effort is celebrated, not just right answers." },
        { title: "Inclusive", body: "Designed with children who learn differently in mind from the start, not adapted for them later." },
        { title: "Safe", body: "Collect as little as possible. Never sell, track or compare children, and never diagnose." },
      ],
      images: [page("values", "Mission, vision and the five brand values: Clear, Patient, Kind, Inclusive and Safe.")],
    },
    {
      id: "logo",
      eyebrow: "Logo",
      heading: "A sun with a sprout: warmth and growth",
      body: [
        "The symbol, Sunny, pairs a warm orange sun with a green sprout: encouragement, and learning that grows a little at a time. The wordmark is set in Nunito Black, with “Able” in Deep Leaf green, so the name itself says what the brand believes.",
        "The logo system covers horizontal, stacked, wordmark, symbol and app-icon versions in full colour, reverse, black and white, with construction, clear space, minimum sizes and misuse rules.",
      ],
      imageLayout: "grid",
      images: [
        page("logo", "The primary horizontal LearnAble logo with an explanation of the symbol and wordmark."),
        page("construction", "Logo construction on a grid, showing the x unit taken from the width of Sunny’s face."),
        page("logo-versions", "Logo versions: horizontal, stacked, wordmark, symbol and the yellow app icon."),
        page("colour-versions", "The logo on cream, white, ink, deep green and orange, plus a black one-colour version."),
      ],
    },
    {
      id: "sunny",
      eyebrow: "Mascot",
      heading: "Meet Sunny, always on the child’s side",
      body: [
        "Sunny guides children through every activity, reads instructions aloud and celebrates effort. Four moods cover the app’s moments: happy to welcome, cheer for success, think for “try again” and calm for breaks. Sunny never frowns, never looks cross and never hurries anyone.",
      ],
      imageLayout: "grid",
      images: [
        page("sunny", "Sunny’s four moods: Happy, Cheer, Think and Calm, each with when to use it."),
        page("sunny-rules", "Do and don’t rules for Sunny, including never showing Sunny angry or next to harsh feedback."),
      ],
    },
    {
      id: "colour",
      eyebrow: "Colour & type",
      heading: "Warm, light and accessible by default",
      body: [
        "The palette is warm and never neon: Sunny Orange and Sprout Green for illustration, darker Ember and Deep Leaf for text. Every text pairing is measured against WCAG 2.2, and colour is never the only signal: a correct answer gets a green border, a tick and words.",
        "Nunito brings rounded friendliness to headings, buttons and big activity letters. Lexend, designed to make reading easier, sets all body text.",
      ],
      swatches: [
        { name: "Sunny Orange", hex: "#F28C28", use: "Sunny, highlights, illustration" },
        { name: "Sprout Green", hex: "#7FCFA4", use: "Growth, success, leaves" },
        { name: "Ink", hex: "#2B2A33", use: "Text, outlines, icons" },
        { name: "Cream", hex: "#FFF8EF", use: "Backgrounds, paper" },
        { name: "Ember", hex: "#B04C08", use: "Orange text, links" },
        { name: "Deep Leaf", hex: "#276B4A", use: "Green text, correct answers" },
        { name: "Sunshine", hex: "#FFD66B", use: "Stars, rewards, app icon" },
        { name: "Sky", hex: "#A9DAF5", use: "Memory activities, calm areas" },
      ],
      imageLayout: "grid",
      images: [
        page("palette", "The full colour palette with HEX, RGB and CMYK values."),
        page("accessibility", "Approved text pairings with measured contrast ratios, and colours never to use for text."),
        page("typography", "Typography: Nunito for display and Lexend for text."),
        page("patterns", "Brand patterns (Sunny dots, sprout field, soft stripes, reward stars) and rounded shapes."),
      ],
    },
    {
      id: "experience",
      eyebrow: "The experience",
      heading: "One question at a time, with a voice",
      body: [
        "Each activity opens with Sunny and a spoken instruction. Every question can be heard again with Listen and Again buttons. Answers are large picture tiles. A wrong answer gets a soft nudge and a hint (“Say each picture slowly and listen for the first sound”), and the wrong tile stays visible so the child can learn from it.",
      ],
      steps: ["Hear the instruction", "Answer with pictures", "Get a gentle hint", "Celebrate with stars"],
      stepsLabel: "How an activity flows",
      imageLayout: "grid-3",
      images: [
        phone("intro", "Activity intro: Sunny, an apple and the instruction “Tap the picture that starts with the letter”, with Listen and Let’s start buttons.", "Spoken intro"),
        phone("tryagain", "A wrong answer: the ball is marked “try another” with a hint to say each picture slowly.", "A gentle hint"),
        phone("correct", "A correct answer: the apple tile is ticked with “Yes! Apple starts with A.”", "Celebrating success"),
      ],
    },
    {
      id: "activities",
      eyebrow: "Content",
      heading: "25 activities, four kinds of learning",
      items: [
        { title: "Letters & sounds", body: "First sounds, letter-to-picture matching and simple words." },
        { title: "Numbers", body: "Counting, finding numbers, adding and what comes next." },
        { title: "Memory", body: "Picture pairs and sequences, at three levels." },
        { title: "Everyday words", body: "Colours, shapes, feelings and things at home and school." },
      ],
      imageLayout: "grid-3",
      images: [
        phone("question", "A letters question: “Which picture starts with A?” with a large A and three picture tiles."),
        phone("count", "A counting question: “How many apples?” with two apples and the answers 3, 1 and 2."),
        phone("memory", "The animal pairs memory game with cards turned face up and face down."),
      ],
    },
    {
      id: "grown-ups",
      eyebrow: "For grown-ups",
      heading: "Progress in plain, kind language",
      body: [
        "Parents and teachers create child profiles with only a nickname, an animal picture and a learning level: no full names, birth dates, schools or diagnoses. The dashboard shows activities finished, badges earned and where a little more practice could help.",
        "Access control lives in the database: each grown-up account can only ever see its own children. LearnAble supports learning; it never diagnoses.",
      ],
      comparisons: [
        { instead: "Mia is below average and shows signs of dyscalculia.", say: "Numbers to 10 might need a little more practice." },
        { instead: "Incorrect. Wrong answer.", say: "Nearly! Say each picture slowly and listen for the first sound. Try again." },
        { instead: "Excellent!!! You’re a genius!", say: "Correct! Apple starts with A." },
      ],
      imageLayout: "grid",
      images: [
        img("dashboard", "The parent dashboard: a child card for Ada with 1 of 25 activities finished, 1 badge earned and a practice suggestion.", 1280, 700, "Parent dashboard"),
        img("complete", "The finish screen: “Well done, Ada!” with stars and a new “First steps” badge.", 1280, 700, "Stars and badges for every finished activity"),
      ],
    },
    {
      id: "system",
      eyebrow: "Design system",
      heading: "Components built for small hands",
      list: [
        "Buttons at least 56 px tall, pill-shaped, with a thick blue focus ring for keyboard users",
        "Answer tiles with distinct default, selected, correct and try-again states",
        "Feedback cards that pair Sunny’s mood with words, never colour alone",
        "Motion that is slow and soft, and switched off when a device asks for reduced motion",
        "Installable as a Progressive Web App, with the yellow Sunny app icon",
      ],
      imageLayout: "grid",
      images: [
        page("ui-components", "UI components: buttons, answer tiles, feedback messages, progress bar, stars and badges."),
        page("app-screens", "Five app screens in phone mockups: intro, question, hint, success and memory pairs."),
        img("landing", "The LearnAble homepage: “Every child can learn. At their own pace.” with a live example question.", 1800, 1125, "The live homepage"),
        page("web", "LearnAble on the web, in a browser and on a phone."),
      ],
    },
    {
      id: "in-use",
      eyebrow: "Brand in use",
      heading: "From the app to the classroom",
      body: [
        "The identity extends beyond the screen: social posts and stories, a reward certificate that celebrates effort rather than scores, an A5 flyer for schools and clinics, a sticker sheet that praises trying, and merchandise for children and volunteers.",
      ],
      imageLayout: "grid",
      images: [
        page("social", "Social media posts and stories in the LearnAble style."),
        page("print", "A reward certificate of effort and an A5 flyer."),
        page("stickers", "A reward sticker sheet with Sunny and messages like “I tried my best”."),
        page("merch", "Merchandise: kids’ and team T-shirts, a canvas tote, pin badges and a mug."),
      ],
    },
    {
      id: "voice",
      eyebrow: "Voice",
      heading: "Short, kind, plain and honest",
      body: [
        "Children’s instructions stay under 12 words. Praise is earned and specific, never over the top. Progress notes describe activities, not children, and LearnAble never claims to diagnose dyslexia, ADHD, autism or any other condition.",
      ],
      images: [page("voice", "Voice and tone guidance with examples of what to say and what to avoid.")],
    },
  ],
  gallery: [page("brand-cover", "The cover of the LearnAble Brand Guidelines, version 1.0, 2026.", "LearnAble Brand Guidelines, v1.0")],
};
