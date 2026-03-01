"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ProgramCard } from "@/components/programs/program-card";
import { mockPrograms } from "@/data/mock-programs";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";

export default function ProgramsPage() {
    const { user } = useAuth();
    const router = useRouter();
    const [joinedPrograms, setJoinedPrograms] = useState<string[]>([]);

    // Load joined programs from localStorage on client side
    useEffect(() => {
        if (user) {
            const stored = localStorage.getItem(`joinedPrograms_${user.email}`);
            if (stored) {
                setJoinedPrograms(JSON.parse(stored));
            }
        }
    }, [user]);

    const handleJoinProgram = (programId: string) => {
        if (!user) {
            router.push("/login");
            return;
        }

        const newJoined = [...joinedPrograms, programId];
        setJoinedPrograms(newJoined);
        localStorage.setItem(`joinedPrograms_${user.email}`, JSON.stringify(newJoined));
    };

    return (
        <main className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto">
            <div className="max-w-3xl mb-16">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium mb-6 tracking-tight leading-[1.1]"
                >
                    Explore Internships
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-muted-foreground leading-relaxed"
                >
                    Discover high-impact technology programs designed to elevate your engineering skills. Join a cohort, complete guided modules, and build production-ready software.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {mockPrograms.map((program, index) => (
                    <motion.div
                        key={program.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                    >
                        <ProgramCard
                            program={program}
                            onJoin={handleJoinProgram}
                            isJoined={joinedPrograms.includes(program.id)}
                        />
                    </motion.div>
                ))}
            </div>
        </main>
    );
}
