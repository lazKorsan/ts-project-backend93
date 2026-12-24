import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, TestData} from "../../utils/TestData";


test('US003TC02_ATBFST_post.spec.ts', async ({request}) => {

    let response = await request.post(COURSES_ENDPOINTS.ADD_COURSES, {
        headers: admin,
        data: TestData['Non Body Post']
    });

    expect(response.status()).toBe(422);

    let body = await response.json();
    console.log(body);

    expect(body.message).toBe('The teacher id field is required. (and 2 more errors)');
    expect(body.errors.teacher_id[0]).toBe('The teacher id field is required.');


})


test('US003TC02_ATBFST_post2', async ({request}) => {

    let response = await request.post(COURSES_ENDPOINTS.ADD_COURSES, {
            headers: admin,
            data: TestData['Create Course Non ID']
        });


    expect(response.status()).toBe(422);

    let body = await response.json();
    console.log(body);

    expect(body.message).toBe('The teacher id field is required.');

    expect(body.errors.teacher_id[0]).toBe('The teacher id field is required.');


})