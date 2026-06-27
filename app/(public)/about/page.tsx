import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About | Sri Kamakoti Triveni Sangeetha Patasala",
};

export default function AboutPage() {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center section-spacing mt-16 md:mt-24 px-4 bg-background overflow-hidden relative">
            <div className="section-watermark scale-[1.5] md:scale-110 opacity-10"></div>
            <div className="relative z-10 text-center max-w-2xl mx-auto p-8 md:p-12 border border-primary/20 bg-card/80 backdrop-blur-sm rounded-2xl shadow-soft">

                <h1 className="heading-primary text-primary mb-4">About Us</h1>
                <div className="divider-gold" />
                <p className="body-text text-lg mb-8 text-foreground/80 leading-relaxed md:px-6">
                    Under the divine guidance of Kanchi Kamakoti Peetathipathi Jagadguru Sri Shankara Vijayendra Saraswathi Swamigal, Sri Kamakoti Triveni Sangeetha Patashala has been established exclusively for Brahmin boys with the noble aim of preserving and nurturing the rich traditions of Shastriya Sangeetham and Vedic education for future generations.
This sacred initiative serves as a boon to the community, offering children the rare opportunity to receive the best of modern schooling alongside traditional learning, thereby ensuring that the eternal values of Sanatana Dharma remain vibrant and enriched for years to come.
                </p>
                <Link href="/" className="btn-secondary">
                    Return to Home
                </Link>
            </div>
        </div>
    );
}
