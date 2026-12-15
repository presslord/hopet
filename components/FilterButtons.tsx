import Link from "next/link";

const categories = [
    { label: "Все", value: "all" },
    { label: "Кошки", value: "cat" },
    { label: "Собаки", value: "dog" },
]

export type Category = typeof categories[number]["value"];

interface FilterButtonsProps {
    activeCategory: Category;
    pathname: string;
}

export default function FilterButtons({
    activeCategory,
    pathname,
}: FilterButtonsProps) {
    return (
        <div className="flex flex-wrap items-center justify-center gap-2 py-2 sm:gap-3 sm:py-4 md:py-6">
            {categories.map((category) => {
                const params = new URLSearchParams();

                if (category.value !== "all") {
                    params.set("category", category.value);
                }

                const query = params.toString();
                const href = query
                    ? `${pathname}?${query}`
                    : pathname;

                return (
                    <Link
                        key={category.value}
                        href={href}
                        scroll={false}
                        className={`flex min-w-24 cursor-pointer items-center justify-center rounded-lg border px-4 py-2 text-sm font-medium shadow-lg transition-all duration-150 sm:px-5 sm:py-2.5 ${
                            activeCategory === category.value
                                ? "bg-[#d86542] text-white"
                                : "text-[#d86542] hover:border-[#d86542]/70 active:bg-[#d86542]"
                        }`}>
                        {category.label}
                    </Link>
                );
            })}
        </div>
    );
}
