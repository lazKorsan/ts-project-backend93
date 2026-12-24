import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, TestData} from "../../utils/TestData";


test('US003TC01_ATBTST_post_get.spec.ts', async ({request}) => {


    let response = await request.post(COURSES_ENDPOINTS.ADD_COURSES, {
        headers: admin,
        data: TestData['True Create Course']
    });

    expect(response.status()).toBe(200);

    let body = await response.json();
    //console.log(body);

    expect(body.remark).toBe('success');
    expect(body.Message).toBe('Successfully Added.');

    const addedID = await body['Added Course ID'];
    console.log(addedID);

    response = await request.get(`${COURSES_ENDPOINTS.SINGLE_COURSES}/${addedID}`,{
        headers: admin,
    });
    expect(response.status()).toBe(200);
    body = await response.json();
    console.log(body);

    const getID= body.data.id;

    expect(body.data.id).toBe(addedID);


    const scopeIDs={
        addedID,
        getID,
    };

    console.table(scopeIDs);




























})