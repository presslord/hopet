
import type { Metadata } from "next";
import PetFilter from "@/components/PetFilter";

interface PetsPageProps {
    searchParams: Promise<{
        category?: string | string[];
        page?: string | string[];
    }>;
}

function getCategory(value?: string | string[]) {
    const category = Array.isArray(value) ? value[0] : value;

    if (category === "cat" || category === "dog") {
        return category;
    }

    return "all";
}

function getPage(value?: string | string[]) {
    const page = Array.isArray(value) ? value[0] : value;
    const parsedPage = Number(page);

    return Number.isInteger(parsedPage) && parsedPage > 0
        ? parsedPage
        : 1;
}

export async function generateMetadata({
    searchParams,
}: PetsPageProps): Promise<Metadata> {
    const params = await searchParams;
    const category = getCategory(params.category);

    const categoryName =
        category === "cat" ? "Кошки" :
        category === "dog" ? "Собаки" :
        "Питомцы";

    return {
        title: `${categoryName} ищут дом | Приючу!`,
        description: `Найдите ${categoryName.toLowerCase()}, которые ищут любящий дом.`,
    };
}

export default async function PetsPage({
    searchParams,
}: PetsPageProps) {
    const params = await searchParams;

    const category = getCategory(params.category);
    const page = getPage(params.page);

    return (
        <div>
            <PetFilter
                category={category}
                page={page}
                pathname="/pets"
            />
        </div>
    );
}
