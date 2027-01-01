import { Page,APIRequestContext,APIResponse } from "@playwright/test"; 
import { request } from "node:http";

export type ApiContext= Page | APIRequestContext ;
export type HttpMethod ='GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

//Request Modification
export interface ApiRequestOptions {
    url:string;
    method:HttpMethod;
    headers?:Record<string ,string>;
    data?:unknown;
    params?:Record<string,string>;
    timeout?:number;
}

export interface RetryOptions{
    condition: (response:APIResponse)=>Promise<boolean> | boolean
    pollingInterval?:number;
    retryCount?:number;
}

export class ApiHelper{
    private context :ApiContext;

    constructor(context:ApiContext){
        this.context=context;
    }

    //GET the request object from the context

    private getRequest():APIRequestContext{
        if('request' in this.context){
            return this.context.request;
        }
        return this.context as APIRequestContext; 
    }

    private buildUrl(url:string,params?:Record<string,string>):string{
        if(!params) return url;
        const searchParams=new URLSearchParams(params);
        return `${url}?${searchParams.toString()}`;
    }

    //POST simple
    async post(url:string,data:unknown,headers?:Record<string,string>):Promise<APIResponse>{
         const request=this.getRequest();
         return await request.post(url,{
            headers,
            data
         })
    }

    //PUT simple
    async put(
    url: string,
    data: unknown,
    headers?: Record<string, string>
    ): Promise<APIResponse> {

    const request = this.getRequest();

    return await request.put(url, {
        headers,
        data
    });
    }

    //PATCH simple
    async patch(
    url: string,
    data: unknown,
    headers?: Record<string, string>
    ): Promise<APIResponse> {

    const request = this.getRequest();

    return await request.patch(url, {
        headers,
        data
    });
    }

    //DELETE
      async delete(
    url: string,
    headers?: Record<string, string>
    ): Promise<APIResponse> {

    const request = this.getRequest();

    return await request.delete(url, {
        headers
    });
    }

    //perforn an HTTP api request

    async callApi(options:ApiRequestOptions):Promise<APIResponse>{
        const {url,headers,method,data,params,timeout}=options;
        const request=this.getRequest();
        const fullUrl=this.buildUrl(url,params);

        switch(method){
            case 'GET':
                return await request.get(fullUrl,{headers,timeout});
            case 'POST':
                return await request.post(fullUrl,{headers,data,timeout});
            case 'PUT':
                return await request.put(fullUrl,{headers,timeout});
            case 'DELETE':
                return await request.delete(fullUrl,{headers,timeout});
            case 'PATCH':
                return await request.patch(fullUrl,{headers,timeout});
            default:
                throw new Error(`Unsupported HTTP method: ${method}`);        
        }
    }

    //call API with retry logic
    async callApiWithRetry(
        options:ApiRequestOptions,
        retryOptions:RetryOptions,
   ):Promise<APIResponse>{
    const {condition,pollingInterval=5000,retryCount=3}=retryOptions;
    let lastResponse:APIResponse | null =null;

    for(let attempt=1;attempt<=retryCount;attempt++){
        lastResponse=await this.callApi(options);

        if(await condition(lastResponse)){
            return lastResponse;
        }

        if(attempt < retryCount){
            await new Promise(resolve =>setTimeout(resolve,pollingInterval))
        }
    }

    return lastResponse!;

   }

   async parseJsonResponse<T>(response:APIResponse):Promise<T>{ 
        return await response.json() as T;
   }

     isSuccess(response:APIResponse):boolean{
    const status=response.status();
    return status >= 200 && status <300
   }

    
}
