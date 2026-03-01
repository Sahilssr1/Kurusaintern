export interface Student {
    id: string;
    name: string;
    role: string;
    avatar: string;
    programId: string;
    skills: string[];
    bio: string;
    githubUrl?: string;
    portfolioUrl?: string;
    availability: "Available" | "Currently Employed" | "Open to Offers";
}

export const mockStudents: Student[] = [
    {
        id: "stu-001",
        name: "Alex Rivera",
        role: "Frontend Developer",
        avatar: "AR",
        programId: "prog-fe-01",
        skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
        bio: "Passionate about creating seamless user experiences. Specializes in building highly interactive, accessible web applications with modern React ecosystems.",
        githubUrl: "https://github.com",
        portfolioUrl: "https://example.com",
        availability: "Available"
    },
    {
        id: "stu-002",
        name: "Jamie Chen",
        role: "Full-Stack Engineer",
        avatar: "JC",
        programId: "prog-fs-03",
        skills: ["TypeScript", "Node.js", "PostgreSQL", "Next.js", "Docker"],
        bio: "Building robust, scalable applications from database to UI. Experienced in designing RESTful and GraphQL APIs for complex data models.",
        githubUrl: "https://github.com",
        availability: "Open to Offers"
    },
    {
        id: "stu-003",
        name: "Taylor Swift",
        role: "UI/UX Engineer",
        avatar: "TS",
        programId: "prog-fe-01",
        skills: ["Figma", "CSS Animation", "React", "Three.js"],
        bio: "Bridging the gap between design and development. I love turning vibrant, high-fidelity mockups into performant, pixel-perfect code.",
        portfolioUrl: "https://example.com",
        availability: "Currently Employed"
    },
    {
        id: "stu-004",
        name: "Jordan Lee",
        role: "Backend Specialist",
        avatar: "JL",
        programId: "prog-be-02",
        skills: ["Python", "Django", "AWS", "Redis", "Microservices"],
        bio: "Focused on high-availability systems and data integrity. Always looking for ways to optimize query performance and reduce latency.",
        githubUrl: "https://github.com",
        availability: "Available"
    },
    {
        id: "stu-005",
        name: "Morgan Davis",
        role: "Machine Learning Engineer",
        avatar: "MD",
        programId: "prog-ml-04",
        skills: ["TensorFlow", "PyTorch", "Python", "Data pipelines"],
        bio: "Interested in applying predictive models to real-world problems. Developing pipelines that clean, transform, and analyze massive datasets.",
        githubUrl: "https://github.com",
        portfolioUrl: "https://example.com",
        availability: "Open to Offers"
    },
    {
        id: "stu-006",
        name: "Casey Smith",
        role: "Frontend Engineer",
        avatar: "CS",
        programId: "prog-fe-01",
        skills: ["Vue.js", "Nuxt", "Tailwind CSS", "Pinia"],
        bio: "Vue enthusiast who values clean, readable code and robust state management. Enjoy building modular component libraries.",
        githubUrl: "https://github.com",
        availability: "Available"
    }
];
