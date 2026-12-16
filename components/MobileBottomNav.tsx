"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { House, PawPrint, Building2, User } from "lucide-react";
import { logoutAction } from "@/src/lib/auth/actions";
import { getCurrentUser } from "@/src/lib/auth/session";

type MobileBottomNavProps = {
    user: Awaited<ReturnType<typeof getCurrentUser>>;
};

const items = [
    { href: "/", label: "Главная", icon: House },
    { href: "/pets", label: "Животные", icon: PawPrint },
    { href: "/shelters", label: "Приюты", icon: Building2 },
    { href: "/profile", label: "Профиль", icon: User }
];

export default function MobileBottomNav({ user }: MobileBottomNavProps) {
    const pathname = usePathname();

    const cabinetHref = user
        ? user.role === "admin"
            ? "/admin"
            : user.role === "volunteer"
                ? "/volunteer"
                : "/shelter"
        : "/profile";

    const isActive = (href: string) => {
        if (href === "/") return pathname === "/";
        return pathname.startsWith(href);
    };

    return (
        <nav className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 pt-2 sm:hidden">
            <div className="mx-auto max-w-md">

                {user && (
                    <div className="mb-2 flex items-center justify-between gap-3 rounded-xl border border-white/60 bg-white/90 px-4 py-3 text-sm text-neutral-900 shadow-[0_8px_24px_rgba(15,23,42,0.12)] backdrop-blur-2xl">
                        <span className="min-w-0 truncate font-medium">
                            {user.displayName}
                        </span>

                        <div className="flex shrink-0 items-center gap-3">
                            <Link href={cabinetHref} className="transition hover:text-[#d86542]">
                                Кабинет
                            </Link>

                            <form action={logoutAction}>
                                <button type="submit" className="transition hover:text-[#d86542]">
                                    Выйти
                                </button>
                            </form>
                        </div>
                    </div>
                )}

                <div className="flex items-center justify-between rounded-2xl border border-white/60 bg-white/80 px-2 py-2 shadow-[0_12px_40px_rgba(15,23,42,0.16)] backdrop-blur-2xl">
                    {items.map(({ href, label, icon: Icon }) => {
                        const active = isActive(href);

                        return (
                            <Link key={href} href={href}
                                className={`flex min-w-[72px] flex-1 flex-col items-center justify-center rounded-lg px-3 py-2 text-[11px] font-medium transition ${
                                    active
                                        ? "bg-[#d86542] text-white/90 shadow-[0_8px_24px_rgba(0,0,0,0.18)]"
                                        : "text-neutral-900"}`}>
                                <Icon className={`mb-1 h-5 w-5 ${ active ? "scale-100" : "scale-95"}`}/>
                                <span>{label}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
    );
}
