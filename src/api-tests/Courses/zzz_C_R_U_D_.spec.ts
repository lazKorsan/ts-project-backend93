import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin, TestData} from "../../utils/TestData";


test('zzz_C_R_U_D_.spec.ts', async ({request}) => {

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
        updatedID,
        deletedID
    }

    console.table(scopeIDs);


})