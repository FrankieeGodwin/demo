import crypto from "crypto";
import {generateShortCode} from "./shortCode.js";
import urls from "../store/urlStore.js";

export const addUrl = (req,res)=>{
    const {originalUrl} = req.body;
    if(!originalUrl){
        console.log("URL not found");
        return res.status(404).json({message:"URL not found"});
    }
    const shortCode = generateShortCode();
    urls.push({
        shortCode: shortCode,
        originalUrl:originalUrl
    });

    return res.status(200).json({
        shortCode:shortCode,
        shortURL:`http://localhost:5000/api/redirect/${shortCode}`
    })
}

export const getAllUrls = (req,res)=>{
    return res.json(urls);
}

export const redirectUrl = (req,res)=>{
    const {shortCode} = req.params;
    console.log(shortCode);
    if(!shortCode){
        return res.status(404).json({message:"URL Not Found"});
    }

    for(const url of urls){
        if(url.shortCode == shortCode){
            return res.redirect(url.originalUrl);
        }
    }

    return res.status(404).json({message:"URL Not Found final"});
}