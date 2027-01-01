import {JSONPath} from 'jsonpath-plus';
import {test,expect} from "@fixtures/booker.fixture";
import { ApiHelper } from '@/utils/ApiHelper';


test.describe.serial("using jsonpath",()=>{
    let bookingId:number;
    test("creating booking then fetching",async ({bookingApi})=>{
        const payload = {
            firstname: "hacjcas",
            lastname: "jsnvs",
            totalprice: 6888,
            depositpaid: true,
            bookingdates: {
                checkin: "2026-12-28",
                checkout: "2026-12-30"
            },
            additionalneeds: "Breakfast"
        };
        const response=await bookingApi.createBooking(payload);
        bookingId=response.bookingid;

        const firstname = JSONPath({path:`$.booking.firstname`,json:response}) as string[];
        expect(firstname[0]).toBe("hacjcas");
    })
})