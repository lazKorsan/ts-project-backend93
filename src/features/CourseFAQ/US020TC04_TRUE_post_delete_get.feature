@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq bilgilerini silebilmek istiyorum.

  @US020TC04_TRUE_post_delete_geT
  Scenario: API uzerinden silinmek istenen course faq kaydinin silindigi, API uzerinden dogrulanmali.
  (Response body'de dönen Deleted Course Faq ID ile /api/coursefaq/{id} endpoint'ine GET request gönderilerek kaydın silindiği doğrulanabilir.)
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