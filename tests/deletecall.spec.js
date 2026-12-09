import {test,expect} from "@playwright/test"
import { log } from "node:console";

test("Delete example", async function ({request})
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

    
    const deleteresponse = await request.delete("https://restful-booker.herokuapp.com/booking"+bookingID,
    { headers:{"Content-Type":"application/json","Cookie":"token="+authtoken}})

    console.log(deleteresponse.status());
    //expect(deleteresponse.status()).toBe(201)

    console.log(deleteresponse.statusText());
   // expect(deleteresponse.statusText).toBe("Created")


    // const getresponse = await request.get("https://restful-booker.herokuapp.com/booking/"+bookingID)

    // console.log(getresponse.status());
    // expect(getresponse.status()).toBe(404)

    // console.log(getresponse.statusText());
    // expect(getresponse.statusText()).toBe("Not Found")
    

 
                                                            
})