import { APIResponse } from "@playwright/test";
import { ApiHelper,ApiContext } from "@/utils/ApiHelper";
import type { promises } from "node:dns";


export interface BookingDates{
    checkin:string;
    checkout:string;
}


export interface Booking{
    firstname:string;
    lastname:string;
    totalprice:number;
    depositpaid:boolean;
    bookingdates:BookingDates;
    additionalneeds?:string;
}

export interface CreateBookingResponse{
   bookingid:number;
   booking:Booking;
}

const JSON_HEADERS:Record<string,string>={
    'Content-type':'application/json',
    Accept:'application/json'
};

export class BookingApi{
    private apihelper:ApiHelper;
    private baseUrl:string;

    constructor(context:ApiContext,basUrl="https://restful-booker.herokuapp.com"){
        this.apihelper=new ApiHelper(context);
        this.baseUrl=basUrl;
    }

    private authHeaders(token:string):Record<string,string>{
        return {...JSON_HEADERS,Cookie:`token=${token}`};
    }

   async auth(username='admin',password='password123'):Promise<string>{
         const response=await this.apihelper.post(`${this.baseUrl}/auth`,{username,password});

         const body =await this.apihelper.parseJsonResponse<{token?:string;reason?:string}>(response);
            
        if (!body.token) {
            throw new Error(body.reason ?? "Authentication response did not include a token");
        }

        return body.token;
   }

   async createBooking(paylaod:Booking):Promise<CreateBookingResponse>{
    const response=await this.apihelper.post(`${this.baseUrl}/booking`,paylaod);
    return this.apihelper.parseJsonResponse<CreateBookingResponse>(response);
   }

   async updateBooking(id:number,payload:Booking,token:string):Promise<Booking> {
    const response=await this.apihelper.put(`${this.baseUrl}/booking/${id}`,payload,this.authHeaders(token));
    return this.apihelper.parseJsonResponse<Booking>(response);
   }  

   async patchBooking(id:number,partial:Partial<Booking>,token:string):Promise<Booking>{
    const response=await this.apihelper.patch(`${this.baseUrl}/booking/${id}`,partial,this.authHeaders(token));
    return await this.apihelper.parseJsonResponse<Booking>(response);

   }

   async deleteBooking(id:number,token:string):Promise<number>{
    const response=await this.apihelper.delete(`${this.baseUrl}/booking/${id}`,  this.authHeaders(token));
    return response.status();
   }


}