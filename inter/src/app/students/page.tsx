"use client";

import { motion } from "framer-motion";
import { StudentCard } from "@/components/students/student-card";
import { mockStudents } from "@/data/mock-students";

export default function StudentsPage() {
    return (
        <main className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto">
            <div className="max-w-3xl mb-16">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium mb-6 tracking-tight leading-[1.1]"
                >
                    Meet Our Talent
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg text-muted-foreground leading-relaxed"
                >
                    Explore the profiles of builders, engineers, and designers currently shaping the future through our intensive internship programs.
                </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockStudents.map((student, index) => (
                    <motion.div
                        key={student.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 * index }}
                    >
                        <StudentCard student={student} />
                    </motion.div>
                ))}
            </div>
        </main>
    );
}
