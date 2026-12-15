"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
    submitAdoptionApplication,
    type AdoptionFormState,
} from "@/src/actions/adoption";

interface ApplicationModalProps {
    isOpen: boolean;
    petId: number;
    shelterId: number;
    petName: string;
    shelterName?: string;
    onClose: () => void;
}

const initialState: AdoptionFormState = {
    success: false,
    message: "",
    errors: {},
    values: {
        petId: "",
        shelterId: "",
        name: "",
        email: "",
        phone: "",
        home_type: "apartment",
        have_children: "",
        age: [],
        have_pets: "",
        policy: false,
    },
};

export default function ApplicationModal({
    isOpen,
    petId,
    shelterId,
    petName,
    shelterName,
    onClose,
}: ApplicationModalProps) {
    const [state, formAction, isPending] = useActionState(
        submitAdoptionApplication,
        initialState
    );

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm">
            <div
                className="absolute inset-0"
                onClick={onClose}
                aria-hidden="true"
            />

            <section className="max-h-150 overflow-scroll no-scrollbar relative z-10 w-full max-w-lg rounded-2xl bg-white pr-2 pl-2 pb-6 pt-6 shadow-2xl sm:p-7">
                <div className="flex items-start justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium text-gray-500">Заявка</p>
                        <h2 className="mt-1 text-2xl font-bold text-gray-900">
                            Забрать {petName} домой
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-gray-600">
                            Заполните заявку, и приют {shelterName} с Вами свяжется
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="cursor-pointer inline-flex h-10 w-10 px-5 items-center justify-center rounded-[50%] bg-[#d86542]/10 text-[#d86542] hover:bg-[#d86542]/20 text-xl leading-none transition"
                    >
                        &times;
                    </button>
                </div>

                {state.success ? (
                    <div className="mt-6 rounded-2xl bg-green-50 p-5 text-green-800">
                        <h3 className="text-lg font-semibold">
                            Заявка отправлена!
                        </h3>
                        <p className="mt-2 text-sm">{state.message}</p>
                        <button
                            type="button"
                            onClick={onClose}
                            className="mt-4 rounded-full bg-[#200f09] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#200f09]/85"
                        >
                            Закрыть
                        </button>
                    </div>
                ) : (
                    <form action={formAction} className="mt-6 space-y-4">
                        <input type="hidden" name="petId" value={petId} />
                        <input type="hidden" name="shelterId" value={shelterId} />

                        <div>
                            <label htmlFor="application-name" className="mb-2 block text-sm font-medium text-gray-700">
                                Ваше имя
                            </label>
                            <input
                                type="text"
                                name="name"
                                id="application-name"
                                defaultValue={state.values.name}
                                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-900"
                                placeholder="Введите имя"
                            />
                            {state.errors.name && (
                                <p className="mt-1 text-sm text-red-600">{state.errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="application-email" className="mb-2 block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                id="application-email"
                                defaultValue={state.values.email}
                                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-900"
                                placeholder="example@mail.com"
                            />
                            {state.errors.email && (
                                <p className="mt-1 text-sm text-red-600">{state.errors.email}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="application-phone" className="mb-2 block text-sm font-medium text-gray-700">
                                Телефон
                            </label>
                            <input
                                type="tel"
                                name="phone"
                                id="application-phone"
                                defaultValue={state.values.phone}
                                className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-900"
                                placeholder="+7 900 000-00-00"
                            />
                            {state.errors.phone && (
                                <p className="mt-1 text-sm text-red-600">{state.errors.phone}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="application-home-type" className="mb-2 block text-sm font-medium text-gray-700">
                                Тип жилья для содержания животного
                            </label>
                            <select
                                name="home_type"
                                id="application-home-type"
                                defaultValue={state.values.home_type}
                                className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-900"
                            >
                                <option value="apartment">Квартира</option>
                                <option value="house">Частный дом</option>
                            </select>
                            {state.errors.home_type && (
                                <p className="mt-1 text-sm text-red-600">{state.errors.home_type}</p>
                            )}
                        </div>

                        <div>
                            <fieldset className="rounded-2xl border border-gray-200 p-4">
                                <legend className="px-1 text-sm font-medium text-gray-700">
                                    Есть ли у вас дети?
                                </legend>
                                <div className="mt-3 flex flex-col gap-3 text-sm text-gray-700">
                                    <label className="flex items-center gap-3">
                                        <input
                                            type="radio"
                                            name="have_children"
                                            value="yes"
                                            defaultChecked={state.values.have_children === "yes"}
                                            className="h-4 w-4"
                                        />
                                        <span>Да</span>
                                    </label>
                                    <label className="flex items-center gap-3">
                                        <input
                                            type="radio"
                                            name="have_children"
                                            value="no"
                                            defaultChecked={state.values.have_children === "no"}
                                            className="h-4 w-4"
                                        />
                                        <span>Нет</span>
                                    </label>
                                </div>
                            </fieldset>
                            {state.errors.have_children && (
                                <p className="mt-1 text-sm text-red-600">{state.errors.have_children}</p>
                            )}
                        </div>

                        <div>
                            <fieldset className="rounded-2xl border border-gray-200 p-4">
                                <legend className="px-1 text-sm font-medium text-gray-700">
                                    Какого они возраста?
                                </legend>
                                <div className="flex flex-row flex-wrap gap-4">
                                    {["0-5", "5-10", "10-15", "15-18"].map((age) => (
                                        <label key={age} className="flex items-start gap-3 rounded-2xl p-1 text-sm text-gray-700">
                                            <input
                                                type="checkbox"
                                                name="age"
                                                value={age}
                                                defaultChecked={state.values.age.includes(age)}
                                                className="mt-1 h-4 min-w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-700"
                                            />
                                            <span>{age}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>
                            {state.errors.age && (
                                <p className="mt-1 text-sm text-red-600">{state.errors.age}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="application-have-pets" className="mb-2 block text-sm font-medium text-gray-700">
                                Есть ли у Вас другие животные? Перечислите их.
                            </label>
                            <textarea
                                name="have_pets"
                                id="application-have-pets"
                                rows={4}
                                defaultValue={state.values.have_pets}
                                placeholder="Напишите, какие именно животные у вас есть"
                                className="w-full resize-none rounded-2xl border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-gray-900"
                            />
                            {state.errors.have_pets && (
                                <p className="mt-1 text-sm text-red-600">{state.errors.have_pets}</p>
                            )}
                        </div>

                        <div>
                            <label className="flex items-start gap-3 rounded-2xl border border-gray-200 p-4 text-sm text-gray-700">
                                <input
                                    type="checkbox"
                                    name="policy"
                                    defaultChecked={state.values.policy}
                                    className="mt-1 h-4 min-w-4 rounded border-gray-300 text-gray-900 focus:ring-gray-700"
                                />
                                <span>
                                    Согласие на обработку{" "}
                                    <Link href="/personalData" className="text-blue-600 hover:text-blue-400 hover:underline">
                                        персональных данных
                                    </Link>
                                </span>
                            </label>
                            {state.errors.policy && (
                                <p className="mt-1 text-sm text-red-600">{state.errors.policy}</p>
                            )}
                        </div>

                        {state.message && !state.success && (
                            <p className="text-sm text-red-600">{state.message}</p>
                        )}

                        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                            <button
                                type="submit"
                                disabled={isPending}
                                className="cursor-pointer inline-flex items-center justify-center rounded-full border border-[#200f09] bg-[#200f09] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#200f09]/85 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {isPending ? "Отправка..." : "Отправить"}
                            </button>

                            <button
                                type="button"
                                onClick={onClose}
                                className="cursor-pointer inline-flex items-center justify-center rounded-full border border-[#d86542]/20 bg-[#d86542]/10 px-5 py-2.5 text-sm font-medium text-[#d86542] hover:bg-[#d86542] hover:text-white"
                            >
                                Отмена
                            </button>
                        </div>
                    </form>
                )}
            </section>
        </div>
    );
}
