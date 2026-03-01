"use client";

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && (!user || user.role !== "student")) {
            router.push("/login");
        }
    }, [user, isLoading, router]);

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row gap-12">
            <motion.aside
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="w-full md:w-64 shrink-0"
            >
                <div className="sticky top-24">
                    <div className="mb-8">
                        <h2 className="text-xl font-serif">Welcome back,</h2>
                        <p className="text-muted-foreground">{user.name}</p>
                    </div>

                    <nav className="space-y-2">
                        <div className="px-4 py-2 bg-white/5 rounded-lg text-sm font-medium border border-white/5">
                            Program Progress
                        </div>
                        <div className="px-4 py-2 text-sm text-muted-foreground hover:text-white transition-colors cursor-pointer">
                            Task Submissions
                        </div>
                        <div className="px-4 py-2 text-sm text-muted-foreground hover:text-white transition-colors cursor-pointer">
                            Certificates
                        </div>
                    </nav>
                </div>
            </motion.aside>

            <motion.main
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex-1"
            >
                {children}
            </motion.main>
        </div>
    );
}
