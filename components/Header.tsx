import Link from "next/link";
import Image from "next/image";
import { getCurrentUser } from "@/src/lib/auth/session";
import { logoutAction } from "@/src/lib/auth/actions";

type HeaderProps = {
    user: Awaited<ReturnType<typeof getCurrentUser>>;
};

export default function Header({ user }: HeaderProps) {
    const cabinetHref = user
        ? user.role === "admin"
            ? "/admin"
            : user.role === "volunteer"
                ? "/volunteer"
                : "/shelter"
        : "/profile";

    return (
        <header className="sticky top-0 z-50 mx-auto mt-3 hidden w-full max-w-7xl px-3 p-6 sm:block sm:px-6 lg:px-8">
            <div className="flex items-center justify-between rounded-xl bg-white/85 p-4 text-black shadow-lg backdrop-blur-xs sm:p-6">
                <Image className="absolute ms-[-30]" src="/logo.svg" width={80} height={20} alt="Логотип"/>
                <Link href="/" className="ms-12 text-xl font-bold">
                    Приючу!
                </Link>

                <nav>
                    <ul className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-sm sm:text-base">
                        <li><Link href="/">Главная</Link></li>
                        <li><Link href="/pets">Животные</Link></li>
                        <li><Link href="/shelters">Приюты</Link></li>
                        <li><Link href="/about">О нас</Link></li>

                        {user ? (
                            <>
                                <li>
                                    <span>{user.displayName}</span>
                                </li>
                                <li>
                                    <Link href={cabinetHref}>Кабинет</Link>
                                </li>
                                <li>
                                    <form action={logoutAction}>
                                        <button type="submit" className="transition hover:text-[#d86542]">
                                            Выйти
                                        </button>
                                    </form>
                                </li>
                            </>
                        ) : (
                            <>
                                <li><Link href="/login">Войти</Link></li>
                                <li><Link href="/register">Регистрация</Link></li>
                            </>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
}
