import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {admin, TestData} from "../../utils/TestData";



test('US024TC02_ATBFID_get_patch.spec.ts', {tag:'@products'}, async ({request}) => {

    // get sorgusu maxID alinacak
    // maxID patch
    // adim1 get
    let response = await request.get(`${Config.baseURL}/api/products`,{
        headers:admin
    });
    expect(response.status()).toBe(200);

    let body = await response.json();
    //console.log(body);

    const idList = await body.data.products.map((item:any) => item.id);
    console.log(idList);

    const maxID = Math.max(...idList);
    console.log(maxID);

    // PATCH
    response = await request.patch(`${Config.baseURL}/api/updateProduct/${maxID}`, {
        headers: admin,
        data: TestData['Non Body Post']
    })
    expect(response.status()).toBe(203);

    body = await response.json();
    console.log(body);

    expect(body.remark).toBe('failed');
    expect(body.message).toBe('There is no information to update.');
























})