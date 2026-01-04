"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LoginDialog } from "@/components/auth/LoginDialog";
import { Heart } from "lucide-react";

export function Header() {
    const [isLoginOpen, setIsLoginOpen] = useState(false);

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-transparent bg-background/80 backdrop-blur-md transition-all">
                <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                            <Heart className="fill-red-500 stroke-red-500 h-6 w-6" />
                            NextTemplateTodoReplace
                        </Link>
                    </div>

                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link href="#" className="hover:text-primary/80 transition-colors">
                            Solutions
                        </Link>
                        <Link href="#" className="hover:text-primary/80 transition-colors">
                            Enterprise
                        </Link>
                        <Link href="#" className="hover:text-primary/80 transition-colors">
                            Pricing
                        </Link>
                        <Link href="#" className="hover:text-primary/80 transition-colors">
                            Community
                        </Link>
                        <Link href="#" className="hover:text-primary/80 transition-colors">
                            Discover
                        </Link>

                    </nav>

                    <div className="flex items-center gap-4">
                        <Button
                            variant="outline"
                            onClick={() => setIsLoginOpen(true)}
                            className="hidden md:inline-flex bg-muted/50 border-input hover:bg-muted"
                        >
                            Log in
                        </Button>
                        <Button className="bg-black text-white hover:bg-black/90">Get started</Button>
                    </div>
                </div>
            </header>

            <LoginDialog open={isLoginOpen} onOpenChange={setIsLoginOpen} />
        </>
    );
}
