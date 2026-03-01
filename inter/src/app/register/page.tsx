"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";

export default function RegisterPage() {
    const { login } = useAuth();

    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        login("student"); // Register redirects to dashboard immediately for mock
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md p-8 border border-white/5 rounded-2xl bg-[#0a0a0a]"
            >
                <div className="mb-8">
                    <h1 className="text-3xl font-serif text-primary mb-2">Apply Now</h1>
                    <p className="text-muted-foreground text-sm">Join the next cohort of creative developers.</p>
                </div>

                <form onSubmit={handleRegister} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2 block">First Name</label>
                            <input type="text" placeholder="Jane" className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors" />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2 block">Last Name</label>
                            <input type="text" placeholder="Doe" className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors" />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2 block">Email Address</label>
                        <input type="email" placeholder="jane@example.com" className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors" />
                    </div>

                    <div>
                        <label className="text-xs font-medium text-muted-foreground uppercase tracking-widest mb-2 block">GitHub Username</label>
                        <input type="text" placeholder="janedoe" className="w-full bg-black border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-white/30 transition-colors" />
                    </div>

                    <Button type="submit" className="w-full mt-4">
                        Submit Application
                    </Button>
                </form>

                <p className="mt-8 text-center text-sm text-muted-foreground">
                    Already admitted? <Link href="/login" className="text-primary hover:underline">Sign in</Link>
                </p>
            </motion.div>
        </div>
    );
}
