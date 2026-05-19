import { Project, SocialLink, Experience, Education, Certificate, Achievement } from './components/types';
import { Github, Twitter, Linkedin, Mail, Code2 } from 'lucide-react';


export const INTRO_TEXT = {
  greeting: "Hi, I'm Mayank Choudhary.",
  role: "Aspiring Software Engineer ",
  description: "I specialize in the MERN stack and competitive programming, building scalable web applications and solving complex algorithmic challenges."
};

export const ABOUT_TEXT = [
  "I specialize in building scalable, secure, and high-performance web applications using the MERN stack and Java.",
  "With a strong foundation in core Computer Science fundamentals including DBMS, Operating Systems, Computer Networks, and Object-Oriented Programming, I strive to create efficient and structurally sound software.",
  "Beyond development, I am a passionate problem solver ranked among the top 10% globally on LeetCode. I enjoy tackling algorithmic challenges and continuously exploring new technologies."
];

export const PROJECTS: Project[] = [
  {
    title: "RFQ Auction - British Auction System",
    description: "Developed a full-stack RFQ system where buyers create auctions and suppliers compete with bids in real time. Enabled automatic bid close time extension when bidding activity is detected within a configurable trigger window. Enforced a forced close time, ensuring auctions never extend beyond the defined deadline regardless of bidding activity.",
    tech: ["React", "NodeJS", "Express", "MySQL"],
    github: "https://github.com/mayankchaudharyyy/rfq-auction-system",
    year: "2026",
    image: "/rfq.png"
  },
  {
    title: "Examination Portal",
    description: "Built a full-stack examination portal using the MERN stack to manage online exams end-to-end. Integrated Page Visibility and Fullscreen APIs to detect tab switching and monitor user activity. Integrated Generative AI for automated result evaluation and real-time feedback. Implemented JWT-based authentication and authorization for secure role-based access control.",
    tech: ["MongoDB", "Express", "React", "NodeJS", "Gen AI", "Tailwind CSS"],
    github: "https://github.com/mayankchaudharyyy/examination-portal",
    year: "2025",
    image: "/exm.png"
  },
  {
    title: "Layers - Coupon and Discount Management",
    description: "Developed LAYERS, a full-stack MERN-based Discount and Offer Management System. Implemented role-based access for Store Owners and Users to create, manage, and track coupons. Designed responsive React.js dashboards for analytics and coupon management. Integrated an AI-based voice assistant for improved accessibility and user interaction.",
    tech: ["React", "NodeJS", "MongoDB", "ElevenLabs"],
    github: "https://github.com/mayankchaudharyyy/Layers---Online-coupon-and-discount-Management-",
    year: "2025",
    image: "/coupon.png"
  },
  {
    title: "Real-Time Process Manager System",
    description: "Developed a real-time web dashboard to monitor CPU and memory usage with live process tracking. Implemented Flask-SocketIO for continuous data streaming and instant UI updates. Integrated psutil to retrieve system performance data and maintain historical process records. Visualized CPU and memory trends using interactive graphs for better performance analysis.",
    tech: ["HTML", "CSS", "JavaScript", "Flask", "Socket.IO"],
    github: "https://github.com/mayankchaudharyyy/Real-Time-Process-Monitering-Dashboard",
    year: "2025",
    image: "/gpu.jpg"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    company: "Leave Code Technologies Pvt. Ltd.",
    role: "Software Developer Intern",
    period: "Jun. 2025 – Aug. 2025",
    description: "Collaborated with the development team on live projects, gaining practical experience in web technologies. Contributed to the frontend development of a Discount & Offer Management web application project. Designed and integrated analytics dashboards, giving store owners visibility into coupon usage trends and performance."
  },
  {
    company: "Outlier",
    role: "AI Trainer (Freelance)",
    period: "Dec. 2024 – Mar. 2025",
    description: "Tested and evaluated prompts to analyze large language model (LLM) responses for accuracy and reasoning quality. Earned a 4.7/5 performance rating through high-accuracy evaluations and detailed reasoning feedback. Performed large-scale evaluation of LLM responses across 100+ prompts, enhancing response consistency and quality."
  }
];

export const EDUCATION: Education[] = [
  {
    institution: "Lovely Professional University",
    degree: "Bachelor of Technology in Computer Science and Engineering (CGPA: 8.2)",
    period: "Aug. 2023 – Present"
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    title: "Privacy and Security in Online Social Media - NPTEL IIT Hyderabad",
    date: "Oct. 2025"
  },
  {
    title: "Oracle AI Cloud Database Services 2025 Certified Professional",
    date: "Oct. 2025"
  },
  {
    title: "Oracle Cloud Infrastructure 2025 Generative AI Professional",
    date: "Sep. 2025"
  },
  {
    title: "The Bits and Bytes of Computer Networking",
    date: "Aug. 2024"
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { description: "Ranked among the top 10% globally on LeetCode [Max Rating: 1785]" },
  { description: "Achieved a 3-star rating on CodeChef [Max Rating: 1617]" },
  { description: "Earned a 3-Star SQL Badge on HackerRank" },
  { description: "Secured the runner-up position in the Code Golf coding event on Unstop" }
];

export const SKILLS = [
  "Java", "SQL", "C++", "C", "JavaScript", "React", "NodeJS", "Express", "HTML", "CSS", "Bootstrap", "Tailwind CSS", "MySQL", "MongoDB", "PostgreSQL", "Git", "GitHub", "Figma", "Postman", "Docker", "DBMS", "OS", "CN", "OOP", "System Design", "Problem-Solving", "Adaptability", "Team Collaboration", "Leadership"
];

export const SOCIALS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/mayankchaudharyyy", icon: Github },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/mayankchoudharyy", icon: Linkedin },
  { name: "Email", url: "mailto:mayankchoudhary7289@gmail.com", icon: Mail },
];