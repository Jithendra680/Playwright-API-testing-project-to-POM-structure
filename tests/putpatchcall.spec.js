import {test,expect} from "@playwright/test"
import { log } from "node:console";

test("Put example", async function ({request})
{
const authdata={
                    "username" : "admin",
                    "password" : "password123"
                 }

    const response =await request.post("https://restful-booker.herokuapp.com/auth",{headers:{"Content-Type":"application/json"},data:authdata})
    
    const jsonresponse = await response.json();

    const authtoken = jsonresponse.token

    console.log("Token is " +authtoken);


    const newbookingData={
                "firstname" : "Jithendra",
                "lastname" : "A",
                "totalprice" : 6969,
                "depositpaid" : true,
                "bookingdates" : {
                    "checkin" : "2015-01-01",
                    "checkout" : "2016-01-01"
                },
                "additionalneeds" : "Wifi"
            }

    const newbookingresponse = await request.post("https://restful-booker.herokuapp.com/booking",{headers:{"Content-Type":"application/json"},data:newbookingData})
    
    const newbookingresponsejson = await newbookingresponse.json()

    const bookingID = newbookingresponsejson.bookingid

    console.log(newbookingresponsejson);

    console.log("New Booking ID is " +bookingID);

    const updatedData={
                "firstname" : "Pavan",
                "lastname" : "A",
                "totalprice" : 7001,
                "depositpaid" : true,
                "bookingdates" : {
                    "checkin" : "2015-01-01",
                    "checkout" : "2016-01-01"
                },
                "additionalneeds" : "Wifi"
            }


    const updatedresponse= await request.put("https://restful-booker.herokuapp.com/booking/"+bookingID,
    { headers:{"Content-Type":"application/json","Accept":"application/json","Cookie":"token="+authtoken},data:updatedData})

    const updatedresponsejson = await updatedresponse.json()

    console.log(updatedresponsejson)
})