import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {invalid, TestData} from "../../utils/TestData";


test('US023TC03_AFBTST_post.spec.ts', {tag:'@products'}, async ({request}) => {

    // negative post testi admin invalid

    // post
    const response = await request.post(`${Config.baseURL}/api/addProduct`,{
        headers: invalid,
        data: TestData['True Create Product']
    })
    expect(response.status()).toBe(401);

    const body = await response.json();
    console.log(body);

    expect(body.message).toBe('Unauthenticated.')


})