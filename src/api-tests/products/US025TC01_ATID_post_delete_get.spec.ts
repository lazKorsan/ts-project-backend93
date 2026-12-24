import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {admin, TestData} from "../../utils/TestData";


test('US025TC01_ATID_post_delete_get.spec.ts -->>>>', {tag:'@products'}, async ({request}) => {

    let response = await request.post(`${Config.baseURL}/api/addProduct`, {
        headers: admin,
        data: TestData['True Update Product']
    })
    expect(response.status()).toBe(200);

    let body = await response.json();
    console.log(body);

    expect(body.remark).toBe('success');
    expect(body.Message).toBe('Successfully Added.');

    const addedID = body['Added Product ID'];
    console.log(addedID);

    expect(body['Added Product Title']).toBe('Introduction Advenced Math');

    // GET
    response = await request.get(`${Config.baseURL}/api/product/${addedID}`, {
        headers: admin,
    })
    expect(response.status()).toBe(200);

    body = await response.json();
    //console.log(body);

    const actualID = body.data.id;
    console.log(actualID);

    expect(actualID).toBe(addedID);

    console.log(`Uretilen ID ${addedID} degeri ile get donen ID ${actualID} degerleri esittir`);


    const IDs = {
        addedID,
        actualID
    }

    console.table(IDs);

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


















})