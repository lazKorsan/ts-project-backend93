import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {admin} from "../../utils/TestData";


test('US025TC02_ATID_get_delete.spec.ts -->>>>>>', {tag:'@products'}, async ({request}) => {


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

    response= await request.delete(`${Config.baseURL}/api/deleteProduct/${nonExistingID}`, {
        headers: admin
    });
    expect(response.status()).toBe(203);
    body = await response.json();
    console.log(body);

    expect(body.remark).toBe('failed');
    expect(body.data.message).toBe('There is not product for this id.');




})



test('US025TC02_A2_ATID_get_delete.spec.ts -->>>>>>', async ({request}) => {


    const response = await request.delete(`${Config.baseURL}/api/deleteProduct/`, {
        headers: admin
    });
    expect(response.status()).toBe(203);

    const body = await response.json();
    console.log(body);
    expect(body.remark).toBe('failed');
    expect(body.data.message).toBe('No id');

})














