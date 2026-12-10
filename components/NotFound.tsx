import Link from "next/link";

interface NotFoundProps {
    title?: string;
    description?: string;
}

export default function NotFound({
    title = "Страница не найдена"
}: NotFoundProps) {
    return (
        <div className="mx-auto flex min-h-[50vh] max-w-7xl items-center justify-center px-4">
                <h1 className="mb-4 text-2xl font-bold text-gray-900 sm:text-3xl">
                    {title}
                </h1>
        </div>
    );
}