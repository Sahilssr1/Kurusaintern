export interface Program {
  id: string;
  title: string;
  description: string;
  duration: string;
  techStack: string[];
  mentor: {
    name: string;
    role: string;
    avatar?: string;
  };
  eligibility: string;
  startDate: string;
  tags?: string[];
  status: "open" | "coming-soon" | "closed";
}

export const mockPrograms: Program[] = [
  {
    id: "prog-fe-01",
    title: "Frontend Engineering Excellence",
    description: "Master modern web development with Next.js, React, and advanced animation libraries like GSAP and Framer Motion. Ideal for aspiring UI engineers.",
    duration: "12 Weeks",
    techStack: ["React", "Next.js", "Tailwind CSS", "GSAP", "TypeScript"],
    mentor: {
      name: "Ethan Wright",
      role: "Lead UI Engineer"
    },
    eligibility: "Basic HTML/CSS/JS knowledge",
    startDate: "Oct 15, 2026",
    tags: ["Frontend", "UI/UX", "Animation"],
    status: "open"
  },
  {
    id: "prog-be-02",
    title: "Scalable Backend Architecture",
    description: "Build robust APIs and microservices. Learn Node.js, Express, PostgreSQL, and scalable deployment strategies on AWS. Dive deep into database design.",
    duration: "14 Weeks",
    techStack: ["Node.js", "Express", "PostgreSQL", "Docker", "AWS"],
    mentor: {
      name: "Sarah Chen",
      role: "Senior Backend Developer"
    },
    eligibility: "Familiarity with JS and SQL",
    startDate: "Nov 01, 2026",
    tags: ["Backend", "API", "Database"],
    status: "open"
  },
  {
    id: "prog-fs-03",
    title: "Full-Stack SaaS Bootcamp",
    description: "From idea to deployment. Build a complete multi-tenant SaaS application. Covers authentication, payments integration, and complex state management.",
    duration: "16 Weeks",
    techStack: ["Next.js", "Prisma", "Supabase", "Stripe", "tRPC"],
    mentor: {
      name: "Marcus Rodriguez",
      role: "Founding Engineer"
    },
    eligibility: "Previous React experience",
    startDate: "Nov 15, 2026",
    tags: ["Full-Stack", "SaaS", "Next.js"],
    status: "coming-soon"
  },
  {
    id: "prog-ml-04",
    title: "Applied Machine Learning",
    description: "Practical ML for web applications. Implement recommendation engines, NLP pipelines, and computer vision models using Python and TensorFlow.",
    duration: "12 Weeks",
    techStack: ["Python", "TensorFlow", "FastAPI", "Pandas", "Scikit-Learn"],
    mentor: {
      name: "Dr. Elena Volkov",
      role: "ML Researcher"
    },
    eligibility: "Strong Python skills, basic math",
    startDate: "Dec 01, 2026",
    tags: ["AI/ML", "Python", "Data Structure"],
    status: "open"
  }
];
