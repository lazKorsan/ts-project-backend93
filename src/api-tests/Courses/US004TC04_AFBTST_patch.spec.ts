import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, invalid, TestData} from "../../utils/TestData";


test('US004TC04_AFBTST_patch.spec.ts', async ({request}) => {



    const  response = await request.patch(`${COURSES_ENDPOINTS.UPDATE_COURSES}/1`, {
        headers: invalid,
        data: TestData['True Update Course']
    });

    expect(response.status()).toBe(401);

    const body = await response.json();
    console.log(body);


    expect(body.message).toBe('Unauthenticated.');


})