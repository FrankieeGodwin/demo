import crypto from "crypto";
import urls from "../store/urlStore.js";
export const generateShortCode = (length = 6)=>{
    let shortCode = crypto.randomBytes(length).toString("base64").replace(/[+/=]/g,"").substring(0,length);
    while(urls.some(e => e.shortCode === shortCode)){
        shortCode = crypto.randomBytes(length).toString("base64").replace(/[+/=]/g,"").substring(0,length);
    }
    return shortCode;
}