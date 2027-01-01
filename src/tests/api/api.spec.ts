import {test,expect} from "@playwright/test";

test("api",async ({request})=>{
    const res=await request.get("/ping");
    await expect(res.status()).toBe(201);
})