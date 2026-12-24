@CourseFAQ
Feature: Dogru verilerle courseFAQ modul uzerinde API dongusu gerceklestirmek istiyorum

  @zzz_C_R_U_D_courseFAQ
  Scenario: dogru veriler kullanarak post,get,patch,get,delete,get dongusu kurmak istiyorum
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
    * endPoint "api/deleteCoursefaq/addedID"
    * method DELETE
    * print response
    * statusCode 200
    * match response Message == Successfully Deleted.
    * match response remark == success
    * print "Deleted Course Faq ID"
    * match addedID == deletedID
    * print addedID deletedID
    * endPoint "api/deleteCoursefaq/addedID"
    * method DELETE
    * print response
    * statusCode 203
    * match response remark == failed
    * match response data.message == There is not course faq for this id.
    * print addedID updatedID deletedID