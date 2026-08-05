import { prisma } from "../../lib/prisma";
import AppError from "../../errorHelpers/AppError";
import status from "http-status";

import { Prisma } from "../../../generated/prisma/index.js";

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

const updateUser = async (id: string, payload: Prisma.UserUpdateInput) => {
    return prisma.user.update({
        where: { id },
        data: payload
    });
}

const deleteUser = async (id: string) => {
    return prisma.user.delete({
        where: { id }
    });
}

export const UserService = {
    getUsers,
    getUserById,
    updateUser,
    deleteUser
}