import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { TimelineEventService } from "./timelineEvent.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";

const createTimelineEvent = catchAsync(async (req: Request, res: Response) => {
    const result = await TimelineEventService.createTimelineEvent(req.body);
    sendResponse(res, { httpStatusCode: status.CREATED, success: true, message: "Timeline Event created successfully", data: result });
});

const getTimelineEvents = catchAsync(async (req: Request, res: Response) => {
    const result = await TimelineEventService.getTimelineEvents(req.query);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Timeline Events fetched successfully", data: result.data, meta: result.meta });
});

const getTimelineEventById = catchAsync(async (req: Request, res: Response) => {
    const result = await TimelineEventService.getTimelineEventById(req.params.id as string);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Timeline Event fetched successfully", data: result });
});

const updateTimelineEvent = catchAsync(async (req: Request, res: Response) => {
    const result = await TimelineEventService.updateTimelineEvent(req.params.id as string, req.body);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Timeline Event updated successfully", data: result });
});

const deleteTimelineEvent = catchAsync(async (req: Request, res: Response) => {
    const result = await TimelineEventService.deleteTimelineEvent(req.params.id as string);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Timeline Event deleted successfully", data: result });
});

export const TimelineEventController = {
    createTimelineEvent, getTimelineEvents, getTimelineEventById, updateTimelineEvent, deleteTimelineEvent
}
