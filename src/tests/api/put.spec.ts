import {test,expect,request} from "@playwright/test";


const token="";
const bookingId="667";

test("put method 0",async({request})=>{

    let token="";
const bookingId="667";


await test.step("generate a token",async()=>{
    const res =await request.post('/auth',{
        data:{
            username:"admin",
            password:"password123"
        }
    })
    const data=await res.json();
    token=data.token;
})

await test.step("put method",async ()=>{
    const res=await request.put(`/booking/${bookingId}`,{
            headers:{
        Cookie:`token=${token}`
    },
        data:{
    "firstname" : "James",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast",

}}
    );
    const data=await res.json();
    console.log(data);

})


})

