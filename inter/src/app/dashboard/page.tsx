"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, FileUp, Github, Globe, Clock, ArrowRight, MessageSquare, Calendar as CalendarIcon, UploadCloud, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";
import { mockPrograms, Program } from "@/data/mock-programs";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// --- Mock Data ---
type TaskStatus = "pending" | "in-progress" | "submitted" | "reviewed";

interface Task {
    id: string;
    title: string;
    description: string;
    deadline: string;
    status: TaskStatus;
    feedback?: string;
    submission?: {
        githubUrl: string;
        demoUrl?: string;
        fileName?: string;
    };
}

const INITIAL_TASKS: Task[] = [
    {
        id: "t1",
        title: "Design Systems Architecture",
        description: "Analyze and document the core foundational design tokens (colors, typography, spacing) required for the new enterprise application. Submit a comprehensive markdown report.",
        deadline: "Oct 22, 2026",
        status: "reviewed",
        feedback: "Excellent breakdown of the token hierarchy. Your color scales are perfectly accessible. Good job!",
        submission: { githubUrl: "https://github.com/student/design-tokens", demoUrl: "https://figma.com/file" }
    },
    {
        id: "t2",
        title: "Component Library Implementation",
        description: "Build a comprehensive UI component library using Tailwind CSS and Framer Motion. Ensure accessibility standards are met and package it as a mock NPM registry submission. Include Buttons, Inputs, and Modal dialogs.",
        deadline: "Nov 05, 2026",
        status: "in-progress"
    },
    {
        id: "t3",
        title: "WebGL & GSAP Animation",
        description: "Implement a scroll-driven 3D landing page using Three.js or Spline combined with GSAP ScrollTrigger. Focus on performance optimization.",
        deadline: "Nov 20, 2026",
        status: "pending"
    },
    {
        id: "t4",
        title: "Final Capstone Project",
        description: "Build a full-stack Next.js application integrating all learned principles. Must include authentication, database persistence, and advanced frontend animations.",
        deadline: "Dec 10, 2026",
        status: "pending"
    },
];

