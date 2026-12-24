@CoursesFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq'in detaylı bilgilerine erisebilmeliyim.

  @US017TC02_ATID_get_get
  Scenario: Response body icindeki
  list datalarının (id, creator_id, webinar_id, bundle_id, upcoming_course_id, order, created_at, updated_at, title, answer) içerikleri doğrulanmali.
    * userType admin
    * endPoint "api/coursefaqs"
    * method GET
    * statusCode 200
    * match response remark == success
    * extract and print "data.coursefaqs.id" as minID
    * endPoint "api/coursefaq/minID"
    * method GET
    * print response
    * statusCode 200
    * match response remark == success
    * match response body "data.id" equals variable minID
    * verify field "creator_id" is 929
    * verify field "title" is null
    * verify field "translations[0].locale" is "en"