import { prisma } from "../../lib/prisma";
import { Itinerary, Prisma } from "../../../generated/prisma/index.js";

const createItinerary = async (payload: Prisma.ItineraryUncheckedCreateInput) => {
    return prisma.itinerary.create({ data: payload });
}

const getItineraries = async () => {
    return prisma.itinerary.findMany({ include: { timeline: true, location: true, author: true } });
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
