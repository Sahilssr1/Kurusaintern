"use client";

import { useState } from "react";
import { CheckCircle2, XCircle, ExternalLink, Users, FileCheck2, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

const MOCK_SUBMISSIONS = [
    { id: 1, student: "Jane Doe", program: "Frontend Architecture", module: "Component Library", status: "pending", date: "2 mins ago", link: "github.com/janedoe/components" },
    { id: 2, student: "Alex Chen", program: "Design Systems", module: "Token Architecture", status: "pending", date: "1 hr ago", link: "github.com/alex/tokens" },
];

export default function AdminPage() {
    const [submissions, setSubmissions] = useState(MOCK_SUBMISSIONS);

    const handleAction = (id: number, action: "approve" | "reject") => {
        console.log(`Submission ${id} marked as ${action}`);
        setSubmissions(submissions.filter(sub => sub.id !== id));
    };

    return (
        <div className="space-y-12">
            <section>
                <h1 className="text-3xl font-serif mb-8">Platform Overview</h1>

                <div className="grid md:grid-cols-3 gap-6 mb-12">
                    <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl">
                        <Users className="w-5 h-5 text-muted-foreground mb-4" />
                        <p className="text-3xl font-medium mb-1">1,248</p>
                        <p className="text-sm text-muted-foreground tracking-wide">Active Students</p>
                    </div>
                    <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl">
                        <FileCheck2 className="w-5 h-5 text-muted-foreground mb-4" />
                        <p className="text-3xl font-medium mb-1">{submissions.length}</p>
                        <p className="text-sm text-muted-foreground tracking-wide">Pending Reviews</p>
                    </div>
                    <div className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl">
                        <Award className="w-5 h-5 text-primary mb-4" />
                        <p className="text-3xl font-medium mb-1 drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">492</p>
                        <p className="text-sm text-muted-foreground tracking-wide">Certificates Minted</p>
                    </div>
                </div>
            </section>

            <section>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-serif">Task Submissions</h2>
                    <span className="text-sm text-muted-foreground">{submissions.length} pending actions</span>
                </div>

                <div className="space-y-4">
                    {submissions.length === 0 ? (
                        <div className="text-center py-12 border border-white/5 border-dashed rounded-2xl">
                            <p className="text-muted-foreground">Inbox zero. All tasks reviewed.</p>
                        </div>
                    ) : (
                        submissions.map((sub) => (
                            <div key={sub.id} className="bg-[#0a0a0a] border border-white/5 p-6 rounded-2xl flex flex-col lg:flex-row justify-between lg:items-center gap-6">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="font-medium text-lg">{sub.student}</h3>
                                        <span className="text-xs text-muted-foreground">{sub.date}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground mb-2">
                                        <span className="text-white">{sub.program}</span> — {sub.module}
                                    </p>
                                    <a href={`https://${sub.link}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm text-primary hover:underline">
                                        {sub.link} <ExternalLink className="w-3 h-3" />
                                    </a>
                                </div>

                                <div className="flex gap-3">
                                    <Button variant="outline" size="sm" onClick={() => handleAction(sub.id, "reject")} className="text-red-400 hover:text-red-300 hover:bg-red-400/10 border-red-400/20">
                                        <XCircle className="w-4 h-4 mr-2" /> Reject & Request Changes
                                    </Button>
                                    <Button size="sm" onClick={() => handleAction(sub.id, "approve")} className="bg-green-600 hover:bg-green-700 text-white">
                                        <CheckCircle2 className="w-4 h-4 mr-2" /> Approve & Mint Certificate
                                    </Button>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>
        </div>
    );
}
