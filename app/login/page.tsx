"use client"
import {use,useActionState,useState} from "react";
import {redirect} from "next/navigation";
import { loginAction } from "@/src/lib/auth/actions";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage({searchParams}: {searchParams: Promise<{next?: string | string[] }>;}){
    const {next} = use(searchParams);
    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [state, action, pending] = useActionState(loginAction, null);
    if(state?.ok){
        redirect(state.data.redirectTo);
    }
    const nextPath = typeof next === "string" && !/[\s\\]/.test(next) ? next : "";
    const error = state?.fieldErrors?.email?.[0] ?? state?.fieldErrors?.password?.[0] ?? state?.message;
    return(
        <form action={action} className="mx-auto max-w-md space-y-5 rounded-2xl bg-white p-6 shadow-lg">
            <h1 className="text-2xl font-bold">Вход в аккаунт</h1>
            <input type="hidden" name="next" value={nextPath}/>
            <label className="flex flex-col gap-3 rounded-2xl p-1 text-sm text-gray-700">
                <span>Электронная почта</span>
                <input type="email" name="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border p-3"/>
            </label>
            <label htmlFor="password">Пароль</label>
            <div className="relative">
                <input id="password" type={showPassword ? "text" : "password"} name="password" autoComplete="current-password" required className="w-full rounded-xl border p-3 pr-12"/>
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500">{showPassword ? <EyeOff size={20} /> : <Eye size={20} />}</button>
            </div>
            {error && <p className="text-red-700">{error}</p>}
            <button type="submit" disabled={pending} className="cursor-pointer inline-flex items-center justify-center rounded-full border border-[#200f09] bg-[#200f09] text-white px-5 py-3 text-sm font-medium transition">Войти</button>
        </form>
    )
}