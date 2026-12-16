
"use client";

import { useState, useActionState, useEffect, useRef } from "react";
import { redirect } from "next/navigation";
import {
    registerVolunteerAction,
    registerShelterAction,
} from "@/src/lib/auth/actions";

type RegisterType = "volunteer" | "shelter";

export default function RegisterPage() {
    const [registerType, setRegisterType] = useState<RegisterType>("volunteer");

    const [volunteerState, volunteerAction, volunteerPending] =
        useActionState(registerVolunteerAction, null);

    const [shelterState, shelterAction, shelterPending] =
        useActionState(registerShelterAction, null);

    const isShelter = registerType === "shelter";
    const state = isShelter ? shelterState : volunteerState;
    const pending = isShelter ? shelterPending : volunteerPending;
    const action = isShelter ? shelterAction : volunteerAction;

    const nameRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const cityRef = useRef<HTMLInputElement>(null);
    const addressRef = useRef<HTMLInputElement>(null);
    const phoneRef = useRef<HTMLInputElement>(null);

    const getError = (field: string) => state && !state.ok ? state.fieldErrors?.[field]?.[0] : undefined;

    const nameError = getError(isShelter ? "name" : "display_name");
    const emailError = getError("email");
    const passwordError = getError("password");
    const cityError = getError("city");
    const addressError = getError("address");
    const phoneError = getError("phone");

    useEffect(() => {
        if (nameError) {
            nameRef.current?.focus();
        } else if (emailError) {
            emailRef.current?.focus();
        } else if (passwordError) {
            passwordRef.current?.focus();
        } else if (cityError) {
            cityRef.current?.focus();
        } else if (addressError) {
            addressRef.current?.focus();
        } else if (phoneError) {
            phoneRef.current?.focus();
        }
    }, [ nameError, emailError, passwordError, cityError, addressError,phoneError, ]);

    if (volunteerState?.ok) {
        redirect(volunteerState.data.redirectTo);
    }

    if (shelterState?.ok) {
        redirect(shelterState.data.redirectTo);
    }

    return (
        <main className="mx-auto max-w-xl px-4 py-12">
            <section className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
                <h1 className="text-2xl font-bold text-[#200f09]">
                    Регистрация
                </h1>

                <p className="mt-2 text-sm text-gray-600">
                    Создайте аккаунт, чтобы пользоваться возможностями сайта.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl bg-gray-100 p-1">
                    <button type="button" onClick={() => setRegisterType("volunteer")} aria-pressed={!isShelter}
                        className={`rounded-lg px-3 py-3 text-sm font-medium transition ${ !isShelter ? "bg-[#200f09] text-white" : "text-gray-600 hover:bg-gray-200"}`}>
                        Волонтёр
                    </button>

                    <button type="button" onClick={() => setRegisterType("shelter")} aria-pressed={isShelter}
                        className={`rounded-lg px-3 py-3 text-sm font-medium transition ${ isShelter ? "bg-[#200f09] text-white": "text-gray-600 hover:bg-gray-200" }`}>
                        Приют
                    </button>
                </div>

                {isShelter && (
                    <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
                        <h2 className="font-semibold text-amber-900">
                            Важная информация о публикации
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-amber-900">
                            После регистрации ваш приют будет сохранён как
                            черновик. Вы сможете войти в личный кабинет и
                            редактировать его информацию.
                        </p>

                        <p className="mt-2 text-sm leading-6 text-amber-900">
                            Черновик не отображается на публичной витрине.
                            Приют появится на сайте только после проверки
                            и одобрения администратором.
                        </p>
                    </div>
                )}

                <form action={action} className="mt-6 space-y-4">
                    {/* Имя или название приюта */}
                    <div>
                        <label htmlFor="register-name"
                            className="mb-2 block text-sm font-medium text-gray-700">
                            {isShelter ? "Название приюта" : "Ваше имя"}
                        </label>

                        <input ref={nameRef} id="register-name" type="text" name={isShelter ? "name" : "display_name"} autoComplete="name" required minLength={2}
                            placeholder={isShelter ? "Название приюта" : "Введите ваше имя"}
                            aria-invalid={Boolean(nameError)}
                            aria-describedby={nameError ? "register-name-error" : undefined}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#200f09]"/>
                        {nameError && (<p id="register-name-error" className="mt-1 text-sm text-red-600">{nameError}</p>)}
                    </div>

                    <div>
                        <label htmlFor="register-email" className="mb-2 block text-sm font-medium text-gray-700">
                            Электронная почта
                        </label>

                        <input ref={emailRef} id="register-email" type="email" name="email" autoComplete="email" required placeholder="example@mail.com" aria-invalid={Boolean(emailError)}
                            aria-describedby={emailError ? "register-email-error" : undefined }
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#200f09]"/>
                        {emailError && (<p id="register-email-error" className="mt-1 text-sm text-red-600">{emailError}</p>)}
                    </div>

                    <div>
                        <label htmlFor="register-password" className="mb-2 block text-sm font-medium text-gray-700">
                            Пароль
                        </label>

                        <input ref={passwordRef} id="register-password" type="password" name="password" autoComplete="new-password" required minLength={8} maxLength={72}
                            placeholder="Не менее 8 символов" aria-invalid={Boolean(passwordError)}
                            aria-describedby={passwordError ? "register-password-error" : undefined}
                            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#200f09]"/>
                        {passwordError && (<p id="register-password-error" className="mt-1 text-sm text-red-600">{passwordError}</p>)}
                    </div>


                    {isShelter && (
                        <>
                            <div>
                                <label htmlFor="register-city" className="mb-2 block text-sm font-medium text-gray-700">
                                    Город
                                </label>

                                <input ref={cityRef} id="register-city" type="text" name="city" placeholder="Введите город" aria-invalid={Boolean(cityError)}
                                    aria-describedby={cityError ? "register-city-error" : undefined}
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#200f09]"/>

                                {cityError && (<p id="register-city-error" className="mt-1 text-sm text-red-600">{cityError}</p>)}
                            </div>

                            <div>
                                <label htmlFor="register-address" className="mb-2 block text-sm font-medium text-gray-700">
                                    Адрес
                                </label>

                                <input ref={addressRef} id="register-address" type="text" name="address" placeholder="Введите адрес приюта" aria-invalid={Boolean(addressError)}
                                    aria-describedby={ addressError ? "register-address-error" : undefined}
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#200f09]"/>

                                {addressError && (<p id="register-address-error" className="mt-1 text-sm text-red-600">{addressError}</p>)}
                            </div>

                            <div>
                                <label htmlFor="register-phone" className="mb-2 block text-sm font-medium text-gray-700">
                                    Телефон
                                </label>

                                <input ref={phoneRef} id="register-phone" type="tel" name="phone" placeholder="+7 900 000-00-00" aria-invalid={Boolean(phoneError)}
                                    aria-describedby={phoneError ? "register-phone-error" : undefined}
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#200f09]"/>

                                {phoneError && ( <p id="register-phone-error" className="mt-1 text-sm text-red-600">{phoneError}</p>)}
                            </div>
                        </>
                    )}

                    {state && !state.ok && state.message && (<p role="alert" className="text-sm text-red-600">{state.message}</p>)}

                    <button type="submit" disabled={pending}
                        className="inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-[#200f09] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#200f09]/85 disabled:cursor-not-allowed disabled:opacity-60">
                        {pending ? "Регистрация..." : "Зарегистрироваться"}
                    </button>
                </form>
            </section>
        </main>
    );
}
