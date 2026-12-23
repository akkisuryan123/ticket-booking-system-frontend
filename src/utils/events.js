export const categories = ["All", "Music", "Comedy", "Sports", "Workshops", "Performances", "Food & Drink", "Conferences", "Adventure & Activities", "Exhibitions", "Kids"];

export const eventImages = [
  "/images/event-diwali-celebration.jpg",
  "/images/event-delhi-music-fest.jpg",
  "/images/event-neon-dj-night.jpg",
  "/images/event-startup-connect.jpg",
  "/images/event-ai-future-tech-summit.jpg",
  "/images/event-code-warriors-hackathon.jpg",
  "/images/event-standup-comedy-night.jpg",
  "/images/event-laugh-out-loud-live.jpg",
  "/images/event-career-growth-seminar.jpg",
  "/images/event-fullstack-bootcamp.jpg",
  "/images/event-entrepreneurs-meetup.jpg",
  "/images/event-edm-festival-india.jpg",
  "/images/event-cyber-security-workshop.jpg",
  "/images/event-photography-masterclass.jpg",
  "/images/event-youth-leadership-summit.jpg",
  "/images/event-spring-beats-concert.jpg",
];

export const eventImageByKeyword = [
  { keywords: ["jibhi", "manali", "camping", "trek"], image: "/images/jibhi.png" },
  { keywords: ["diwali"], image: "/images/event-diwali-celebration.jpg" },
  { keywords: ["delhi music fest"], image: "/images/event-delhi-music-fest.jpg" },
  { keywords: ["neon dj"], image: "/images/event-neon-dj-night.jpg" },
  { keywords: ["startup connect"], image: "/images/event-startup-connect.jpg" },
  { keywords: ["ai future tech"], image: "/images/event-ai-future-tech-summit.jpg" },
  { keywords: ["code warriors", "hackathon"], image: "/images/event-code-warriors-hackathon.jpg" },
  { keywords: ["stand-up", "stand up comedy"], image: "/images/event-standup-comedy-night.jpg" },
  { keywords: ["laugh out loud"], image: "/images/event-laugh-out-loud-live.jpg" },
  { keywords: ["career growth"], image: "/images/event-career-growth-seminar.jpg" },
  { keywords: ["full stack", "bootcamp"], image: "/images/event-fullstack-bootcamp.jpg" },
  { keywords: ["entrepreneurs meetup"], image: "/images/event-entrepreneurs-meetup.jpg" },
  { keywords: ["edm festival"], image: "/images/event-edm-festival-india.jpg" },
  { keywords: ["cyber security"], image: "/images/event-cyber-security-workshop.jpg" },
  { keywords: ["photography"], image: "/images/event-photography-masterclass.jpg" },
  { keywords: ["youth leadership"], image: "/images/event-youth-leadership-summit.jpg" },
  { keywords: ["spring beats"], image: "/images/event-spring-beats-concert.jpg" },
];

export function getEventImage(name, index = 0) {
  const title = (name || "").trim().toLowerCase();
  const match = eventImageByKeyword.find((entry) =>
    entry.keywords.some((keyword) => title.includes(keyword))
  );
  return match?.image || eventImages[index % eventImages.length];
}

export const heroSlides = [
  { image: "/images/hero-live-concert.jpg", alt: "Live music concert and festival", label: "Live concerts. Unforgettable nights." },
  { image: "/images/hero-dj-night.jpg", alt: "Neon DJ music festival", label: "Feel the beat. Own the night." },
  { image: "/images/hero-tech-conference.jpg", alt: "Technology conference and startup event", label: "Ideas, innovation and new connections." },
  { image: "/images/hero-mountain-escape.jpg", alt: "Mountain getaway in the Himalayas", label: "Escape the ordinary. Explore more." },
];
