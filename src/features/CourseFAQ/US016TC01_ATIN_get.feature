@CourseFAQ
Feature: Bir yönetici olarak API bağlantısı üzerinden course faqs'e erişebilmek istiyorum.

  @US016TC01_ATIN_get
  Scenario: /api/coursefaqs endpoint'ine
  gecerli authorization bilgileri ile
  bir GET request gönderildiginde
  dönen status code'in 200 ve
  response body'deki remark bilgisinin "success" oldugu dogrulanmali.
    * userType admin
    * endPoint "api/coursefaqs"
    * method GET
    * print response
    * statusCode 200
    * match response remark == success
    * extract and print "data.coursefaqs.id" as idList
    * extract and print "data.coursefaqs.id" as maxID
    * extract and print "data.coursefaqs.id" as minID
    * extract and print "data.coursefaqs.id" as randomID
    * extract and print "data.coursefaqs.id" as nonExtensionsID
    * extract and print "data.coursefaqs.id" as nonExistingID
    * print maxID minID randomID nonExistingID




