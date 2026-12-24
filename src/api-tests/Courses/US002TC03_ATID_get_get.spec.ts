import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin} from "../../utils/TestData";


test('US002TC03_ATID_get_get.spec.ts', async ({request}) => {


    let response = await request.get(COURSES_ENDPOINTS.ALL_COURSES, {
        headers: admin
    });

    expect(response.status()).toBe(200);

    let body = await response.json();

    // remark
    expect(body.remark).toBe('success');

    let idList = await body.AddedCourseID.webinars.map((item: any) => item.id);


    // todo minID
    idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
    const minID = Math.min(...idList);

    // todo nonExistingID
    idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
    const nonExistingID = Math.max(...idList) + 5;


    response = await request.get(`${COURSES_ENDPOINTS.SINGLE_COURSES}/${nonExistingID}`, {
        headers: admin
    });
    expect(response.status()).toBe(203);

    body = await response.json();
    console.log(body);
    expect(body.remark).toBe('failed');

    expect(body.data.message).toBe('There is not course for this id.');


})




test('US002TC03_ATID_get_get.spec.ts2', async ({request}) => {

   const response = await request.get(`${COURSES_ENDPOINTS.SINGLE_COURSES}/`, {
        headers: admin
    });
    expect(response.status()).toBe(203);

    const body = await response.json();
    console.log(body);
    expect(body.remark).toBe('failed');

    expect(body.data.message).toBe('No id');

})






























