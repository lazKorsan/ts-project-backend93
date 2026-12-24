@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq'in bilgilerini güncelleyebilmek istiyorum.

  @US019TC03_ATBTIF_get_patch
  Scenario: /api/updateCoursefaq/{id} endpoint'ine
  gecerli authorization bilgileri ile
  kaydı olmayan bir (id) ve
  dogru datalar (title, answer) iceren bir PATCH body gönderildiginde
  dönen status code'in 203,
  response body'deki remark bilgisinin "failed" ve
  message bilgisinin de "There is not course faq for this id." oldugu dogrulanmali
    * userType admin
    * endPoint "api/coursefaqs"
    * method GET
    * print response
    * statusCode 200
    * match response remark == success
    * extract and print "data.coursefaqs.id" as nonExistingID
    * body "True Create Course FAQ"
    * endPoint "api/updateCoursefaq/nonExistingID"
    * method PATCH
    * print response
    * statusCode 203
    * match response remark == failed
    * match response data.message == There is not course faq for this id.

