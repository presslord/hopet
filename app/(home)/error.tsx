"use client";

import ErrorComponent from "@/components/Error";

export default function Error({
    reset,
}: {
    error: Error;
    reset: () => void;
}) {
    return <ErrorComponent reset={reset} />;
}