import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {admin, TestData} from "../../utils/TestData";


test('zzz_C_R_U_D_.spec.ts --->>>>>>', {tag:'@products'}, async ({request}) => {


    // todo ===========================================================
    // adım1 POST
    let response = await request.post(`${Config.baseURL}/api/addProduct`, {
        headers: admin,
        data: TestData['True Create Product']
    });
    expect(response.status()).toBe(200);
    let body = await response.json();
    console.log(body);

    // remark
    expect(body.remark).toBe('success');
    expect(body.Message).toBe('Successfully Added.');
    expect(body['Added Product Title']).toBe('Introduction Playwright with TypeScript');

    const addedID = body['Added Product ID'];
    console.log(addedID);

    // adım2 GET
    response = await request.get(`${Config.baseURL}/api/product/${addedID}`, {
        headers: admin,
    })
    expect(response.status()).toBe(200);

    body = await response.json();
    //console.log(body);

    const actualID = body.data.id;
    console.log(actualID);

    expect(actualID).toBe(addedID);
    console.log(`Uretilen ID ${addedID} degeri ile get sorgusundan donen ID ${actualID} degerleri esittir`);

    // adım3 PATCH
    response = await request.patch(`${Config.baseURL}/api/updateProduct/${addedID}`, {
        headers: admin,
        data: TestData['True Update Product']
    })
    expect(response.status()).toBe(200);
    body = await response.json();
    //console.log(body);

    expect(body.remark).toBe('success');
    expect(body.Message).toBe('Successfully Updated.');

    const updatedID = body['Updated Product ID'];
    console.log(updatedID);

    expect(updatedID).toBe(addedID);
    expect(updatedID).toBe(actualID);

    // adım4 GET
    response = await request.get(`${Config.baseURL}/api/product/${updatedID}`, {
        headers: admin,
    });
    expect(response.status()).toBe(200);
    body = await response.json();
    console.log(body);

    const verifyID = body.data.id;
    console.log(verifyID);
    expect(verifyID).toBe(updatedID);
    expect(verifyID).toBe(actualID);
    expect(verifyID).toBe(addedID);

    // todo =====================================================


    // todo =================================================================================
    // DELETE
    response = await request.delete(`${Config.baseURL}/api/deleteProduct/${addedID}`, {
        headers: admin,
    });
    expect(response.status()).toBe(200);

    body = await response.json();
    console.log(body);

    expect(body.remark).toBe('success');
    expect(body.Message).toBe('Successfully Deleted.');

    const deletedID= Number(body['Deleted Product Id']);
    console.log(deletedID);

    expect(deletedID).toBe(addedID);

    console.log(`Uretilen ID ${addedID} degeri ile silinen ID ${deletedID} degerleri esittir`);


    const verfiyDeleted = await request.get(`${Config.baseURL}/api/product/${addedID}`, {
        headers: admin,
    });
    expect(verfiyDeleted.status()).toBe(203);

    const verfiyDeletedBody = await verfiyDeleted.json();
    console.log(verfiyDeletedBody);

    expect(verfiyDeletedBody.remark).toBe('failed');

    expect(verfiyDeletedBody.data.message).toBe('There is not product for this id.');


    console.log(`Silinmek istenen ID degeri ${deletedID}  bulunmadi`);

    // todo ====================================================

    const IDs={
        addedID,
        actualID,
        updatedID,
        verifyID,
        deletedID

    }
    console.table(IDs);


})