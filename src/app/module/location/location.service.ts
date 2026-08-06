import { prisma } from "../../lib/prisma";
import { Location, Prisma } from "../../../generated/prisma/index.js";
import { QueryBuilder } from "../../utils/QueryBuilder";

const createLocation = async (payload: Prisma.LocationCreateInput) => {
    return prisma.location.create({ data: payload });
}

const getLocations = async (query: Record<string, unknown>) => {
    const locationQuery = new QueryBuilder(prisma.location as any, query as any, {
        searchableFields: ['name', 'country', 'city'],
        filterableFields: ['slug', 'status']
    }).search().filter().sort().paginate().include({ media: true, itineraries: true });

    const result = await locationQuery.execute();
    return result;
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
