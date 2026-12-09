import { notFound } from "next/navigation";

import PetDetails from "@/components/PetDetails";
import PetInfoBlock from "@/components/PetInfoBlock";

import { pets } from "@/data/pets";
import { shelters } from "@/data/shelters";

interface PetPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function PetPage({ params }: PetPageProps) {
    const { id } = await params;

    const petId = Number(id);

    if (!Number.isInteger(petId) || petId <= 0) {
        notFound();
    }

    const pet = pets.find((p) => p.id === petId);

    if (!pet) {
        notFound();
    }

    const shelter = shelters.find(
        (item) => item.id === pet.shelter_id
    );

    return (
        <div className="mx-auto max-w-360">
            <PetInfoBlock pet={pet} shelter={shelter} />
            <PetDetails pet={pet} />
        </div>
    );
}
