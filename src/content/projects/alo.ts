import type { Project } from "@/lib/types";

// Àlọ́ is a self-initiated concept by Kelvin (December 2026): brand, cover
// system and app UI, designed and rendered for this case study. It is not a
// shipped product. All book titles, authors, narrators, ratings and figures in
// the screens are invented sample content, and the copy says so.
const img = (name: string, alt: string, width = 1800, height = 1200, caption?: string) => ({
  src: `/images/projects/alo/${name}.jpg`,
  alt,
  width,
  height,
  caption,
});

export const alo: Project = {
  slug: "alo",
  title: "Àlọ́",
  subtitle: "A reading and listening app for African stories",
  description:
    "A self-initiated concept: an app to read, hear, or read along with African books and folktales, in five languages, with local narrators and downloads built for patchy data.",
  intro:
    "In Yorùbá, àlọ́ are the folktales told in the evening, often by moonlight. Àlọ́ is my concept for bringing that into a phone: African books and folktales you can read, hear, or follow along with, narrated in local voices, and designed to keep working when data is expensive or the signal drops.",
  categories: ["Product Design", "Brand Identity", "UI Design"],
  year: "2026",
  role: "Product design · Brand identity · UI design",
  status: "Concept · self-initiated",
  disciplines: ["Product thinking", "UX flows", "UI design", "Brand identity", "Cover system", "Accessibility"],
  tint: "#1B1A3B",
  cover: img(
    "cover",
    "Àlọ́ concept: the moon-and-book logo and the line “African stories to read, hear, or both at once.” beside two iPhones showing the Home screen and a player for “Ìjàpá and the Sky Feast”, above a row of book covers.",
    2400,
    1500,
  ),
  results: [
    { value: "3", label: "Ways into every book: read, listen, or read along" },
    { value: "5", label: "Languages from the first screen: English, Yorùbá, Igbo, Hausa, Pidgin" },
    { value: "6", label: "App screens designed, across four flows" },
    { value: "0", label: "Data needed to keep reading once a book is downloaded" },
  ],
  guidelines: { href: "/brand/alo-brand-guidelines.pdf", size: "1.7 MB" },
  loops: [
    {
      src: "/videos/alo-logo-intro.mp4",
      poster: "/videos/alo-logo-intro.jpg",
      width: 1920,
      height: 1080,
      description:
        "Àlọ́ logo intro on sand: a horizon line draws, a gold moon rises behind it, an open book unfolds across the moon from its spine, the dot drops into place below, then the wordmark Àlọ́ sets letter by letter with its tone marks landing last, above the line “Every story, read or told.”",
      caption: "Logo intro · 6 s · rise, open, land · scored with an original gospel sting",
    },
  ],
  featured: false,
  order: 3.5,
  published: true,
  sections: [
    {
      id: "idea",
      eyebrow: "The idea",
      heading: "Stories are told here, not just read",
      body: [
        "A lot of African storytelling is spoken: folktales at bedtime, proverbs, stories passed down by grandparents. Most reading apps treat audio as an extra, narrators rarely sound like home, and big downloads are a real cost when every megabyte comes out of a data bundle.",
        "So I set three rules for the concept. Every book can be read, heard, or both at once. Language comes first, not last. And nothing assumes a fast, cheap, constant connection.",
        "This is a self-initiated concept, not a shipped product. Every title, author, narrator, rating and number in the screens is invented sample content.",
      ],
    },
    {
      id: "brand",
      eyebrow: "Brand",
      heading: "A moon, an open book, and the dot from the ọ",
      body: [
        "The mark is a full moon with an open book read against it: àlọ́ were told by moonlight. The dot beneath it is the dot under the ọ in Àlọ́, the detail that makes the word Yorùbá. The palette stays quiet, with Night and Moon for the brand, Clay for actions and Palm for offline and free.",
      ],
      images: [
        img("brand", "The Àlọ́ logo in night blue on warm paper, the app icon in moon gold on night blue, and five colour swatches: Night #1B1A3B, Moon #F0B23A, Clay #B9472F, Palm #2F6B4F and Paper #FBF8F3, each with its role."),
      ],
    },
    {
      id: "guidelines",
      eyebrow: "Brand guidelines",
      heading: "Twenty pages so the brand holds together",
      body: [
        "The guidelines cover the name and how to say it, the mark and its construction, lockups, colourways, misuse, colour, type, how to write Yorùbá properly, the cover system, interface principles, voice and tone, and motion and sound.",
      ],
      images: [
        img("guidelines", "Eight pages from the Àlọ́ brand guidelines: the cover, the mark, lockups, colourways, colour, Yorùbá spelling, the cover system and the covers.", 1800, 544),
      ],
    },
    {
      id: "motion",
      eyebrow: "Motion & sound",
      heading: "Rise, open, land",
      body: [
        "The logo intro tells the name: a moon rises over a horizon, the book opens from its spine, the dot drops into place, and the tone marks land last on the wordmark. I scored it with an original gospel sting: organ swell, choir and bells, resolving as the moon settles.",
      ],
    },
    {
      id: "type",
      eyebrow: "Typography",
      heading: "Names spelt properly, every time",
      body: [
        "Fraunces carries titles and the text you read; Inter runs the interface. Yorùbá needs letters most interfaces get wrong: ẹ, ọ and ṣ, often with a tone mark on top. Where a font couldn't stack those marks, I placed them by hand, so a narrator like Bọ́lá Adéyẹmí is never misspelt on screen.",
      ],
      images: [
        img("typography", "Typography board: “Ẹ kú alẹ́” and a folktale passage set in Fraunces, and “1.25×” with interface rows set in Inter, with a note on Yorùbá tone marks.", 1800, 1000),
      ],
    },
    {
      id: "covers",
      eyebrow: "Cover system",
      heading: "Covers that look made, not generated",
      body: [
        "Each sample book has its own composed cover, with real cover typography and one clear idea: the borrowed feathers on Ìjàpá, the danfo's black stripes, a river line through Salt for the River. Folktales share a series frame with a number, so the collection reads as a set on the shelf.",
      ],
      images: [
        img("covers", "Seven sample covers: Ìjàpá and the Sky Feast and Why the Moon Stays Up in the Àlọ́ Folktales series frame, then Salt for the River, The Last Danfo Home, Harmattan Letters, Children of the Lagoon and A Kola for the Stranger.", 1800, 840),
      ],
    },
    {
      id: "onboarding",
      eyebrow: "First run & home",
      heading: "Start with language, not a sign-up form",
      body: [
        "The first question is which languages you read or listen in, with a greeting in each so people recognise their own. Home leads with the book you were in and one tap to keep listening, and every recommendation says why it's there.",
      ],
      images: [
        img("onboarding-home", "Two iPhone screens: language selection listing English, Yorùbá, Igbo, Hausa and Nigerian Pidgin with greetings, and Home with Continue listening, recommendations and Tonight's àlọ́."),
      ],
    },
    {
      id: "read-along",
      eyebrow: "Read along",
      heading: "Hear it and follow the words",
      body: [
        "In read-along mode the sentence being narrated is highlighted and the current word underlined, for children learning to read and adults learning a language. The page and the player share one position, and the sleep timer can stop at the end of the story instead of mid-sentence.",
      ],
      images: [
        img("read-along", "The reader with a highlighted sentence and underlined word above a playback bar, beside the full player for Ìjàpá and the Sky Feast tinted to match its cover, with speed, sleep timer, text and language controls."),
      ],
      callout: "One position, two ways in: the page and the player always agree.",
    },
    {
      id: "offline",
      eyebrow: "Detail & offline",
      heading: "Built for patchy data",
      body: [
        "The book page puts length, pages, languages and narrator in one strip, makes the first chapters free and shows the price before you commit. Downloads show their size up front, data saver audio roughly halves it, and Wi-Fi-only is on by default. Once downloaded, the library keeps working offline and syncs your place later.",
      ],
      images: [
        img("detail-offline", "The book page for Salt for the River with Read and Listen buttons, an info strip and free chapters, beside the Library's Downloaded tab with an offline note, file sizes, storage use and data saver switches."),
      ],
    },
    {
      id: "next",
      eyebrow: "What I'd test next",
      heading: "Questions for real readers",
      body: [
        "Before building, I'd put the read-along and language flows in front of parents, teachers and commuters in Lagos, test whether data saver audio is clear enough on budget earphones, and work out a fair price per book for readers and authors.",
      ],
    },
  ],
};
