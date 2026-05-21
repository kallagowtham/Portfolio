export const portfolioData = {
  personal: {
    name: "Kalla Gowtham",
    role: "Cybersecurity Analyst",
    tagline: "Securing the Digital World, One Packet at a Time",
    bio: "A passionate beginner cybersecurity analyst from India, exploring ethical hacking, network security, and digital forensics. Currently building skills through CTF competitions and self-study.",
    location: "Hyderabad, India",
    email: "gowtham@example.com",
    availability: true,
    cvUrl: "#",
    social: {
      github: "https://github.com/gowtham",
      linkedin: "https://linkedin.com/in/gowtham",
      twitter: "",
    },
  },

  heroRoles: [
    "Ethical Hacker",
    "CTF Player",
    "Network Defender",
    "Security Researcher",
  ],

  terminalLines: [
    {
      prompt: "~/gowtham",
      command: "whoami",
      output: "kalla_gowtham — security enthusiast | analyst_in_training",
    },
  ],

  stats: [
    { label: "TryHackMe Rooms", value: 50, suffix: "+" },
    { label: "CTF Solved", value: 10, suffix: "+" },
    { label: "Projects", value: 3, suffix: "+" },
  ],

  skills: [
    { name: "Network Security", level: 65, category: "defense" as const },
    { name: "Linux / Kali", level: 70, category: "tools" as const },
    { name: "Penetration Testing", level: 50, category: "offense" as const },
    { name: "Wireshark", level: 60, category: "tools" as const },
    { name: "Python Scripting", level: 55, category: "coding" as const },
    { name: "OWASP Top 10", level: 60, category: "web" as const },
    { name: "CTF Competitions", level: 65, category: "practice" as const },
    { name: "Nmap / Metasploit", level: 45, category: "tools" as const },
  ],

  projects: [
    {
      id: 1,
      title: "Network Scanner Tool",
      description:
        "A Python-based network scanner using Scapy and Nmap to map open ports and detect active hosts.",
      tags: ["Python", "Nmap", "Scapy", "Networking"],
      github: "https://github.com/gowtham/net-scanner",
      live: "",
      featured: true,
      status: "completed" as const,
    },
    {
      id: 2,
      title: "CTF Writeup Blog",
      description:
        "Documented solutions for 10+ Capture The Flag challenges covering web exploitation, cryptography, and forensics.",
      tags: ["CTF", "Web Exploitation", "Crypto"],
      github: "",
      live: "https://gowtham.dev/ctf",
      featured: true,
      status: "ongoing" as const,
    },
    {
      id: 3,
      title: "Phishing Awareness Simulator",
      description:
        "Educational tool demonstrating common phishing techniques for security awareness training.",
      tags: ["Security", "Python", "Flask", "Education"],
      github: "https://github.com/gowtham/phish-sim",
      live: "",
      featured: false,
      status: "completed" as const,
    },
  ],

  experience: [
    {
      year: "2025",
      title: "Self-Study — Cybersecurity Fundamentals",
      org: "Self-Directed",
      description:
        "Studying CompTIA Security+, TryHackMe, and HackTheBox platforms. Completed 50+ rooms on TryHackMe.",
      type: "learning" as const,
    },
    {
      year: "2024",
      title: "First CTF Competition",
      org: "PicoCTF",
      description:
        "Participated in PicoCTF 2024. Solved challenges in web exploitation and binary analysis.",
      type: "achievement" as const,
    },
    {
      year: "2024",
      title: "B.Tech — Computer Science",
      org: "University Name",
      description:
        "Bachelor's degree in Computer Science, focusing on networks, OS, and security fundamentals.",
      type: "education" as const,
    },
  ],
} as const;

export type ProjectStatus = (typeof portfolioData.projects)[number]["status"];
export type SkillCategory = (typeof portfolioData.skills)[number]["category"];
export type ExperienceType = (typeof portfolioData.experience)[number]["type"];
