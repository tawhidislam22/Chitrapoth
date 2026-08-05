import { prisma } from "../../lib/prisma";
import { Location, Prisma } from "../../../generated/prisma/index.js";

const createLocation = async (payload: Prisma.LocationCreateInput) => {
    return prisma.location.create({ data: payload });
}

const getLocations = async () => {
    return prisma.location.findMany({ include: { media: true, itineraries: true } });
}

const getLocationById = async (id: string) => {
    return prisma.location.findUnique({ where: { id }, include: { media: true, itineraries: true } });
}

const updateLocation = async (id: string, payload: Prisma.LocationUpdateInput) => {
    return prisma.location.update({ where: { id }, data: payload });
}

const deleteLocation = async (id: string) => {
    return prisma.location.delete({ where: { id } });
}

export const LocationService = {
    createLocation, getLocations, getLocationById, updateLocation, deleteLocation
}
