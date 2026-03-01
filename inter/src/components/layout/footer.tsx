import Link from "next/link";

export function Footer() {
    return (
        <footer className="border-t border-white/5 py-12 px-6 md:px-12 mt-24">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
                <div className="max-w-xs">
                    <h3 className="text-2xl font-serif font-medium mb-4">KurusaIntern.</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                        Elevating the educational internship experience through modern design and cinematic storytelling.
                    </p>
                </div>

                <div className="flex gap-16">
                    <div>
                        <h4 className="font-medium mb-4">Platform</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/programs" className="hover:text-primary transition-colors">Programs</Link></li>
                            <li><Link href="/students" className="hover:text-primary transition-colors">Students</Link></li>
                            <li><Link href="/certificate" className="hover:text-primary transition-colors">Verify Certificate</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-medium mb-4">Company</h4>
                        <ul className="space-y-3 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                            <li><Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
                <p>© {new Date().getFullYear()} KurusaIntern. All rights reserved.</p>
                <div className="flex gap-4">
                    <Link href="#" className="hover:text-primary transition-colors">Twitter</Link>
                    <Link href="#" className="hover:text-primary transition-colors">LinkedIn</Link>
                    <Link href="#" className="hover:text-primary transition-colors">Instagram</Link>
                </div>
            </div>
        </footer>
    );
}
