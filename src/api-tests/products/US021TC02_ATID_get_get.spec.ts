import {test, expect} from '@playwright/test';

import {Config} from "../../../Config";
import {admin} from "../../utils/TestData";


test('US021TC02_ATID_get_get.spec.ts --> alan varliginin kontrolu',{tag:'@products'}, async ({request}) => {

    // allProducts
    // randomID
    // randomID --> GET
    // alan var mı kontrolu

    // allProducts

    let response = await request.get(`${Config.baseURL}/api/products`,{
        headers: admin
    });
    expect(response.status()).toBe(200)

   let body = await response.json();

    const idList = body.data.products.map((item: any) => item.id);

    const idCount = await idList.length;

    const INDEX = Math.random()*idList.length;
    console.log(INDEX);

    const randomINDEX = Math.floor(INDEX)
    console.log(randomINDEX)

    const randomID= idList[randomINDEX];

    // GET
    response = await request.get(`${Config.baseURL}/api/product/${randomID}`, {
        headers: admin
    })

    expect(response.status()).toBe(200)

     body = await response.json();
    console.log(body);

    expect(body.remark).toBe('success')

    expect(body.data).toHaveProperty('creator_id')
    expect(body.data).toHaveProperty('type')
    expect(body.data).toHaveProperty('slug')
    expect(body.data).toHaveProperty('category_id')
    expect(body.data).toHaveProperty('translations')
    expect(body.data.translations[0]).toHaveProperty('locale')



































})