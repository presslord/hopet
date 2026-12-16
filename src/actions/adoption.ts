"use server";

import { adoptionApplicationSchema } from "@/src/lib/validations/adoption";

export interface AdoptionFormState {
    success: boolean;
    message: string;
    errors: Partial<Record<
        "petId" | "shelterId" | "name" | "email" | "phone" |
        "home_type" | "have_children" | "age" | "have_pets" | "policy",
        string
    >>;
    values: {
        petId: string;
        shelterId: string;
        name: string;
        email: string;
        phone: string;
        home_type: string;
        have_children: string;
        age: string[];
        have_pets: string;
        policy: boolean;
    };
}

export async function submitAdoptionApplication(
    prevState: AdoptionFormState,
    formData: FormData
): Promise<AdoptionFormState> {

    const values = {
        petId: String(formData.get("petId") || ""),
        shelterId: String(formData.get("shelterId") || ""),
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        phone: String(formData.get("phone") || ""),
        home_type: String(formData.get("home_type") || ""),
        have_children: String(formData.get("have_children") || ""),
        age: formData.getAll("age").map(String),
        have_pets: String(formData.get("have_pets") || ""),
        policy: formData.get("policy") === "on"
    };

    const result = adoptionApplicationSchema.safeParse(values);

    if (!result.success) {
        const errors: AdoptionFormState["errors"] = {};

        result.error.issues.forEach((issue) => {
            const field = issue.path[0] as keyof typeof errors;

            if (!errors[field]) {
                errors[field] = issue.message;
            }
        });

        return {
            success: false,
            message: "Проверьте правильность заполнения формы.",
            errors,
            values
        };
    }

    return {
        success: true,
        message: "Заявка успешно отправлена! Приют свяжется с вами.",
        errors: {},
        values
    };
}
