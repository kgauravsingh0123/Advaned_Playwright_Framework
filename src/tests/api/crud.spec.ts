import {test,expect,request} from "@playwright/test";

test(" api testing",async({request})=>{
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

    const res=await request.post('/booking',{
        data:paylaod
    })

    await expect(res.status()).toBe(200);
    const data=await res.json();
    console.log(data);
})