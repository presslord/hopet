
import HeroSection from "@/components/HeroSection";
import PetFilter from "@/components/PetFilter";

export default function Page() {
    return (
        <div className="space-y-6 sm:space-y-8">
            <HeroSection />
            <PetFilter />
        </div>
    );
}
