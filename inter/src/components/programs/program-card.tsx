"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Calendar, Laptop, CheckCircle2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Program } from "@/data/mock-programs";
import { useAuth } from "@/lib/auth-context";

interface ProgramCardProps {
    program: Program;
    onJoin: (programId: string) => void;
    isJoined: boolean;
}

export function ProgramCard({ program, onJoin, isJoined }: ProgramCardProps) {
    const { user } = useAuth();
    const [enrolling, setEnrolling] = useState(false);

    const handleJoin = async () => {
        setEnrolling(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 800));
        onJoin(program.id);
        setEnrolling(false);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-black/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col hover:border-white/20 transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]"
        >
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h3 className="text-xl font-serif font-medium text-white mb-2">{program.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {program.tags?.map((tag) => (
                            <span key={tag} className="text-xs font-medium px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-muted-foreground">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
                {program.status === "open" ? (
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                        Open
                    </span>
                ) : program.status === "coming-soon" ? (
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/20">
                        Coming Soon
                    </span>
                ) : (
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                        Closed
                    </span>
                )}
            </div>

            <p className="text-sm text-muted-foreground mb-6 line-clamp-3 flex-grow">
                {program.description}
            </p>

            <div className="space-y-3 mb-6">
                <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 mr-3 text-white/40" />
                    <span>{program.duration}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-3 text-white/40" />
                    <span>Starts {program.startDate}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                    <Laptop className="w-4 h-4 mr-3 text-white/40" />
                    <span>{program.techStack.join(", ")}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                    <User className="w-4 h-4 mr-3 text-white/40" />
                    <span>Mentor: {program.mentor.name} ({program.mentor.role})</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 mr-3 text-white/40" />
                    <span>Eligibility: {program.eligibility}</span>
                </div>
            </div>

            <div className="pt-6 border-t border-white/10 mt-auto">
                {isJoined ? (
                    <Button variant="outline" className="w-full bg-white/5 border-white/10 text-white cursor-default hover:bg-white/5 disabled:opacity-100" disabled>
                        <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" /> Joined Program
                    </Button>
                ) : program.status === "open" ? (
                    <Button
                        className="w-full bg-white text-black hover:bg-white/90"
                        onClick={handleJoin}
                        disabled={enrolling || !user}
                    >
                        {enrolling ? "Enrolling..." : user ? "Join Program" : "Sign in to Join"}
                    </Button>
                ) : (
                    <Button variant="outline" className="w-full opacity-50" disabled>
                        {program.status === "coming-soon" ? "Coming Soon" : "Enrollment Closed"}
                    </Button>
                )}
            </div>
        </motion.div>
    );
}
