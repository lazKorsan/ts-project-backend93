import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin} from "../../utils/TestData";


test('US002TC01_ATID_get_get.spec.ts', async ({request}) => {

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

    // todo minID
    idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
    const minID = Math.min(...idList);

    response = await request.get(`${COURSES_ENDPOINTS.SINGLE_COURSES}/${minID}`,
        {
            headers: admin
        });

    expect(response.status()).toBe(200);

    body = await response.json();
    console.log(body);

    expect(body.remark).toBe('success');
    expect(body.data.teacher_id).toBe(1015);
    expect(body.data.type).toBe('webinar');
    expect(body.data.deleted_at).toBe(null);

    expect(body.data.translations[0].locale).toBe('en');




































































})