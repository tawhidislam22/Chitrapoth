import { prisma } from "../../lib/prisma";
import { Media, Prisma } from "../../../generated/prisma/index.js";

const createMedia = async (payload: Prisma.MediaUncheckedCreateInput) => {
    return prisma.media.create({ data: payload });
}

const getMedia = async () => {
    return prisma.media.findMany({ include: { location: true } });
}

const getMediaById = async (id: string) => {
    return prisma.media.findUnique({ where: { id }, include: { location: true } });
}

const updateMedia = async (id: string, payload: Prisma.MediaUncheckedUpdateInput) => {
    return prisma.media.update({ where: { id }, data: payload });
}

const deleteMedia = async (id: string) => {
    return prisma.media.delete({ where: { id } });
}

export const MediaService = {
    createMedia, getMedia, getMediaById, updateMedia, deleteMedia
}
