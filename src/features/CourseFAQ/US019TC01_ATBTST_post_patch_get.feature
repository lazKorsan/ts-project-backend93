@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq'in bilgilerini güncelleyebilmek istiyorum.

  @US019TC01_ATBTST_post_patch_get
  Scenario: /api/updateCoursefaq/{id} endpoint'ine
  gecerli authorization bilgileri ile
  dogru (id) ve dogru datalar (title, answer) iceren bir
  PATCH body gönderildiginde dönen status code'in 200,
  response body'deki remark bilgisinin "success" ve
  Message bilgisinin de "Successfully Updated." oldugu dogrulanmali.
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
    * body "True Update Course FAQ"
    * endPoint "api/updateCoursefaq/addedID"
    * method PATCH
    * print response
    * match response remark == success
    * match response Message == Successfully Updated.
    * print "Updated Course Faq ID"
    * match addedID == updatedID
    * endPoint "api/coursefaq/addedID"
    * method GET
    * print response
    * statusCode 200
    * match response remark == success
    * match response body "data.id" equals variable addedID
    * print addedID updatedID
