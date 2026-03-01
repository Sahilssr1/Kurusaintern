"use client";

import { CheckCircle2, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CertificatesPage() {
    return (
        <div className="space-y-12">
            <section>
                <h1 className="text-3xl font-serif mb-2">My Certificates</h1>
                <p className="text-muted-foreground text-sm max-w-2xl mb-8 leading-relaxed">
                    Cryptographically signed proofs of your accomplishments. Share them on LinkedIn or embed them in your portfolio.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Certificate Card */}
                    <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden group">
                        <div className="aspect-[4/3] bg-gradient-to-br from-primary/10 to-transparent p-8 flex flex-col justify-between relative border-b border-white/5">
                            <div className="flex justify-between items-start">
                                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Verified On-Chain</span>
                                <CheckCircle2 className="w-5 h-5 text-green-500" />
                            </div>

                            <div className="text-center my-auto">
                                <h3 className="font-serif text-2xl mb-1">StudyHall Alumni</h3>
                                <p className="text-sm text-muted-foreground">Frontend Architecture Track</p>
                            </div>

                            <div className="flex justify-between items-end text-xs text-muted-foreground">
                                <span>Issued: 2026</span>
                                <span>ID: SH-8291-FA</span>
                            </div>

                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-6">
                                <Button className="w-full flex items-center gap-2">
                                    <Download className="w-4 h-4" /> Download PDF
                                </Button>
                            </div>
                        </div>

                        <div className="p-4 flex justify-between items-center bg-black">
                            <span className="text-sm font-medium">Frontend Architecture</span>
                            <Button variant="outline" size="sm">Share</Button>
                        </div>
                    </div>

                    {/* Locked Certificate Card */}
                    <div className="bg-black border border-white/5 rounded-2xl overflow-hidden opacity-50 relative">
                        <div className="aspect-[4/3] bg-gradient-to-br from-white/5 to-transparent p-8 flex flex-col justify-between border-b border-white/5 grayscale">
                            <div className="flex justify-between items-start">
                                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">Locked</span>
                            </div>

                            <div className="text-center my-auto">
                                <h3 className="font-serif text-2xl mb-1 text-muted-foreground">Creative Developer</h3>
                                <p className="text-sm text-muted-foreground">Fullstack Track</p>
                            </div>

                            <div className="flex justify-between items-end text-xs text-muted-foreground">
                                <span>Complete Track to Unlock</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
