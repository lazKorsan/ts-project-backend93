import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin} from "../../utils/TestData";


test('US001TC02_ATID_get_get.spec.ts -->>>', async ({request}) => {

    let response = await request.get(COURSES_ENDPOINTS.ALL_COURSES, {
        headers: admin
    });

    expect(response.status()).toBe(200);

    let body = await response.json();
    //console.log(body);

    // remark
    expect(body.remark).toBe('success');

    let idList = await body.AddedCourseID.webinars.map((item: any) => item.id);

    // todo randomID
    idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
    const randomIndex= Math.floor(Math.random()*idList.length);
    const randomID = idList[randomIndex];

     response = await request.get(`${COURSES_ENDPOINTS.SINGLE_COURSES}/${randomID}`, {
        headers: admin
    })
    expect(response.status()).toBe(200);

     body = await response.json();
     console.log(body);

     expect(body.data).toHaveProperty('teacher_id');

     expect(body.data).toHaveProperty('translations');
     expect(body.data.translations[0]).toHaveProperty('locale');















































})