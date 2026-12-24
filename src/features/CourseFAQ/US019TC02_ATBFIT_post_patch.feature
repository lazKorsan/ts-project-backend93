@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq'in bilgilerini güncelleyebilmek istiyorum.

  @US019TC02_ATBFIT_post_patch
  Scenario: /api/updateCoursefaq/{id} endpoint'ine
  gecerli authorization bilgileri ile dogru (id) ve
  data icermeyen bir PATCH request gönderildiginde
  dönen status code'in 203,
  response body'deki remark bilgisinin "failed" ve
  message bilgisinin de "There is no information to update." oldugu dogrulanmali.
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
    * body "Non Body Post"
    * endPoint "api/updateCoursefaq/addedID"
    * method PATCH
    * print response
    * match response remark == failed
    * match response message == There is no information to update.
