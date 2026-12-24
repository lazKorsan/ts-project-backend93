import {test, expect} from '@playwright/test';

import {Config} from "../../../Config";
import {invalid} from "../../utils/TestData";


test('US021TC03_AFIN_get.spec.ts', {tag:'@products'}, async ({request}) => {

    // get

    const response = await request.get(`${Config.baseURL}/api/products`,{
        headers: invalid
    })
    expect(response.status()).toBe(401);
    const body = await response.json();

    console.log(body);

    expect(body.message).toBe('Unauthenticated.')


})