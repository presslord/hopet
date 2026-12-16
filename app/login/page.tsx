"use client"

import { use, useActionState, useEffect, useRef, useState } from "react";
import { redirect } from "next/navigation";
import { loginAction } from "@/src/lib/auth/actions";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage({
    searchParams
}: {
    searchParams: Promise<{ next?: string | string[] }>;
}) {
    const { next } = use(searchParams);

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [state, action, pending] = useActionState(loginAction, null);

    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    const emailError = state && !state.ok ? state.fieldErrors?.email?.[0] : undefined;
    const passwordError = state && !state.ok ? state.fieldErrors?.password?.[0] : undefined;

    useEffect(() => {
        if (emailError) {
            emailRef.current?.focus();
        } else if (passwordError) {
            passwordRef.current?.focus();
        }
    }, [emailError, passwordError]);

    if (state?.ok) {
        redirect(state.data.redirectTo);
    }

    const nextPath =
        typeof next === "string" && !/[\\]/.test(next) ? next : "";

    return (
        <form
            action={action}
            className="mx-auto max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-lg"
        >
            <h1 className="text-2xl font-bold">Вход в аккаунт</h1>

            <input type="hidden" name="next" value={nextPath} />

            {/* Электронная почта */}
            <div>
                <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-700"
                >
                    Электронная почта
                </label>

                <input
                    ref={emailRef}
                    id="email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={emailError ? "email-error" : undefined}
                    className="mt-2 w-full rounded-xl border p-3"
                />

                {emailError && (
                    <p
                        id="email-error"
                        className="mt-1 text-sm text-red-700"
                    >
                        {emailError}
                    </p>
                )}
            </div>

            {/* Пароль */}
            <div>
                <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-medium text-gray-700"
                >
                    Пароль
                </label>

                <div className="relative">
                    <input
                        ref={passwordRef}
                        id="password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        autoComplete="current-password"
                        required
                        aria-invalid={Boolean(passwordError)}
                        aria-describedby={
                            passwordError ? "password-error" : undefined
                        }
                        className="w-full rounded-xl border p-3 pr-12"
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                            showPassword ? "Скрыть пароль" : "Показать пароль"
                        }
                        aria-pressed={showPassword}
                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
                    >
                        {showPassword ? (
                            <EyeOff size={20} />
                        ) : (
                            <Eye size={20} />
                        )}
                    </button>
                </div>

                {passwordError && (
                    <p
                        id="password-error"
                        className="mt-1 text-sm text-red-700"
                    >
                        {passwordError}
                    </p>
                )}
            </div>

            {/* Общая ошибка авторизации */}
            {state && !state.ok && state.message && (
                <p role="alert" className="text-sm text-red-700">
                    {state.message}
                </p>
            )}

            <button
                type="submit"
                disabled={pending}
                className="cursor-pointer inline-flex items-center justify-center rounded-full border border-[#200f09] bg-[#200f09] text-white px-5 py-3 text-sm font-medium transition"
            >
                {pending ? "Вход..." : "Войти"}
            </button>
        </form>
    );
}
