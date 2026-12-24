@CourseFAQ
Feature: Bir yönetici olarak API bağlantısı üzerinden course faqs'e erişebilmek istiyorum.

  @US016TC02_ATID_get_get
  Scenario: id(x) olaninin response body'de donen bilgileri
  (creator_id, webinar_id, bundle_id, upcoming_course_id, order, created_at, updated_at, title, answer) doğrulanmalı.
    * userType admin
    * endPoint "api/coursefaqs"
    * method GET
    * statusCode 200
    * match response remark == success
    * extract and print "data.coursefaqs.id" as randomID
    * endPoint "api/coursefaq/randomID"
    * method GET
    * print response
    * statusCode 200
    * match response remark == success
    * response data has field "creator_id"
    * response data has field "webinar_id"
    * response data has field "bundle_id"
    * response data has field "upcoming_course_id"
    * response data has field "order"
    * response data has field "created_at"
    * response data has field "updated_at"
    * response data has field "title"
    * response data has field "answer"
    * response data has field "translations"
    * response data has field "translations[0].faq_id"
    * response data has field "translations[0].locale"
    * response data has field "translations[0].title"
