"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth-context";

export function Navbar() {
    const pathname = usePathname();
    const { user, logout, isLoading } = useAuth();

    const navItems = [
        { name: "Programs", path: "/programs" },
        { name: "Students", path: "/students" },
        { name: "About", path: "/about" },
        ...(user?.role === "admin" ? [{ name: "Admin", path: "/admin" }] : []),
        ...(user?.role === "student" ? [{ name: "Dashboard", path: "/dashboard" }] : []),
    ];

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-background/50 border-b border-white/5"
        >
            <Link href="/" className="text-xl font-serif font-medium tracking-tight">
                KurusaIntern<span className="text-muted-foreground">.</span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        href={item.path}
                        className={cn(
                            "text-sm font-medium transition-colors hover:text-primary",
                            pathname === item.path ? "text-primary" : "text-muted-foreground"
                        )}
                    >
                        {item.name}
                    </Link>
                ))}
            </nav>

            <div className="flex items-center gap-4">
                {!isLoading && user ? (
                    <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground hidden md:inline-block">
                            {user.name}
                        </span>
                        <Button size="sm" variant="outline" onClick={logout}>Sign Out</Button>
                    </div>
                ) : (
                    <>
                        <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                            Sign In
                        </Link>
                        <Link href="/register">
                            <Button size="sm">Apply Now</Button>
                        </Link>
                    </>
                )}
            </div>
        </motion.header>
    );
}
