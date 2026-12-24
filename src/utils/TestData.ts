import {Config} from "../../Config";
export const TestData: Record<string, Record<string, any>> = {
    "True Create Course Categories": {
        title: "Advanced Math education"
    },
    "True Update Course Categories": {
        title: "Advanced Physics"
    },
    "True Create Price Plans": {
        title: "Test Price Plans",
        dateRange: "2024-06-01 - 2024-06-30",
        discount: 20,
        capacity: 50,
        webinar_id: 2002
    },
    "True Update Price Plans": {
        title: "Test Price Plans Updated",
        dateRange: "2024-06-01 - 2024-06-30",
        discount: 75,
        capacity: 90,
        webinar_id: 2002
    },
    "False Create Price Plans": {
        title: "Test Price Plans",
        dateRange: "2024-06-01 - 2024-06-30",
        discount: 20,
        capacity: 50,
    },
    "False Update Price Plans": {
        title: "Test Price Plans Updated",
        dateRange: "2024-06-01 - 2024-06-30",
        discount: 75,
        capacity: 90,
    },
    "True Create Course FAQ": {
        title: "Sinav var mi",
        answer: "Evet vardir",
        webinar_id: "4368"
    },
    "True Update Course FAQ": {
        title: "Sertifika var mi",
        answer: "Evet"
    },
    "True Create Product": {
        type: "virtual",
        price: 100,
        category_id: 2,
        title: "Introduction Playwright with TypeScript",
        summary: "Playwrgiht eglence kulubu",
        description: "Hazirmsiniz."
    },
    "True Update Product": {
        type: "virtual",
        price: 150,
        category_id: 2,
        title: "Introduction Advenced Math",
        summary: "Limit, Turev, Integral ile Rota hesaplama",
        description: "Coming Soon"
    },
    "True Create Product Categories": {
        title: "WebDesign Lessons"
    },
    "True Update Product Categories": {
        title: "Automation Lessons"
    },
    "True Create Product FAQ": {
        title: "What payment methods do you accept for online purchases?",
        answer: "We accept major credit cards such as Visa, Mastenline purchases.",
        product_id: 10
    },
    "True Update Product FAQ": {
        title: "What payment methods do you accept for online purchases?",
        answer: " Visa, Mastercard, and American Exprespurchases.",
        product_id: 10
    },
    "True Create Blogs": {
        title: "The Growing Impact of Online Education",
        category_id: 272,
        description: "Online education has rapidly evolved ",
        content: "Accessibility Through MOOCs:Massive Open Online Cours"
    },
    "True Update Blogs": {
        title: "Online Education",
        category_id: 272,
        description: "Online education has rap",
        content: "Accessibility Thr"
    },
    "True Create Blog Categories": {
        title: "Online Education"
    },
    "True Update Blog Categories": {
        title: "Virtual Education"
    },
    "True Create Coupons": {
        title: "Test Coupon",
        discount_type: "percentage",
        source: "course",
        code: `TS${Date.now()}`, // burada TS ile baslayan bir zaman sayıcına ihitiyacım var ? mumkun mu
        percent: 15,
        amount: 10,
        max_amount: 200,
        minimum_order: 1,
        count: 50,
        product_type: "all",
        for_first_purchase: 0,
        expired_at: "2024-06-06"
    },
    "False Create Coupons": {
        title: "Test Coupon",
        discount_type: "percentage",
        source: "course",
        code: "TST78945", // ayni code ile ikinci kez bdr de bildiren hatayi verir
        percent: 15,
        amount: 10,
        max_amount: 200,
        minimum_order: 1,
        count: 50,
        product_type: "all",
        for_first_purchase: 0,
        expired_at: "2024-06-06"
    },
    "True Update Coupons": {
        title: "Test Coupon Updated",
        discount_type: "percentage",
        source: "course",
        percent: 5,
        amount: 10,
        max_amount: 200,
        minimum_order: 1,
        count: 50,
        product_type: "all",
        for_first_purchase: 0
    },
    "True Create Supports": {
        title: "Cancelled order not been refunded.",
        department_id: 2, // department ID silinmis olabilir
        message: "The purchase price I canceled has still not been refunded."
    },
    "True Update Supports": {
        title: "Cancelled order not been refunded.",
        department_id: 2,
        message: "The purchase price I canceled."
    },
    "True Create Contacts": {
        name: "QA101_Tester",
        email: `ahmet${Date.now()}@instuLearn.com`,
        phone: 12024569875,
        subject: "Test Contact Subject",
        message: "Test Contact Message"
    },
    "False Create Contacts": {
        name: "QA101_Tester",
        email: `ahmet${Date.now()}instuLearn.com`, // false olmasının sebebi hatali mail formatından geliyor
        phone: 12024569875,
        subject: "Test Contact Subject",
        message: "Test Contact Message"
    },
    "True Create Badges": {
        title: "Test Badge",
        description: "Test Badge Description",
        type: "course_count",
        from: 25,
        to: 50,
        score: 50
    },
    "False Create Badges": {
        title: "Test Badge",
        description: "Test Badge Description",
        type: "xyz", // false olmasının sebebi type ile ilgili
        from: 25,
        to: 50,
        score: 50
    },
    "True Update Badges": {
        title: "Test Badge Update",
        type: "course_count",
    },
    "False Update Badges": {
        title: "Test Badge Update",
        type: "xyz",
    },
    "True Create Course": {
        title: "Fizik,Kimya ve Biyoloji",
        type: "course",
        slug: "Sayisal Bilimler",
        start_date: 1625081400,
        duration: 60,
        capacity: 5,
        price: 20,
        description: "desc",
        teacher_id: 870,
    },
    "True Update Course": {
        title: "Matematik,Fizik,Kimya ",
        type: "course",
        slug: "Fen Bilimleri",
        start_date: 1625081400,
        duration: 90,
        capacity: 50,
        price: 100,
        description: "desc",
        teacher_id: 870,
    },
    "Create Course Non ID": {
        title: "Fizik,Kimya ve Biyoloji",
        type: "course",
        slug: "Sayisal Bilimler",
        start_date: 1625081400,
        duration: 60,
        capacity: 5,
        price: 20,
        description: "desc",
    },
    "Non Body Post": {},


};



export const admin = {
    'Accept': Config.accept,
    'Content-Type': Config.contentType,
    'x-api-key': Config.apiKey,
    'Authorization': Config.auth
};

export const invalid = {

    'Content-Type': Config.contentType,
    'Accept': Config.accept,
    'x-api-key': Config.apiKey,
    'Authorization': 'Bearer invalid_token'

};