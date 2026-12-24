import {test, expect} from '@playwright/test';
import {Config} from "../../../Config";
import {admin, TestData} from "../../utils/TestData";


test('US024TC03_A1_ATBTSF_get_patch.spec.ts -->>>>>', {tag:'@products'}, async ({request}) => {

    // kaydi olamayan bir ID
    // maxID+5
    // GET patch
    let response = await request.get(`${Config.baseURL}/api/products`, {
        headers: admin
    })

    expect(response.status()).toBe(200);
    let body = await response.json();
    //console.log(body);

    const idList = await body.data.products.map((item: any) => item.id);
    console.log(idList);


    const maxID = Math.max(...idList);
    console.log(maxID);

    const nonExistingID = maxID + 5;

    // PATCH
    response = await request.patch(`${Config.baseURL}/api/updateProduct/${nonExistingID}`, {
        headers: admin,
        data: TestData['True Update Product']
    })
    expect(response.status()).toBe(203);
    body = await response.json();
    console.log(body);

    expect(body.remark).toBe('failed');
    expect(body.data.message).toBe('There is not product for this id.');


})



test('US024TC03_A2_ATBTSF_get_patch.spec.ts -->>>>>', async ({request}) => {

    //PATCH
   const response= await request.patch(`${Config.baseURL}/api/updateProduct/`, {
       headers: admin,
       data: TestData['True Update Product']
   });
   expect(response.status()).toBe(203);
  const body = await response.json();
   console.log(body);

   expect(body.remark).toBe('failed');
   expect(body.data.message).toBe('No id');


})