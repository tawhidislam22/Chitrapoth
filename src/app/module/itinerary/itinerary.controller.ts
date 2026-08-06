import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { ItineraryService } from "./itinerary.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";

const createItinerary = catchAsync(async (req: Request, res: Response) => {
    const result = await ItineraryService.createItinerary(req.body);
    sendResponse(res, { httpStatusCode: status.CREATED, success: true, message: "Itinerary created successfully", data: result });
});

const getItineraries = catchAsync(async (req: Request, res: Response) => {
    const result = await ItineraryService.getItineraries(req.query);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Itineraries fetched successfully", data: result.data, meta: result.meta });
});

const getItineraryById = catchAsync(async (req: Request, res: Response) => {
    const result = await ItineraryService.getItineraryById(req.params.id as string);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Itinerary fetched successfully", data: result });
});

const updateItinerary = catchAsync(async (req: Request, res: Response) => {
    const result = await ItineraryService.updateItinerary(req.params.id as string, req.body);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Itinerary updated successfully", data: result });
});

const deleteItinerary = catchAsync(async (req: Request, res: Response) => {
    const result = await ItineraryService.deleteItinerary(req.params.id as string);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Itinerary deleted successfully", data: result });
});

export const ItineraryController = {
    createItinerary, getItineraries, getItineraryById, updateItinerary, deleteItinerary
}
