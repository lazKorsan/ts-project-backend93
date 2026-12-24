import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {invalid} from "../../utils/TestData";


test('US025TC03_AFIT_delete.spec.ts -->>>>>', {tag:'@products'}, async ({request}) => {


    const response = await request.delete(`${Config.baseURL}/api/deleteProduct/1`,{
        headers: invalid
    });
    expect(response.status()).toBe(401);

    const body = await response.json();
    console.log(body);

    expect(body.message).toBe('Unauthenticated.')


})