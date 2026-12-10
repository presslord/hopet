import bcrypt from 'bcryptjs'; 

const saltRounds = 11;

export async function hashPassword(password: string) {
    if (!password) {
        throw new Error('Password is required');
    }

    return bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hash: string) {
    if (!password || !hash) {
        return false;
    }

    return bcrypt.compare(password, hash);
}