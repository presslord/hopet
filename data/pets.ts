export interface Pet {
    id: number; 
    shelter_id: number;
    name: string; 
    species: "cat" | "dog"; 
    breed: string; //порода
    age: string; // Возраст
    gender: 'male' | 'female';
    size: string;
    description: string; // История животного
    status: "available" | "pending" | "adopted" | "archived";
    created_at: string; //чтобы запись создать
    updated_at: string;
}

export const pets: Pet[] = [
    {
        id: 1,
        shelter_id: 1,
        name: "Снежок",
        species: "cat",
        breed: "Метис",
        age: "2 года",
        gender: "male",
        size: "Средний",
        description: "Огонь булочка ракета, не бит не крашен, перед продажей на мойке отмыт. Очень ласковый мурлыка, ищет диван и любящие руки.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 2,
        shelter_id: 1,
        name: "Мия",
        species: "cat",
        breed: "Метис",
        age: "1 год",
        gender: "female",
        size: "Маленький",
        description: "Спокойная и ласковая кошечка. Быстро осваивается на новом месте и очень любит внимание человека.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 3,
        shelter_id: 2,
        name: "Джесси",
        species: "dog",
        breed: "Дворняжка",
        age: "2 года",
        gender: "female",
        size: "Средний",
        description: "Активная и жизнерадостная девочка. Обожает долгие прогулки в парке и игры с мячом. Отлично ладит с детьми.",
        status: "pending",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 4,
        shelter_id: 2,
        name: "Рекс",
        species: "dog",
        breed: "Немецкая овчарка",
        age: "5 лет",
        gender: "male",
        size: "Крупный",
        description: "Верный защитник и умный пес. Знает базовые команды, спокойно ведет себя на поводке. Ищет опытного хозяина.",
        status: "adopted",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 5,
        shelter_id: 3,
        name: "Муся",
        species: "cat",
        breed: "Британская короткошерстная",
        age: "8 месяцев",
        gender: "female",
        size: "Маленький",
        description: "Игривый котенок-подросток с плюшевой шерсткой. Немного стесняется незнакомцев, но быстро привыкает и начинает тарахтеть.",
        status: "archived",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 6,
        shelter_id: 1,
        name: "Буся",
        species: "cat",
        breed: "Метис",
        age: "2 года",
        gender: "female",
        size: "Средний",
        description: "Спокойная и ласковая кошка с мягкой бело-серой шерстью. Не любит резких движений и громких игр. Подойдет квартира без маленьких детей и суеты.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 7,
        shelter_id: 3,
        name: "Зорро",
        species: "cat",
        breed: "Европейская короткошерстная",
        age: "3 года",
        gender: "male",
        size: "Средний",
        description: "Харизматичный кот с эффектным окрасом. Любит спать в ногах.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 8,
        shelter_id: 3,
        name: "Рыбка",
        species: "cat",
        breed: "Метис",
        age: "1.5 года",
        gender: "female",
        size: "Маленький",
        description: "Любопытная и игривая кошечка. Обожает игрушки-удочки и вкусные угощения.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 9,
        shelter_id: 1,
        name: "Кузя",
        species: "cat",
        breed: "Сибирская",
        age: "4 года",
        gender: "male",
        size: "Крупный",
        description: "Пушистый домосед. Ценит спокойную обстановку и неспешное поглаживание за ушком.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 10,
        shelter_id: 1,
        name: "Маруся",
        species: "cat",
        breed: "Метис",
        age: "3 года",
        gender: "female",
        size: "Средний",
        description: "Нежная и деликатная кошка. Хорошо уживается с другими спокойными животными и исправно пользуется лотком.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 11,
        shelter_id: 3,
        name: "Крекер",
        species: "cat",
        breed: "Метис",
        age: "1 год",
        gender: "male",
        size: "Средний",
        description: "Энергичный и общительный молодой кот. Всегда встречает у двери и готов составить компанию в любых домашних делах.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 12,
        shelter_id: 2,
        name: "Юта",
        species: "dog",
        breed: "Метис лайки",
        age: "3 года",
        gender: "female",
        size: "Средний",
        description: "Дружелюбная и выносливая собака. Обожает прогулки на природе и быстро учится новым командам.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 13,
        shelter_id: 2,
        name: "Шерлок",
        species: "dog",
        breed: "Дворняжка",
        age: "4 года",
        gender: "male",
        size: "Средний",
        description: "Внимательный и сообразительный пес. Отличный компаньон для прогулок в спокойном темпе.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 14,
        shelter_id: 2,
        name: "Пабло",
        species: "dog",
        breed: "Метис",
        age: "2.5 года",
        gender: "male",
        size: "Крупный",
        description: "Добродушный великан с веселым нравом. Очень ориентирован на человека и любит активные игры.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 15,
        shelter_id: 2,
        name: "Пончо",
        species: "dog",
        breed: "Метис",
        age: "1.5 года",
        gender: "male",
        size: "Маленький",
        description: "Компактный и обаятельный пес. Прекрасно подойдет для содержания в небольшой квартире.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 16,
        shelter_id: 2,
        name: "Варька",
        species: "dog",
        breed: "Дворняжка",
        age: "3 года",
        gender: "female",
        size: "Средний",
        description: "Ласковая и преданная девочка. Немного робкая при первой встрече, но быстро раскрывается в любящей семье.",
        status: "available",
        created_at: " ",
        updated_at: " "
    },
    {
        id: 17,
        shelter_id: 2,
        name: "Граф",
        species: "dog",
        breed: "Метис овчарки",
        age: "6 лет",
        gender: "male",
        size: "Крупный",
        description: "Статный и уравновешенный пес. Обладает спокойным характером и хорошими манерами.",
        status: "available",
        created_at: " ",
        updated_at: " "
    }
];