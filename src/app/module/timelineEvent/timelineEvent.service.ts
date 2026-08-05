import { prisma } from "../../lib/prisma";
import { TimelineEvent, Prisma } from "../../../generated/prisma/index.js";

const createTimelineEvent = async (payload: Prisma.TimelineEventUncheckedCreateInput) => {
    return prisma.timelineEvent.create({ data: payload });
}

const getTimelineEvents = async () => {
    return prisma.timelineEvent.findMany({ include: { itinerary: true } });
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
