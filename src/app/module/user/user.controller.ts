import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { UserService } from "./user.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";


const getUsers = catchAsync(async (req: Request, res: Response) => {
    const result = await UserService.getUsers(req.query);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Users fetched successfully",
        data: result.data,
        meta: result.meta
    });
});

const getUserById = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await UserService.getUserById(id as string);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "User fetched successfully",
        data: result
    });
});

const updateUser = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await UserService.updateUser(id as string, req.body);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "User updated successfully",
        data: result
    });
});

const deleteUser = catchAsync(async (req: Request, res: Response) => {
    const { id } = req.params;
    const result = await UserService.deleteUser(id as string);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "User deleted successfully",
        data: result
    });
});

const getDashboardStats = catchAsync(async (req: Request & { user?: any }, res: Response) => {
    const userId = req.user?.userId;
    if (!userId) {
        return sendResponse(res, {
            httpStatusCode: status.UNAUTHORIZED,
            success: false,
            message: "Unauthorized",
            data: null
        });
    }

    const result = await UserService.getDashboardStats(userId);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Dashboard stats fetched successfully",
        data: result
    });
});

const getMyBookings = catchAsync(async (req: Request & { user?: any }, res: Response) => {
    const userId = req.user?.userId;
    if (!userId) {
        return sendResponse(res, {
            httpStatusCode: status.UNAUTHORIZED,
            success: false,
            message: "Unauthorized",
            data: null
        });
    }

    const result = await UserService.getMyBookings(userId);
    sendResponse(res, {
        httpStatusCode: status.OK,
        success: true,
        message: "Bookings fetched successfully",
        data: result
    });
});

export const UserController = {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    getDashboardStats,
    getMyBookings
}