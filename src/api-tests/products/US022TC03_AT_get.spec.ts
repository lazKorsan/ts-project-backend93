import {test, expect} from '@playwright/test';

import {Config} from "../../../Config";
import {invalid} from "../../utils/TestData";


test('US022TC04_ATID_get_get.spec.ts -->>>', {tag:'@products'}, async ({request}) => {

    // singleProduct  GET

    const response = await request.get(`${Config.baseURL}/api/product/1`,{
        headers: invalid
    })
    expect(response.status()).toBe(401)

    const body = await response.json();
    console.log(body);

    expect(body.message).toBe('Unauthenticated.')



})