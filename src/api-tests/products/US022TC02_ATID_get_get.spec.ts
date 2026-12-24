import {test, expect, APIResponse} from '@playwright/test';

import {Config} from "../../../Config";
import {admin} from "../../utils/TestData";


test('US022TC02_ATID_get_get.spec.ts --> statusCode= 200 ve remark="success" oldugu dogrulanmali', {tag:'@US022TC02_ATID_get_get'}, async ({request}) => {

    // allProducts GET
    // MİNID
    // singleProduct
    // degerlerin dogrulanmasi

    // allProducts
    let response: APIResponse<any>;
    response = await request.get(`${Config.baseURL}/api/products`, {
        headers: admin
    });
    expect(response.status()).toBe(200);
    let body: any;
    body = await response.json();
    console.log(body);

    const idList = body.data.products.map((item: any) => item.id);

    // minID
    const minID = Math.min(...idList);
    console.log(minID)

    // singleProduct GET

    response = await request.get(`${Config.baseURL}/api/product/${minID}`, {
        headers: admin
    });
    expect(response.status()).toBe(200);

    body = await response.json();
    console.log(JSON.stringify(body));

    expect(body.remark).toBe('success');

    // degerlerin esitligi

    expect(body.data.creator_id).toBe(1914);
    expect(body.data.type).toBe('virtual');

    // null
    expect(body.data.point).toBe(null);

    // translations
    expect(body.data.translations[0].locale).toBe('en');
    expect(body.data.translations[0].title).toBe('Test Product Title');

































})