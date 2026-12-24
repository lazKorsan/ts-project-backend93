@CourseFAQ
Feature: Bir yönetici olarak API bağlantısı üzerinden yeni bir course faq kaydı olusturabilmek istiyorum.

  @US018TC04_ATBT_post_get
  Scenario: API uzerinden olusturulmak istenen yeni course faq kaydinin olustugu API uzerinden dogrulanmali.
    * userType admin
    * body "True Create Course FAQ"
    * endPoint "api/addCoursefaq"
    * method POST
    * print response
    * statusCode 200
    * match response remark == success
    * match response Message == Successfully Added.
    * print "Added Course Faq ID"
    * endPoint "api/coursefaq/addedID"
    * method GET
    * print response
    * statusCode 200
    * match response remark == success
    * match response body "data.id" equals variable addedID