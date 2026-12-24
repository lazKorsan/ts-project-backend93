import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, invalid} from "../../utils/TestData";


test('US005TC03_AFIT_delete.spec.ts', async ({request}) => {

    const   response = await request.delete(`${COURSES_ENDPOINTS.DELETE_COURSES}/1`,
        {
            headers: invalid
        });


    expect(response.status()).toBe(401);

    let body = await response.json();
    console.log(body);

    expect(body.message).toBe('Unauthenticated.');

})