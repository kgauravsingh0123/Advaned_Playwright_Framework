import {test as base,expect} from "@playwright/test";
import { BookingApi } from "@/api/BookingApi";
import { request } from "node:http";

export type BookingFixture={
   bookingApi:BookingApi;
   bookerToken:string;
}

export const test=base.extend<BookingFixture>({
    bookingApi:async ({request},use)=>{
        await use(new BookingApi(request));
    },

    bookerToken:async({bookingApi},use)=>{
        const token=await bookingApi.auth();
        await use(token);
    }
});

export {expect};