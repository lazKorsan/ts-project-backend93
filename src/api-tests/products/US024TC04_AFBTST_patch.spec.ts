import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {invalid, TestData} from "../../utils/TestData";


test('US024TC04_AFBTST_patch.spec.ts-->>>>>',{tag:'@products'}, async ({request}) => {

    // admin false
    const response = await request.patch(`${Config.baseURL}/api/updateProduct/1`,{
        headers: invalid,
        data: TestData['True Update Product']
    });
    expect(response.status()).toBe(401);

    const body = await response.json();
    console.log(body);

    expect(body.message).toBe('Unauthenticated.');


})