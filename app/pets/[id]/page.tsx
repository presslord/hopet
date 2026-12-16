
import { use } from "react";
import PetDetails from "@/components/PetDetails";
import { getPetById } from "@/src/lib/db/pets";
import { Pet } from "@/data/pets";
import PetInfoBlock from "@/components/PetInfoBlock";
import { Shelter } from "@/data/shelters";
import { notFound } from "next/navigation";

export default function PetPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const pet = getPetById(Number(id));

    if (!pet) {
        notFound();
    }

    const shelter = pet.shelter ? (pet.shelter as Shelter) : undefined;

    return (
        <div className="max-w-360 mx-auto">
            <PetInfoBlock pet={pet as Pet} shelter={shelter} />
            <PetDetails pet={pet as Pet} />
        </div>
    );
}
