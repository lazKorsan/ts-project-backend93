import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, TestData} from "../../utils/TestData";


test('US004TC01_ATBTST_post_patch_get.spec.ts', async ({request}) => {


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

    response = await request.get(`${COURSES_ENDPOINTS.SINGLE_COURSES}/${addedID}`, {
        headers: admin,
    });
    expect(response.status()).toBe(200);
    body = await response.json();
    //console.log(body);

    const getID = body.data.id;

    expect(body.data.id).toBe(addedID);

    response = await request.patch(`${COURSES_ENDPOINTS.UPDATE_COURSES}/${addedID}`, {
        headers: admin,
        data: TestData['True Update Course']
    })
    expect(response.status()).toBe(200);
    body = await response.json();
    console.log(body);

    expect(body.remark).toBe('success');
    expect(body.Message).toBe('Successfully Updated.');

    const updatedID = await body['Updated Course ID'];

    console.log(updatedID);

    expect(updatedID).toBe(addedID);

    response = await request.get(`${COURSES_ENDPOINTS.SINGLE_COURSES}/${addedID}`, {
        headers: admin,
    })

    expect(response.status()).toBe(200);
    body = await response.json();
    console.log(body);

    const verfiyUpdatedID = await body.data.id;
    console.log(verfiyUpdatedID);

    const scopeIDs = {
        addedID,
        getID,
        updatedID,
        verfiyUpdatedID
    }
    console.table(scopeIDs);


})