import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, TestData} from "../../utils/TestData";


test('US005TC01_post_delete_get.spec.ts', async ({request}) => {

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


    response = await request.delete(`${COURSES_ENDPOINTS.DELETE_COURSES}/${addedID}`, {
        headers: admin,
    });

    expect(response.status()).toBe(200);
    body = await response.json();
    console.log(body);

    expect(body.remark).toBe('success');
    expect(body.Message).toBe('Successfully Deleted.');

    // 'Deleted Course ID': '4641'

    const deletedID = await Number(body['Deleted Course ID']);
    console.log(deletedID);

    expect(deletedID).toBe(addedID);

    //

    response= await request.get(`${COURSES_ENDPOINTS.SINGLE_COURSES}/${addedID}`,{
        headers: admin,
    })
    expect(response.status()).toBe(203);
    body = await response.json();
    console.log(body);

    expect(body.remark).toBe('failed');
    expect(body.data.message).toBe('There is not course for this id.');


    const scopeIDs={
        addedID,
        getID,
        deletedID
    }

    console.table(scopeIDs);















































































})