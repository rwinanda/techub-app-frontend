"use client";

import ContentSection from "@/sections/ContentSection";
import NavbarSection from "@/sections/NavbarSection";



export default function LandingTemplate() {
    return (
        <div className="pt-20">
            <NavbarSection />
            <main>
                <ContentSection />
            </main>
        </div>
    )
}