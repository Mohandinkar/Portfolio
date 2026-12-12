import project1 from '../assets/project/project1.png'
import project2 from '../assets/project/project2.png'
import project3 from '../assets/project/project3.png'
import project4 from '../assets/project/project4.png'
import project5 from '../assets/project/project5.png'


export const projects = [
  {
    id: 1,
    title: "PrepVerse",
    category: "AI / Full Stack",
    description:
      "Practice job interviews with AI-generated questions, real-time feedback, and performance analytics.",
    image: project1,
    tags: ["Next.js", "Tailwind CSS", "Firebase"],
    live: "https://prep-verse-jade.vercel.app/",
    github: "https://github.com/Mohandinkar/PrepVerse",
  },
  {
    id: 2,
    title: "polyTalk",
    category: "Full Stack / Real-Time",
    description:
      "Connect with language partners around the world through instant messaging and video calls.",
    image: project5,
    tags: ["React", "Node.js", "Express", "MongoDB", "Stream Chat", "Stream Video", "Zustand", "React Query"],
    live: "https://polytalk-p8mt.onrender.com",
    github: "https://github.com/Mohandinkar/PolyTalk",
  },
  {
    id: 3,
    title: "URL Shortener",
    category: "Backend / Web Application",
    description:
      "Create shareable links, organize saved URLs, and track how often people use them.",
    image: project2,
    tags: ["Node.js", "Express", "MongoDB", "Bootstrap"],
    live: "https://url-ixun.onrender.com/",
    github: "https://github.com/Mohandinkar/URL-Shortner",
  },
  {
    id: 5,
    title: "Discord AI Bot",
    category: "AI / Automation",
    description:
      "A Discord bot that responds to server commands and answers questions using the Gemini API.",
    image: project4,
    tags: ["Node.js", "Discord.js", "Gemini API"],
    live: "",
    github: "https://github.com/Mohandinkar/Discord-Bot",
  },
  {
    id: 4,
    title: "Simon Game",
    category: "Frontend / Interactive Game",
    description:
      "Test your memory by replaying increasingly long sequences of colors and sounds.",
    image: project3,
    tags: ["JavaScript", "HTML", "CSS"],
    live: "https://mohandinkar.github.io/Simon_game/",
    github: "https://github.com/Mohandinkar/Simon_game",
  },
]

export const experience = {
  company: 'TechLathe IT Solutions',
  role: 'Software Developer Intern',
  duration: 'Sep 2024 — Dec 2024',
  location: 'Pune, Maharashtra',
  responsibilities: [
    'Developed and optimized responsive web interfaces using React.js, participating in Git-based collaborative workflows and code reviews to maintain clean, production-ready code.',
    'Integrated RESTful APIs with efficient state management to ensure seamless, low-latency data rendering.',
  ],
  tags: ['React.js', 'REST APIs', 'Git'],
}
