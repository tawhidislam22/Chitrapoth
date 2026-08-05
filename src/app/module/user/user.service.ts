import { prisma } from "../../lib/prisma";
import AppError from "../../errorHelpers/AppError";
import status from "http-status";

const getUsers = async () => {
    return prisma.user.findMany({
        include: {
            itineraries: true,
        }
    });
}

const getUserById = async (id: string) => {
    const user = await prisma.user.findUnique({
        where: { id },
        include: {
            itineraries: true,
        }
    });
    if (!user) {
        throw new AppError(status.NOT_FOUND, "User not found");
    }
    return user;
}

export const UserService = {
    getUsers,
    getUserById,
}