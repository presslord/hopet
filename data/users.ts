export interface User {
    id: number;
    email: string;
    display_name: string;
    password_hash: string;
    role: "volunteer" | "shelter" | "admin";
    shelter_id?: number | null;
    created_at: string;
    updated_at: string;
}

export const users: User[] = [
    {
        id: 1,
        email: "shelter@gmail.ru",
        display_name: "Фонд «Мягкие лапки»",
        password_hash: "$2b$11$kUpC.cDShWuWlAQFdxtdkez9MZ0Xjvvb61aokzoJyxzqC0Cgmcgze",
        role: "shelter",
        shelter_id: 3, 
        created_at: " ",
        updated_at: " "
    },
    {
        id: 2,
        email: "admin@mail.ru",
        display_name: "Администратор",
        password_hash: "$2b$11$DmHhc2BzfEhSwkuyGBeFuuXWoD.rqsiSLYuuBNmZfGftjQZWCfka.",
        role: "admin",
        shelter_id: null,
        created_at: " ",
        updated_at: ""
    },
    {
        id: 3,
        email: "volunteer@gmail.ru",
        display_name: "Волонтер",
        password_hash: "$2b$11$.lsEtl6b8KttoO/MkkAszO9JtIAFl.ZH6ppMwtRJJ2E4gV.h4q2B.",
        role: "volunteer",
        shelter_id: 2,
        created_at: " ",
        updated_at: " "
    }
];