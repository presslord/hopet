import Link from "next/link";

interface PaginationProps {
    category: "all" | "cat" | "dog";
    pathname: string;
    currentPage: number;
    totalPages: number;
}

export default function Pagination({
    category,
    pathname,
    currentPage,
    totalPages,
}: PaginationProps) {
    if (totalPages <= 1) {
        return null;
    }

    function getPageUrl(page: number) {
        const params = new URLSearchParams();

        if (category !== "all") {
            params.set("category", category);
        }

        if (page > 1) {
            params.set("page", String(page));
        }

        const query = params.toString();

        return query ? `${pathname}?${query}` : pathname;
    }

    return (
        <div className="flex items-center justify-center gap-2 py-8">
            {currentPage > 1 && (
                <Link
                    href={getPageUrl(currentPage - 1)}
                    className="rounded-lg border px-4 py-2 text-[#d86542] hover:bg-[#d86542] hover:text-white"
                >
                    Назад
                </Link>
            )}

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                    <Link
                        key={page}
                        href={getPageUrl(page)}
                        aria-current={page === currentPage ? "page" : undefined}
                        className={`rounded-lg border px-4 py-2 ${
                            page === currentPage
                                ? "bg-[#d86542] text-white"
                                : "text-[#d86542] hover:bg-[#d86542] hover:text-white"
                        }`}
                    >
                        {page}
                    </Link>
                )
            )}

            {currentPage < totalPages && (
                <Link
                    href={getPageUrl(currentPage + 1)}
                    className="rounded-lg border px-4 py-2 text-[#d86542] hover:bg-[#d86542] hover:text-white"
                >
                    Вперёд
                </Link>
            )}
        </div>
    );
}
