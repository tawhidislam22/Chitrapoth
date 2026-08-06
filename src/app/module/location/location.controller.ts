import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { LocationService } from "./location.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";

const createLocation = catchAsync(async (req: Request, res: Response) => {
    const result = await LocationService.createLocation(req.body);
    sendResponse(res, { httpStatusCode: status.CREATED, success: true, message: "Location created successfully", data: result });
});

const getLocations = catchAsync(async (req: Request, res: Response) => {
    const result = await LocationService.getLocations(req.query);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Locations fetched successfully", data: result.data, meta: result.meta });
});

const getLocationById = catchAsync(async (req: Request, res: Response) => {
    const result = await LocationService.getLocationById(req.params.id as string);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Location fetched successfully", data: result });
});

const updateLocation = catchAsync(async (req: Request, res: Response) => {
    const result = await LocationService.updateLocation(req.params.id as string, req.body);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Location updated successfully", data: result });
});

const deleteLocation = catchAsync(async (req: Request, res: Response) => {
    const result = await LocationService.deleteLocation(req.params.id as string);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Location deleted successfully", data: result });
});

export const LocationController = {
    createLocation, getLocations, getLocationById, updateLocation, deleteLocation
}
