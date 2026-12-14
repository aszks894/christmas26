export interface Photo {
  src: string;
  caption: string;
  alt: string;
}

export const SITE = {
  title: "A Christmas Gift For You 🎄",
  description: "Photos, a moodboard, a quiz, a letter, and a playlist — made with love.",
  navBrand: "🎄 For You",
  footerText: "Made with 💙 for Christmas 2026",
};

export const HOME = {
  heroTitle: "[Insert Greeting / Title]",
  heroSubtitle: "[Insert Welcome Subtext]",
  startButtonText: "[Start Button Text] →",
};

export const GALLERY = {
  title: "[Photo Wall Title]",
  subtitle: "[Photo Wall Subtitle]",
  photos: [
    { src: "/images/photo-1.jpg", caption: "[Photo Caption 1]", alt: "[Photo 1 alt text]" },
    { src: "/images/photo-2.jpg", caption: "[Photo Caption 2]", alt: "[Photo 2 alt text]" },
    { src: "/images/photo-3.jpg", caption: "[Photo Caption 3]", alt: "[Photo 3 alt text]" },
    { src: "/images/photo-4.jpg", caption: "[Photo Caption 4]", alt: "[Photo 4 alt text]" },
    { src: "/images/photo-5.jpg", caption: "[Photo Caption 5]", alt: "[Photo 5 alt text]" },
    { src: "/images/photo-6.jpg", caption: "[Photo Caption 6]", alt: "[Photo 6 alt text]" },
    { src: "/images/photo-7.jpg", caption: "[Photo Caption 7]", alt: "[Photo 7 alt text]" },
    { src: "/images/photo-8.jpg", caption: "[Photo Caption 8]", alt: "[Photo 8 alt text]" },
  ] as Photo[],
};

export const MOODBOARD = {
  title: "[Moodboard Title]",
  subtitle: "[Moodboard Subtitle]",
  imageSrc: "/images/moodboard.png",
  imageAlt: "[Moodboard alt text]",
  placeholderLabel: "[Moodboard Image Placeholder: /images/moodboard.png]",
  tapHint: "Tap to fullscreen 🔍",
};

export const QUIZ_CONTENT = {
  title: "[Quiz Title — e.g. How Well Do I Know You?]",
  subtitle: "[Quiz Subtitle]",
  facts: [
    "[Fun Fact Statement 1]",
    "[Fun Fact Statement 2]",
    "[Fun Fact Statement 3]",
    "[Fun Fact Statement 4]",
    "[Fun Fact Statement 5]",
    "[Fun Fact Statement 6]",
  ] as string[],
  noteLabel: "[Optional Note Label]",
  notePlaceholder: "[Optional Note Input Placeholder]",
  submitButtonText: "Submit",
  resultMessage: "You got {score} / {total} right!",
  copyButtonText: "Copy Results 📋",
  copiedText: "Copied!",
};

export const LETTER = {
  title: "[Letter Title]",
  body: [
    "Happy christmas Kimi!\nUr an amazing friend and ilysm",
    "Roses are red,\nViolets are blue,\nI hope you get lots of food,\nMerry christmas 2u Kimi",
  ] as string[],
  signOff: "— Azalea",
};

export const PLAYLIST = {
  title: "[Playlist Title]",
  note: "[Playlist Note]",
  url: "[PASTE_SPOTIFY_LINK_HERE]",
  buttonText: "[Playlist Button Text] ↗",
  coverLabel: "[Playlist Cover Placeholder]",
  coverSrc: "/images/playlist-cover.jpg",
  comingSoonText: "Playlist link coming soon 🎧",
};

export const NEXT_BUTTON_TEXT = "Next →";
