import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, invalid} from "../../utils/TestData";


test('US001TC03_AFIN_get.spec.ts', async ({request}) => {

    let response = await request.get(COURSES_ENDPOINTS.ALL_COURSES, {
        headers: invalid
    });

    expect(response.status()).toBe(401);

    let body = await response.json();
    console.log(body);

    expect(body.message).toBe('Unauthenticated.');





})