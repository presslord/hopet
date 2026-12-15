
import FilterButtons from "@/components/FilterButtons";
import PetGrid from "@/components/PetGrid";
import Pagination from "@/components/Pagination";
import { getPets } from "@/src/lib/db/pets";

interface PetFilterProps {
    category: "all" | "cat" | "dog";
    page: number;
    pathname: string;
}

export default function PetFilter({
    category,
    page,
    pathname,
}: PetFilterProps) {
    const { data, meta } = getPets({
        species: category === "all" ? undefined : category,
        page,
        limit: 8,
    });

    return (
        <div>
           <FilterButtons
                activeCategory={category}
                pathname={pathname}
            />

            <PetGrid pets={data} />

            <Pagination
                category={category}
                pathname={pathname}
                currentPage={meta.page}
                totalPages={meta.totalPages}
            />
        </div>
    );
}
