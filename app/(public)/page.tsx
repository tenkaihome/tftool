import { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Music, Heart, Sparkles, Zap, Facebook, ChevronRight } from "lucide-react";
import { DonateModal, DonateInlineCard } from "@/components/donate-modal";

export const metadata: Metadata = {
    title: "TFTool - The Ultimate Toolkit",
    description: "Your go-to collection of free media tools and a way to support the developer.",
};

export default function HomePage() {
    return (
        <div className="flex flex-col min-h-screen py-10 px-4 sm:px-8 container mx-auto">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Column - Hero */}
                <div className="lg:col-span-5 flex flex-col justify-center space-y-8 pt-8 lg:sticky lg:top-24">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 w-max shadow-sm shadow-primary/10">
                        <Sparkles className="h-4 w-4" />
                        <span className="text-sm font-medium">Free forever toolkit</span>
                    </div>

                    <h1 className="text-5xl sm:text-7xl font-black tracking-tight leading-[1.1]">
                        Streamline your <br className="hidden sm:block" />
                        <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary via-blue-500 to-indigo-600">
                            media tasks.
                        </span>
                    </h1>

                    <p className="text-xl text-muted-foreground leading-relaxed max-w-md">
                        A curated suite of modern, lightning-fast tools right in your browser. Totally free. Welcome to your new favorite platform.
                    </p>

                    <div className="flex flex-wrap items-center gap-4 pt-4">
                        <Button asChild size="lg" className="rounded-2xl h-14 px-8 shadow-xl shadow-primary/25 bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 border-0 transition-all hover:-translate-y-1">
                            <Link href="#tools">
                                <Zap className="mr-2 h-5 w-5 fill-white/20" />
                                Start Exploring
                            </Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="rounded-2xl h-14 px-8 bg-background/50 hover:bg-muted border-border/50 transition-all">
                            <Link href="#support">
                                Learn More
                            </Link>
                        </Button>
                    </div>

                    <div className="flex items-center gap-4 pt-8 text-sm text-muted-foreground font-medium border-t border-border/40 mt-12 w-full max-w-md">
                        <span>Trusted by thousands ✨</span>
                        <div className="h-1 w-1 rounded-full bg-border" />
                        <span>No hidden fees</span>
                    </div>
                </div>

                {/* Right Column - Bento Grid Tools & Support */}
                <div className="lg:col-span-7 flex flex-col gap-6" id="tools">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                        {/* TikTok Card */}
                        <div className="group relative overflow-hidden rounded-3xl border border-border/40 bg-gradient-to-b from-background/80 to-muted/20 backdrop-blur-xl hover:border-primary/40 transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="p-8 flex flex-col h-full relative z-10">
                                <div className="p-4 rounded-2xl bg-black dark:bg-white text-white dark:text-black w-max shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <Music className="h-8 w-8" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">TikTok Tools</h3>
                                <p className="text-muted-foreground mb-8 flex-1">
                                    Download high-quality TikTok videos without watermarks. Monitor trending sounds and products in real-time.
                                </p>
                                <Button asChild variant="ghost" className="w-full justify-between mt-auto group/btn hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors rounded-xl h-12">
                                    <Link href="/tiktok">
                                        Launch Tool
                                        <ChevronRight className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        {/* Facebook Card */}
                        <div className="group relative overflow-hidden rounded-3xl border border-border/40 bg-gradient-to-b from-background/80 to-muted/20 backdrop-blur-xl hover:border-[#1877F2]/40 transition-all duration-500">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#1877F2]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="p-8 flex flex-col h-full relative z-10">
                                <div className="p-4 rounded-2xl bg-[#1877F2] text-white w-max shadow-lg shadow-[#1877F2]/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                                    <Facebook className="h-8 w-8" />
                                </div>
                                <h3 className="text-2xl font-bold mb-3">Facebook Tools</h3>
                                <p className="text-muted-foreground mb-8 flex-1">
                                    Grab your favorite Facebook videos, Reels, and Watch content in stunning HD. Fast and secure.
                                </p>
                                <Button asChild variant="ghost" className="w-full justify-between mt-auto group/btn hover:bg-[#1877F2] hover:text-white transition-colors rounded-xl h-12">
                                    <Link href="/facebook">
                                        Launch Tool
                                        <ChevronRight className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                            </div>
                        </div>

                        {/* Full Width Info Card */}
                        <div className="sm:col-span-2 relative overflow-hidden rounded-3xl border border-border/40 bg-card backdrop-blur-xl">
                            <div className="absolute right-0 top-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            <div className="p-8 md:p-10 relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                                <div className="space-y-4 max-w-lg">
                                    <h3 className="text-2xl font-bold flex items-center gap-2">
                                        Why use our tools?
                                    </h3>
                                    <ul className="space-y-3 text-muted-foreground">
                                        <li className="flex items-center gap-3">
                                            <div className="h-2 w-2 rounded-full bg-primary" />
                                            <span>No account required. Instant access.</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <div className="h-2 w-2 rounded-full bg-primary" />
                                            <span>Privacy focused processing.</span>
                                        </li>
                                        <li className="flex items-center gap-3">
                                            <div className="h-2 w-2 rounded-full bg-primary" />
                                            <span>Optimized for fast download speeds.</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="hidden md:flex h-32 w-32 rounded-full border-8 border-background bg-gradient-to-br from-primary/20 to-blue-500/20 items-center justify-center">
                                    <Sparkles className="h-10 w-10 text-primary" />
                                </div>
                            </div>
                        </div>

                        {/* Donate Card */}
                        <div id="support" className="sm:col-span-2 relative overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/5 via-background to-blue-600/5 backdrop-blur-xl">
                            <div className="p-8 md:p-12 relative z-10">
                                <div className="text-center max-w-2xl mx-auto space-y-6">
                                    <div className="inline-flex items-center justify-center p-3 rounded-full bg-blue-500/10 mb-2">
                                        <Heart className="h-8 w-8 text-blue-500 fill-blue-500/50" />
                                    </div>
                                    <h2 className="text-3xl font-bold">Keep the servers running</h2>
                                    <p className="text-muted-foreground text-lg">
                                        This project is maintained mostly out of passion. If it saved you some time, consider chipping in to help cover the server costs!
                                    </p>

                                    <div className="pt-8">
                                        <DonateInlineCard />
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}
