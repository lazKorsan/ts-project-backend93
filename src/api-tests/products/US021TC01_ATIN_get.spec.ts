import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {admin} from "../../utils/TestData";



test('US021TC01_ATIN_get.spec.ts', {tag:'@products'}, async ({request}) => {


    // GET
    const response = await request.get(`${Config.baseURL}/api/products`,{
        headers: admin

    });
    expect(response.status()).toBe(200)

    const body = await response.json();
   // console.log(JSON.stringify(body,null,2));
    //console.log(body)

    const idList = await body.data.products.map((item: any) => item.id);
    console.log(idList)

    // idCount
    const idCount = idList.length;
    console.log(idCount);

    // maxID
    const maxID = Math.max(...idList);
    console.log(maxID)

    // minID
    const minID = Math.min(...idList);
    console.log(minID)

    const nonExistingID= Math.max(...idList)+5;
    console.log(nonExistingID)

    // randomINDEX
    const randomINDEX = Math.floor(Math.random()* idList.length);
    console.log(randomINDEX)

    // randomID
    const randomID = idList[randomINDEX];

    const IDs={
        minID,
        maxID,
        nonExistingID,
        randomINDEX,
        randomID
    }

    console.table(IDs)






































})