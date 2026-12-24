import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, invalid, TestData} from "../../utils/TestData";


test('US003TC03AFBTIT_post.spec.ts', async ({request}) => {

    let response = await request.post(COURSES_ENDPOINTS.ADD_COURSES, {
        headers: invalid,
        data: TestData['Non Body Post']
    });
    expect(response.status()).toBe(401);

    let body = await response.json();
    console.log(body);

    expect(body.message).toBe('Unauthenticated.');


})