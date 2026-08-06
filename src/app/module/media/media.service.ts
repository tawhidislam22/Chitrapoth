import { prisma } from "../../lib/prisma";
import { Media, Prisma } from "../../../generated/prisma/index.js";
import { QueryBuilder } from "../../utils/QueryBuilder";

const createMedia = async (payload: Prisma.MediaUncheckedCreateInput) => {
    return prisma.media.create({ data: payload });
}

const getMedia = async (query: Record<string, unknown>) => {
    const mediaQuery = new QueryBuilder(prisma.media as any, query as any, {
        searchableFields: ['url'],
        filterableFields: ['locationId', 'type', 'isHero'],
        defaultSortBy: 'id'
    }).search().filter().sort().paginate().include({ location: true });

    return await mediaQuery.execute();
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
