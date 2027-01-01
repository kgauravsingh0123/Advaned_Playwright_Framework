import {test,expect } from "@playwright/test";
import { ApiHelper } from "@/utils/ApiHelper";

interface CreateBookingResponse{
    bookingid:number;
    booking:{
        firstname:string;
        lastname:string;
        totalprice:number;
        depositpaid:boolean;
    }
}

let body:CreateBookingResponse;

test("using utils Api Helper",async ({request})=>{
    const api =new ApiHelper(request);
    const paylaod={
              firstname: 'Pramod',
      lastname: 'Dutta',
      totalprice: 219,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-03-01',
        checkout: '2026-03-05'
      }
    }
    

    const res=await api.callApi({
    method:"POST",
    url:"/booking",
    data:paylaod,
    });

    body=await api.parseJsonResponse<CreateBookingResponse>(res);
    console.log(body);
    console.log(bodyf)


})