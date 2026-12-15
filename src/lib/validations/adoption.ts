
import { z } from "zod";

export const adoptionApplicationSchema = z.object({
    petId: z.coerce.number().int().positive("Некорректный питомец"),
    shelterId: z.coerce.number().int().positive("Некорректный приют"),

    name: z
        .string()
        .trim()
        .min(2, "Введите имя"),

    email: z
        .string()
        .trim()
        .email("Введите корректный email"),

    phone: z
        .string()
        .trim()
        .min(5, "Введите корректный номер телефона"),

    home_type: z.enum(["apartment", "house"], {
        error: "Выберите тип жилья",
    }),

    have_children: z.enum(["yes", "no"], {
        error: "Укажите, есть ли у вас дети",
    }),

    age: z.array(
        z.enum(["0-5", "5-10", "10-15", "15-18"])
    ),

    have_pets: z
        .string()
        .trim()
        .max(1000, "Максимум 1000 символов"),

    policy: z.literal(true, {
        error: "Необходимо согласие на обработку персональных данных",
    }),
});

export type AdoptionApplicationInput = z.infer<
    typeof adoptionApplicationSchema
>;
