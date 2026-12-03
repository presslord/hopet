
"use client";

import { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import FilterButtons, { Category } from "@/components/FilterButtons";
import PetGrid from "@/components/PetGrid";
import { pets } from "@/data/pets";

function PetFilterContent() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const category = searchParams.get("category") || "all";

    function filterPets(selectedCategory: Category) {
        const params = new URLSearchParams(searchParams.toString());

        if (selectedCategory === "Все") {
            params.delete("category");
        }

        if (selectedCategory === "Кошки") {
            params.set("category", "cat");
        }

        if (selectedCategory === "Собаки") {
            params.set("category", "dog");
        }

        let newUrl = pathname;

        if (params.toString()) {
            newUrl += "?" + params.toString();
        }

        router.replace(newUrl, { scroll: false });
    }

    const filteredPets = pets.filter((pet) => {
        return category === "all" ? true : pet.species === category;
    });

    return (
        <div>
            <FilterButtons onFilterChange={filterPets} />
            <PetGrid pets={filteredPets} />
        </div>
    );
}

export default function PetFilter() {
    return (
        <Suspense fallback={null}>
            <PetFilterContent />
        </Suspense>
    );
}
