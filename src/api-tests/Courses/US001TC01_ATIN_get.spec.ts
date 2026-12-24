import {test, expect} from '@playwright/test';
import {COURSES_ENDPOINTS} from "../../utils/CoursesUtils";
import {admin} from "../../utils/TestData";


test('US001TC01_ATIN_get.spec.ts -->> /api/courses endpoint\'ine gecerli authorization bilgileri ile bir GET request gönderildiginde dönen status code\'in 200 ve response body\'deki remark bilgisinin "success" oldugu dogrulanmali.',
    async ({request}) => {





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

        // todo  maxID
        idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
        const maxID = Math.max(...idList);

        // todo minID
        idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
        const minID = Math.min(...idList);

        // todo nonExistingID
        idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
        const nonExistingID = Math.max(...idList)+5;

        // todo randomID
        idList = await body.AddedCourseID.webinars.map((item: any) => item.id);
        const randomIndex= Math.floor(Math.random()*idList.length);
        const randomID = idList[randomIndex];































    })