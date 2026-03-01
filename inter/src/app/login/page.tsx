"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth, UserRole } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
    const { login } = useAuth();
    const [role, setRole] = useState<UserRole>("student");

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login(role);
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md p-8 border border-white/5 rounded-2xl bg-[#0a0a0a]"
            >
                <div className="mb-8">
                    <h1 className="text-3xl font-serif text-primary mb-2">Access Portal</h1>
                    <p className="text-muted-foreground text-sm">Sign in to your StudyHall account.</p>
                </div>

                <div className="flex bg-black p-1 rounded-lg mb-8 border border-white/5">
                    <button
                        type="button"
                        onClick={() => setRole("student")}
                        className={`flex-1 text-sm py-2 rounded-md transition-colors ${role === "student" ? "bg-white/10 text-white" : "text-muted-foreground"}`}
                    >
                        Student
                    </button>
                    <button
                        type="button"
                        onClick={() => setRole("admin")}
                        className={`flex-1 text-sm py-2 rounded-md transition-colors ${role === "admin" ? "bg-white/10 text-white" : "text-muted-foreground"}`}
                    >
                        Administrator
                    </button>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2 block">Email Address</label>
                        <input
                            type="email"
                            defaultValue={role === "admin" ? "admin@studyhall.com" : "student@example.com"}
                            className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2 block">Password</label>
                        <input
                            type="password"
                            defaultValue="password123"
                            className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors"
                        />
                    </div>

                    <Button type="submit" className="w-full mt-4">
                        Sign In as {role === "admin" ? "Admin" : "Student"}
                    </Button>
                </form>

                <p className="mt-8 text-center text-sm text-muted-foreground">
                    Don&apos;t have an account? <Link href="/register" className="text-primary hover:underline">Apply here</Link>
                </p>
            </motion.div>
        </div>
    );
}
