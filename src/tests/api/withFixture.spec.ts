import { BookingApi } from "@/api/BookingApi";
import {test,expect} from"@fixtures/booker.fixture";

test.describe.serial("with fixture",()=>{
    let bookingId:number;

    test("create booking",async({bookingApi})=>{
        const payload:Parameters<typeof bookingApi.createBooking>[0]={
            firstname:"gaurav",
            lastname:"singh",
                totalprice:700,
                depositpaid:true,
                bookingdates:{
                   checkin:"82",
                   checkout:"98",
                },
                
        }
        const {bookingid,booking}=await bookingApi.createBooking(payload);

        expect(bookingid).toBeGreaterThan(0);
        expect(booking.firstname).toBe("gaurav");
        bookingId=bookingid;
    })


    test("update Booking",async ({bookingApi,bookerToken})=>{
                const updatedPayload:Parameters<typeof bookingApi.createBooking>[0]={
            firstname:"gaurav",
            lastname:"Mishra",
                totalprice:900,
                depositpaid:true,
                bookingdates:{
                   checkin:"82",
                   checkout:"98",
                },
                
        }
        const updated=await bookingApi.updateBooking(bookingId,updatedPayload,bookerToken);
        console.log(updated.bookingdates.checkin);
        expect(updated.lastname).toBe("Mishra");
       expect(updated.totalprice).toBe(900);

    })

    test("delete th ebooking",async ({bookingApi,bookerToken})=>{
        const status=await bookingApi.deleteBooking(bookingId,bookerToken);
        expect(status).toBe(201);

    })

      
})