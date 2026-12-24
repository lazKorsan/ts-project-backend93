@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq bilgilerini silebilmek istiyorum.

  @US020TC01_ATBTID_post_delete
  Scenario: /api/deleteCoursefaq/{id} endpoint'ine gecerli authorization bilgileri ve dogru (id) iceren bir
  DELETE request gönderildiginde
  dönen status code'in 200,
  response body'deki remark bilgisinin "success" ve
  Message bilgisinin de "Successfully Deleted." oldugu dogrulanmali.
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
    * endPoint "api/deleteCoursefaq/addedID"
    * method DELETE
    * print response
    * statusCode 200
    * match response Message == Successfully Deleted.
    * match response remark == success
    * print "Deleted Course Faq ID"
    * match addedID == deletedID
    * print addedID deletedID

