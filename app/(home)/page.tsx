
import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import PetFilter from "@/components/PetFilter";

interface PageProps {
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
}: PageProps): Promise<Metadata> {
    const params = await searchParams;
    const category = getCategory(params.category);

    const categoryName =
        category === "cat" ? "кошек" :
        category === "dog" ? "собак" :
        "питомцев";

    return {
        title: "Приючу! — Помощь приютам и поиск дома для животных",
        description: `Найдите ${categoryName}, которые ищут любящий дом. Помогите животным обрести семью вместе с «Приючу!».`,
    };
}

export default async function Page({ searchParams }: PageProps) {
    const params = await searchParams;

    const category = getCategory(params.category);
    const page = getPage(params.page);

    return (
        <div className="space-y-6 sm:space-y-8">
            <HeroSection />

            <PetFilter
                category={category}
                page={page}
                pathname="/"
            />
        </div>
    );
}
