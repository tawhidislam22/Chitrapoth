export type Role = "ADMIN" | "USER";

export interface IRequestUser{
    userId : string;
    role : Role;
    email : string;
}