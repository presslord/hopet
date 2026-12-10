"use client";

import Link from "next/link";

interface ErrorComponentProps {
    reset: () => void;
}

export default function ErrorComponent({ reset }: ErrorComponentProps) {
    return (
        <div className="flex min-h-[50vh] items-center justify-center px-4">
            <div className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-lg">
                <h1 className="mb-4 text-2xl font-bold text-gray-900">Что-то пошло не так</h1>
                <p className="mb-6 text-gray-600">Попробуйте ещё раз</p>
                <div className="flex flex-col justify-center gap-3 sm:flex-row">
                    <button onClick={() => reset()} className="rounded-lg bg-[#200f09] px-6 py-3 text-white transition hover:bg-[#4f2c1a]">
                        Повторить попытку
                    </button>
                    <Link href="/" className="rounded-lg border border-gray-300 px-6 py-3 text-gray-800 transition hover:bg-gray-100">
                        На главную
                    </Link>
                </div>
            </div>
        </div>
    );
}
