import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { MediaService } from "./media.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";

const createMedia = catchAsync(async (req: Request, res: Response) => {
    const result = await MediaService.createMedia(req.body);
    sendResponse(res, { httpStatusCode: status.CREATED, success: true, message: "Media created successfully", data: result });
});

const getMedia = catchAsync(async (req: Request, res: Response) => {
    const result = await MediaService.getMedia(req.query);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Media fetched successfully", data: result.data, meta: result.meta });
});

const getMediaById = catchAsync(async (req: Request, res: Response) => {
    const result = await MediaService.getMediaById(req.params.id as string);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Media fetched successfully", data: result });
});

const updateMedia = catchAsync(async (req: Request, res: Response) => {
    const result = await MediaService.updateMedia(req.params.id as string, req.body);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Media updated successfully", data: result });
});

const deleteMedia = catchAsync(async (req: Request, res: Response) => {
    const result = await MediaService.deleteMedia(req.params.id as string);
    sendResponse(res, { httpStatusCode: status.OK, success: true, message: "Media deleted successfully", data: result });
});

export const MediaController = {
    createMedia, getMedia, getMediaById, updateMedia, deleteMedia
}
