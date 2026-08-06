import { prisma } from "../../lib/prisma";
import { Itinerary, Prisma } from "../../../generated/prisma/index.js";
import { QueryBuilder } from "../../utils/QueryBuilder";

const createItinerary = async (payload: Prisma.ItineraryUncheckedCreateInput) => {
    return prisma.itinerary.create({ data: payload });
}

const getItineraries = async (query: Record<string, unknown>) => {
    const itineraryQuery = new QueryBuilder(prisma.itinerary as any, query as any, {
        searchableFields: ['title', 'description'],
        filterableFields: ['locationId', 'authorId', 'status', 'difficulty', 'season', 'price', 'durationDays']
    }).search().filter().sort().paginate().include({ timeline: true, location: true, author: true });

    return await itineraryQuery.execute();
}

const getItineraryById = async (id: string) => {
    return prisma.itinerary.findUnique({ where: { id }, include: { timeline: true, location: true, author: true } });
}

const updateItinerary = async (id: string, payload: Prisma.ItineraryUncheckedUpdateInput) => {
    return prisma.itinerary.update({ where: { id }, data: payload });
}

const deleteItinerary = async (id: string) => {
    return prisma.itinerary.delete({ where: { id } });
}

export const ItineraryService = {
    createItinerary, getItineraries, getItineraryById, updateItinerary, deleteItinerary
}
