"use client";

import { motion } from "framer-motion";
import { Github, Globe, Briefcase } from "lucide-react";
import { Student } from "@/data/mock-students";

export function StudentCard({ student }: { student: Student }) {
    const isAvailable = student.availability === "Available";

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative bg-[#050505] border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-500"
        >
            <div className="absolute inset-x-0 h-32 bg-gradient-to-b from-white/5 to-transparent border-b border-white/5" />

            <div className="relative p-6 pt-12">
                <div className="flex justify-between items-start mb-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary/80 to-purple-500/80 flex items-center justify-center text-xl font-serif font-medium border-2 border-background shadow-xl">
                        {student.avatar}
                    </div>

                    <span className={`text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full border ${isAvailable
                        ? "bg-green-500/10 text-green-400 border-green-500/20"
                        : student.availability === "Open to Offers"
                            ? "bg-blue-500/10 text-blue-400 border-blue-500/20"
                            : "bg-white/5 text-muted-foreground border-white/10"
                        }`}>
                        {student.availability}
                    </span>
                </div>

                <h3 className="text-xl font-medium mb-1">{student.name}</h3>
                <p className="text-sm text-primary mb-4 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    {student.role}
                </p>

                <p className="text-sm text-muted-foreground mb-6 line-clamp-3 leading-relaxed">
                    {student.bio}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {student.skills.slice(0, 4).map((skill) => (
                        <span key={skill} className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-muted-foreground border border-white/5">
                            {skill}
                        </span>
                    ))}
                    {student.skills.length > 4 && (
                        <span className="text-xs px-2 py-1 text-muted-foreground">+{student.skills.length - 4}</span>
                    )}
                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-white/5">
                    {student.githubUrl && (
                        <a
                            href={student.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-md bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white transition-colors"
                        >
                            <Github className="w-4 h-4" />
                        </a>
                    )}
                    {student.portfolioUrl && (
                        <a
                            href={student.portfolioUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-md bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-white transition-colors"
                        >
                            <Globe className="w-4 h-4" />
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
}
