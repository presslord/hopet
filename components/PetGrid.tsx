import PetCard from "./PetCard";
import type { getPets } from "@/src/lib/db/pets";

type PetGridItem = ReturnType<typeof getPets>["data"][number];

interface PetGridProps {
    pets: PetGridItem[];
}

export default function PetGrid({ pets }: PetGridProps) {
    return (
        <div className="mx-auto w-full">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 xl:gap-8">
                {pets.map((item) => (
                    <PetCard key={item.pet.id} item={item} />
                ))}
            </div>
        </div>
    );
}