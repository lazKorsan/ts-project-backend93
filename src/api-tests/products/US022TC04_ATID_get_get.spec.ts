import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {admin} from "../../utils/TestData";


test('US022TC04_ATID_get_get.spec.ts -->> ', {tag:'@products'}, async ({request}) => {

    // allProducts
    // maxID
    // nonExistingID
    // GET


    let response = await request.get(`${Config.baseURL}/api/products`, {
        headers: admin
    })
    expect(response.status()).toBe(200);

    let body = await response.json();
    console.log(body);

    const idList = await body.data.products.map((item: any) => item.id);

    const maxID = Math.max(...idList);
    console.log(maxID);

    const nonExistingID = maxID + 5;
    console.log(nonExistingID);

    // singele Product
    response = await request.get(`${Config.baseURL}/api/product/${nonExistingID}`, {
        headers: admin
    });
    expect(response.status()).toBe(203);

    body = await response.json();
    console.log(body);

    // remark
    expect(body.remark).toBe('failed');

    expect(body.data.message).toBe('There is not product for this id.')


})




test('US022TC03_ATID_A2_get_get.spec.ts', async ({request}) => {

    // singleProduct no id
    const response = await request.get(`${Config.baseURL}/api/product`,{
        headers: admin
    })

    expect(response.status()).toBe(203);

    const body = await response.json();
    console.log(body);

    expect(body.remark).toBe('failed');
    expect(body.data.message).toBe('No id');







})





































