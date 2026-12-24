@CourseFAQ
Feature: Bir yönetici olarak API bağlantısı üzerinden yeni bir course faq kaydı olusturabilmek istiyorum.

  @US018TC01_ATBT_post_geT
  Scenario:  /api/addCoursefaq endpoint'ine
  gecerli authorization bilgileri ve
  dogru datalar (title, answer, webinar_id) iceren bir POST body gönderildiginde
  dönen status code'in 200,
  response body'deki remark bilgisinin "success" ve
  Message bilgisinin de "Successfully Added." oldugu dogrulanmali.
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
