"use client";

import { motion } from "framer-motion";
import { Code2, Target, Users, Zap, Terminal, Globe, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const VALUES = [
    {
        icon: Terminal,
        title: "Production Code",
        description: "Move beyond tutorials. Our programs focus on writing production-ready code that solves real-world engineering problems.",
    },
    {
        icon: Users,
        title: "Expert Mentorship",
        description: "Learn directly from senior engineers and founding designers who have built applications scaled to millions of users.",
    },
    {
        icon: Zap,
        title: "Modern Stack",
        description: "Master the exact tools industry leaders use today: Next.js, React, advanced state management, and high-performance animation.",
    },
    {
        icon: Target,
        title: "Career Acceleration",
        description: "We don't just teach code; we prepare you for the interview process with portfolio-worthy projects and mock technical screens.",
    }
];

const TEAM = [
    { name: "Ethan Wright", role: "Lead UI Engineer", initials: "EW", color: "from-blue-500/80 to-cyan-500/80" },
    { name: "Sarah Chen", role: "Senior Backend Developer", initials: "SC", color: "from-purple-500/80 to-pink-500/80" },
    { name: "Marcus Rodriguez", role: "Founding Engineer", initials: "MR", color: "from-orange-500/80 to-red-500/80" },
    { name: "Dr. Elena Volkov", role: "ML Researcher", initials: "EV", color: "from-green-500/80 to-emerald-500/80" },
];

export default function AboutPage() {
    return (
        <main className="min-h-screen pt-32 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto overflow-hidden">
            {/* Hero Section */}
            <section className="max-w-4xl mx-auto text-center mb-32">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="inline-flex items-center justify-center p-3 mb-8 rounded-full bg-white/5 border border-white/10"
                >
                    <Code2 className="w-6 h-6 text-primary" />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-5xl md:text-6xl lg:text-7xl font-serif font-medium mb-8 tracking-tight leading-[1.1]"
                >
                    Bridging the gap between theory and <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">production code.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto"
                >
                    KurusaIntern was founded to solve a simple problem: most learning resources stop where real software engineering begins. We provide the intensive, mentorship-driven environment needed to build high-craft applications.
                </motion.p>
            </section>

            {/* Values Section */}
            <section className="mb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6"
                >
                    <div className="max-w-xl">
                        <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">Core Principles</h2>
                        <p className="text-muted-foreground leading-relaxed">Everything we do is built around these four pillars to ensure you get the most out of your engineering journey.</p>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {VALUES.map((value, idx) => (
                        <motion.div
                            key={value.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-[#050505] border border-white/10 rounded-2xl p-8 hover:border-white/20 transition-colors group"
                        >
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                                <value.icon className="w-5 h-5 text-white" />
                            </div>
                            <h3 className="text-xl font-medium mb-3">{value.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Team Section */}
            <section className="mb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 max-w-2xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-serif font-medium mb-4">Meet the Mentors</h2>
                    <p className="text-muted-foreground leading-relaxed">Our platform is guided by industry veterans dedicated to elevating the next generation of engineers.</p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {TEAM.map((member, idx) => (
                        <motion.div
                            key={member.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex flex-col items-center text-center p-8 bg-black border border-white/5 rounded-2xl"
                        >
                            <div className={`w-20 h-20 rounded-full bg-gradient-to-tr ${member.color} flex items-center justify-center text-2xl font-serif font-medium border-2 border-background shadow-xl mb-6`}>
                                {member.initials}
                            </div>
                            <h3 className="text-lg font-medium mb-1">{member.name}</h3>
                            <p className="text-sm text-primary">{member.role}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-primary/10 to-purple-500/10 border border-white/10 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden"
                >
                    <Globe className="absolute -right-20 -bottom-20 w-96 h-96 text-white/5 -rotate-12" />

                    <div className="relative z-10 max-w-2xl mx-auto">
                        <h2 className="text-3xl md:text-5xl font-serif font-medium mb-6">Ready to build?</h2>
                        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                            Join a cohort of dedicated engineers learning to build software the right way. Explore our open programs today.
                        </p>
                        <Link href="/programs">
                            <Button size="lg" className="bg-white text-black hover:bg-white/90 h-12 px-8 text-base">
                                Explore Programs <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </Link>
                    </div>
                </motion.div>
            </section>
        </main>
    );
}
