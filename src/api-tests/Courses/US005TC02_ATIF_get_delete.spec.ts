import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin} from "../../utils/TestData";


test('US005TC02_ATIF_get_delete.spec.ts', async ({request}) => {

    let response = await request.get(COURSES_ENDPOINTS.ALL_COURSES, {
        headers: admin
    });

    expect(response.status()).toBe(200);

    let body = await response.json();
    console.log(body);

    // remark
    expect(body.remark).toBe('success');

    let idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
    console.log(idList);

    // todo nonExistingID
    idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
    const nonExistingID = Math.max(...idList) + 5;

    response = await request.delete(`${COURSES_ENDPOINTS.DELETE_COURSES}/${nonExistingID}`,
        {
            headers: admin
        });

    expect(response.status()).toBe(203);

    body = await response.json();
    console.log(body);

    expect(body.remark).toBe('failed');
    expect(body.data.message).toBe('There is not course for this id.');


})


test('US005TC02_ATIF_get_delete.spec.ts2', async ({request}) => {

    const   response = await request.delete(`${COURSES_ENDPOINTS.DELETE_COURSES}/`,
        {
            headers: admin
        });

    expect(response.status()).toBe(203);

    const body = await response.json();
    console.log(body);

    expect(body.remark).toBe('failed');
    expect(body.data.message).toBe('No id');














































})