export default function DashboardPage() {
    const { user } = useAuth();
    const [enrolledPrograms, setEnrolledPrograms] = useState<Program[]>([]);

    // Task State
    const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
    const [activeTaskId, setActiveTaskId] = useState<string | null>(null);

    // Form State
    const [githubUrl, setGithubUrl] = useState("");
    const [demoUrl, setDemoUrl] = useState("");
    const [fileName, setFileName] = useState("");

    // --- Loading Programs ---
    useEffect(() => {
        if (user) {
            const stored = localStorage.getItem(`joinedPrograms_${user.email}`);
            if (stored) {
                const programIds = JSON.parse(stored) as string[];
                const joined = mockPrograms.filter(p => programIds.includes(p.id));
                setEnrolledPrograms(joined);
            }
        }
    }, [user]);

    // --- Progress Calculation ---
    const completedTasksCount = tasks.filter(t => t.status === "reviewed").length;
    const progressPercentage = Math.round((completedTasksCount / tasks.length) * 100);

    // --- Handlers ---
    const handleOpenSubmission = (task: Task) => {
        setActiveTaskId(task.id);
        setGithubUrl(task.submission?.githubUrl || "");
        setDemoUrl(task.submission?.demoUrl || "");
        setFileName(task.submission?.fileName || "");
    };

    const handleCloseSubmission = () => {
        setActiveTaskId(null);
    };

    const handleFileUpload = () => {
        // Mock file selection
        setTimeout(() => setFileName("project-archive-v1.zip"), 500);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (githubUrl && activeTaskId) {
            setTasks(prev => prev.map(t => {
                if (t.id === activeTaskId) {
                    return {
                        ...t,
                        status: "submitted",
                        submission: { githubUrl, demoUrl, fileName }
                    };
                }
                return t;
            }));

            // Auto close after sumbit
            setTimeout(() => {
                setActiveTaskId(null);
            }, 1000);
        }
    };

    // --- Helper UI Components ---
    const StatusBadge = ({ status }: { status: TaskStatus }) => {
        switch (status) {
            case "reviewed":
                return <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-green-500/10 text-green-400 border border-green-500/20 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Completed</span>;
            case "submitted":
                return <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-yellow-500/10 text-yellow-500 border border-yellow-500/20 flex items-center gap-1"><Clock className="w-3 h-3" /> Under Review</span>;
            case "in-progress":
                return <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-primary/10 text-primary border border-primary/20">Active</span>;
            default:
                return <span className="px-2.5 py-1 text-xs font-medium rounded-md bg-white/5 text-muted-foreground border border-white/10">Pending</span>;
        }
    };

    const activeTask = tasks.find(t => t.id === activeTaskId);

    return (
        <div className="space-y-12 pb-24">
            {/* Header */}
            <section>
                <h1 className="text-3xl font-serif mb-2">Student Dashboard</h1>
                <p className="text-muted-foreground text-sm max-w-2xl mb-8 leading-relaxed">
                    Welcome back, {user?.name || "Student"}. Track your progress, submit active assignments, and review mentor feedback.
                </p>

                {/* Progress Bar */}
                <div className="bg-[#050505] border border-white/10 rounded-2xl p-6 md:p-8 mb-12 shadow-[0_0_20px_rgba(255,255,255,0.02)]">
                    <div className="flex justify-between items-end mb-4">
                        <div>
                            <h3 className="font-medium text-lg mb-1">Overall Progress</h3>
                            <p className="text-sm text-muted-foreground">{completedTasksCount} of {tasks.length} Modules Completed</p>
                        </div>
                        <span className="text-2xl font-serif font-medium text-primary">{progressPercentage}%</span>
                    </div>
                    <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercentage}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                            className="h-full bg-gradient-to-r from-primary/80 to-purple-500/80 rounded-full"
                        />
                    </div>
                </div>

                {/* Joined Programs Section */}
                <div className="mb-12">
                    <h2 className="text-xl font-serif mb-6 flex items-center">
                        Active Programs
                        <span className="ml-3 px-2.5 py-0.5 rounded-full bg-white/10 text-xs text-white">{enrolledPrograms.length}</span>
                    </h2>

                    {enrolledPrograms.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {enrolledPrograms.map((program) => (
                                <div key={program.id} className="bg-[#0a0a0a] border border-white/10 rounded-xl p-6 relative overflow-hidden group">
                                    <div className="absolute top-0 left-0 w-1 h-full bg-primary/80" />
                                    <h3 className="font-medium text-lg mb-2">{program.title}</h3>
                                    <p className="text-xs text-muted-foreground mb-4">Duration: {program.duration}</p>
                                    <div className="flex gap-2 mb-6">
                                        <span className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[10px] uppercase tracking-wider">Enrolled</span>
                                        <span className="px-2 py-1 bg-white/5 border border-white/5 rounded text-[10px] text-muted-foreground">{program.techStack[0]}</span>
                                    </div>
                                    <Button variant="ghost" size="sm" className="w-full justify-between group-hover:bg-white/5">
                                        View Curriculum <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-[#0a0a0a] border border-white/10 rounded-xl p-8 text-center flex flex-col items-center justify-center">
                            <Clock className="w-8 h-8 text-muted-foreground mb-4 opacity-50" />
                            <h3 className="font-medium mb-2">No active programs</h3>
                            <p className="text-sm text-muted-foreground mb-6">You haven&apos;t joined any internship programs yet.</p>
                            <Link href="/programs">
                                <Button>Explore Programs</Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Task Management Grid */}
                <div>
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-serif">Assigned Tasks</h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {tasks.map((task) => (
                            <motion.div
                                key={task.id}
                                layoutId={`task-card-${task.id}`}
                                className={`bg-[#050505] border rounded-2xl p-6 flex flex-col transition-all ${task.status === "in-progress" ? "border-primary/30 shadow-[0_0_20px_rgba(255,255,255,0.03)]" : "border-white/10"
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-4 gap-4">
                                    <h3 className={`font-medium text-lg leading-tight ${task.status === "pending" ? "text-muted-foreground text-opacity-80" : "text-white"}`}>
                                        {task.title}
                                    </h3>
                                    <StatusBadge status={task.status} />
                                </div>

                                <p className="text-sm text-muted-foreground mb-6 flex-grow leading-relaxed">
                                    {task.description}
                                </p>

                                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-6 bg-black/40 p-3 rounded-lg border border-white/5">
                                    <div className="flex items-center">
                                        <CalendarIcon className="w-3.5 h-3.5 mr-1.5 opacity-70" />
                                        Deadline: <span className="text-white ml-1">{task.deadline}</span>
                                    </div>
                                </div>

                                {/* Interaction Area / Status Specifics */}
                                <div className="mt-auto pt-4 border-t border-white/5">
                                    {(task.status === "in-progress" || task.status === "pending") && (
                                        <Button
                                            variant={task.status === "in-progress" ? "primary" : "secondary"}
                                            className="w-full justify-between"
                                            onClick={() => handleOpenSubmission(task)}
                                        >
                                            {task.status === "in-progress" ? "Submit Project" : "View Details / Start"}
                                            <ArrowRight className="w-4 h-4 ml-2 opacity-70" />
                                        </Button>
                                    )}

                                    {task.status === "submitted" && (
                                        <Button variant="outline" className="w-full justify-between bg-yellow-500/5 hover:bg-yellow-500/10 border-yellow-500/20 text-yellow-500" onClick={() => handleOpenSubmission(task)}>
                                            Update Submission <FileUp className="w-4 h-4 ml-2" />
                                        </Button>
                                    )}

                                    {task.status === "reviewed" && task.feedback && (
                                        <div className="bg-green-500/5 rounded-lg p-4 border border-green-500/10 flex gap-3">
                                            <MessageSquare className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                                            <div>
                                                <p className="text-xs font-medium text-green-400 mb-1">Mentor Feedback</p>
                                                <p className="text-sm text-muted-foreground">{task.feedback}</p>

                                                <div className="flex gap-4 mt-3 pt-3 border-t border-green-500/10">
                                                    <a href={task.submission?.githubUrl} target="_blank" rel="noreferrer" className="text-xs text-blue-400 hover:underline flex items-center">
                                                        <Github className="w-3 h-3 mr-1" /> Source Code
                                                    </a>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Submission Modal / Expandable Area Overlay */}
            <AnimatePresence>
                {activeTaskId && activeTask && activeTask.status !== "reviewed" && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    >
                        <motion.div
                            layoutId={`task-card-${activeTaskId}`}
                            className="bg-[#0a0a0a] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
                        >
                            <Button
                                variant="ghost"
                                className="absolute right-4 top-4 hover:bg-white/10 rounded-full z-10 p-2"
                                onClick={handleCloseSubmission}
                            >
                                <X className="w-5 h-5 text-muted-foreground" />
                            </Button>

                            <div className="p-8">
                                <h2 className="text-2xl font-serif mb-2 pr-8">{activeTask.title}</h2>
                                <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
                                    {activeTask.description}
                                </p>

                                <form onSubmit={handleSubmit} className="space-y-6 bg-black border border-white/5 rounded-xl p-6">
                                    <div className="mb-6 pb-6 border-b border-white/5">
                                        <h3 className="text-sm font-medium mb-4 flex items-center gap-2">
                                            <UploadCloud className="w-4 h-4 text-primary" />
                                            Project Files
                                        </h3>
                                        <div
                                            onClick={handleFileUpload}
                                            className="border-2 border-dashed border-white/10 hover:border-white/30 rounded-xl p-8 text-center cursor-pointer transition-colors bg-white/[0.02]"
                                        >
                                            {fileName ? (
                                                <div className="flex flex-col items-center">
                                                    <FileUp className="w-8 h-8 text-primary mb-3" />
                                                    <p className="text-sm font-medium text-white">{fileName}</p>
                                                    <p className="text-xs text-muted-foreground mt-1">Click to replace</p>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col items-center">
                                                    <UploadCloud className="w-8 h-8 text-muted-foreground mb-3" />
                                                    <p className="text-sm text-muted-foreground">Click to upload .zip or .tar.gz (Max 50MB)</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="text-sm font-medium flex items-center gap-2">
                                            <Globe className="w-4 h-4 text-primary" />
                                            External Links
                                        </h3>
                                        <div className="bg-white/5 border border-white/10 rounded-xl p-4 relative">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Github className="w-4 h-4 text-white" />
                                                <h4 className="font-medium text-sm">GitHub Repository <span className="text-red-400">*</span></h4>
                                            </div>
                                            <input
                                                type="url"
                                                required
                                                placeholder="https://github.com/username/repo"
                                                value={githubUrl}
                                                onChange={(e) => setGithubUrl(e.target.value)}
                                                className="w-full bg-black border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-white/30 text-white"
                                            />
                                        </div>
                                        <div className="bg-white/5 border border-white/10 rounded-xl p-4 relative">
                                            <div className="flex items-center gap-2 mb-2">
                                                <Globe className="w-4 h-4 text-white" />
                                                <h4 className="font-medium text-sm">Live Demo URL</h4>
                                            </div>
                                            <input
                                                type="url"
                                                placeholder="https://my-component-lib.vercel.app"
                                                value={demoUrl}
                                                onChange={(e) => setDemoUrl(e.target.value)}
                                                className="w-full bg-black border border-white/10 rounded-md px-3 py-2 text-sm focus:outline-none focus:border-white/30 text-white"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex justify-end pt-6 border-t border-white/5">
                                        <Button type="button" variant="ghost" onClick={handleCloseSubmission} className="mr-3">
                                            Cancel
                                        </Button>
                                        <Button type="submit" disabled={!githubUrl}>
                                            {activeTask.status === "submitted" ? "Update Submission" : "Complete Task"}
                                        </Button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
