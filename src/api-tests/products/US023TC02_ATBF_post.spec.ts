import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {admin, TestData} from "../../utils/TestData";


test('US023TC02_ATBF_post.spec.ts', {tag:'@products'}, async ({request}) => {




    const response = await request.post(`${Config.baseURL}/api/addProduct`,{
        headers: admin,
        data: TestData['Non Body Post']
    })
    expect(response.status()).toBe(422);
    const body = await response.json();
    console.log(body);

    expect(body.message).toBe('The type field is required. (and 3 more errors)');
    expect(body.errors.type[0]).toBe('The type field is required.')
    expect(body.errors.title[0]).toBe('The title field is required.')
    expect(body.errors.summary[0]).toBe( 'The summary field is required.')
    expect(body.errors.description[0]).toBe( 'The description field is required.' )





})