import { Request, Response } from "express";
import { catchAsync } from "../../shared/catchAsync";
import { UserService } from "./user.service";
import { sendResponse } from "../../shared/sendResponse";
import status from "http-status";


const getUsers= catchAsync(async(req:Request,res:Response)=>{
    const result= await UserService.getUsers()
    sendResponse(res,{
        httpStatusCode:status.OK,
        success:true,
        message:"Users fetched successfully",
        data:result
    })
})

const getUserById= catchAsync(async(req:Request,res:Response)=>{
    const { id } = req.params;
    const result= await UserService.getUserById(id)
    sendResponse(res,{
        httpStatusCode:status.OK,
        success:true,
        message:"User fetched successfully",
        data:result
    })
})

export const UserController={
    getUsers,
    getUserById
}