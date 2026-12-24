import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, invalid} from "../../utils/TestData";


test('US002TC04_AFIT_get.spec.ts', async ({request}) => {

    const response = await request.get(`${COURSES_ENDPOINTS.SINGLE_COURSES}/`, {
        headers: invalid
    });
    expect(response.status()).toBe(401);

    const body = await response.json();
    console.log(body);


    expect(body.message).toBe('Unauthenticated.');


})