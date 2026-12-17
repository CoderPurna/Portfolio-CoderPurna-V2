const defaultAvatar = "/avatar-illustration.png";

export const USER = {
  firstName: "Purnabrata",
  lastName: "Dey",
  displayName: "Purnabrata Dey",
  username: "CoderPurna",
  jobTitle: " Full Stack Developer & AI Engineer",
  bio: "Full-Stack Engineer and creator of CoderArena.",
  flipSentences: [
    "Full-Stack Engineer",
    "Creator of CoderArena",
    "Open Source Developer",
  ],
  address: "Kolkata, West Bengal, India",
  timeZone: "Asia/Kolkata",
  phoneNumber: process.env.NEXT_PUBLIC_CONTACT_PHONE_BASE64,
  email: "Y29kZXJwdXJuYUBnbWFpbC5jb20=",
  website: "https://coderpurna.me",
  jobs: [
    {
      title: "Full-Stack Engineer & Creator",
      company: "CoderArena",
      website: "https://coderarena.tech",
    },
  ],
  about: `I'm Purnabrata Dey, a Full-Stack Engineer& AI Engineer with 2+ years of experience building web applications with Next.js, React, Node.js, and TypeScript.

I created [CoderArena](https://coderarena.tech) to help developers practice coding, prepare for technical interviews, and track their progress.

I'm exploring system design, scalable architecture, and open-source development. I speak English, Bengali, and Hindi.`,
  avatar: defaultAvatar,
  avatars: [
    { src: defaultAvatar },
    { src: "/avatar-photo.jpg", zoom: 1.65, origin: "50% 36%" },
  ] as { src: string; zoom?: number; origin?: string }[],
  ogImage: defaultAvatar,
  namePronunciationUrl: process.env.NEXT_PUBLIC_NAME_PRONUNCIATION_URL || "/audio/purnabrata-dey-en-in.wav",
  galleryImages: [] as { src: string; alt: string }[],
  keywords: "Purnabrata Dey, CoderPurna, Full-Stack Engineer, CoderArena",
};
