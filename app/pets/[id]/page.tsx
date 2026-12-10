<<<<<<< HEAD
import { use } from "react";
import PetDetails from "@/components/PetDetails";
import { getPetById } from "@/src/lib/db/pets";
import { Pet } from "@/data/pets";
import PetInfoBlock from "@/components/PetInfoBlock";
import { Shelter } from "@/data/shelters";
import { notFound } from "next/navigation";

export default function PetPage( {params} : {params:Promise<{id: string}>}) {
    const {id} = use(params);
    const pet = getPetById(Number(id));


    if (!pet) {
        notFound();
    }
    const shelter = pet.shelter ? (pet.shelter as Shelter) : undefined;
    return (
        <div className="max-w-360 mx-auto">
            <PetInfoBlock pet={pet as Pet} shelter={shelter} />
            <PetDetails pet={pet as Pet} />
=======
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
>>>>>>> origin/frontend-dev
        </div>
    );
}
