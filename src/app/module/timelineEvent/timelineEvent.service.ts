import { prisma } from "../../lib/prisma";
import { TimelineEvent, Prisma } from "../../../generated/prisma/index.js";
import { QueryBuilder } from "../../utils/QueryBuilder";

const createTimelineEvent = async (payload: Prisma.TimelineEventUncheckedCreateInput) => {
    return prisma.timelineEvent.create({ data: payload });
}

const getTimelineEvents = async (query: Record<string, unknown>) => {
    const timelineEventQuery = new QueryBuilder(prisma.timelineEvent as any, query as any, {
        searchableFields: ['title', 'description', 'timeLabel'],
        filterableFields: ['itineraryId'],
        defaultSortBy: 'orderIndex'
    }).search().filter().sort().paginate().include({ itinerary: true });

    return await timelineEventQuery.execute();
}

const getTimelineEventById = async (id: string) => {
    return prisma.timelineEvent.findUnique({ where: { id }, include: { itinerary: true } });
}

const updateTimelineEvent = async (id: string, payload: Prisma.TimelineEventUncheckedUpdateInput) => {
    return prisma.timelineEvent.update({ where: { id }, data: payload });
}

const deleteTimelineEvent = async (id: string) => {
    return prisma.timelineEvent.delete({ where: { id } });
}

export const TimelineEventService = {
    createTimelineEvent, getTimelineEvents, getTimelineEventById, updateTimelineEvent, deleteTimelineEvent
}
