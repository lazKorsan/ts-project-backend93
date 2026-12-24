@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq bilgilerini silebilmek istiyorum.

  @US020TC02_ATID_get_delete
  Scenario: /api/deleteCoursefaq/{id} endpoint'ine gecerli authorization bilgileri ve
  kaydı olmayan bir (id) iceren bir DELETE request gönderildiginde
  dönen status code'in 203,
  response body'deki remark bilgisinin "failed" ve
  message bilgisinin de "There is not course faq for this id." oldugu dogrulanmali
    * userType admin
    * endPoint "api/coursefaqs"
    * method GET
    * statusCode 200
    * match response remark == success
    * extract and print "data.coursefaqs.id" as nonExtensionsID
    * endPoint "api/deleteCoursefaq/nonExistingID"
    * method DELETE
    * print response
    * statusCode 203
    * match response remark == failed
    * match response data.message == There is not course faq for this id.



