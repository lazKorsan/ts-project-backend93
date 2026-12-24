@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq'in detaylı bilgilerine erisebilmeliyim.

  @US017TC01_ATID_get_get
  Scenario: /api/coursefaq/{id} endpoint'ine
  gecerli authorization bilgileri ve
  dogru data (id) iceren bir GET request gönderildiginde
  dönen status code'in 200 ve
  response body'deki remark bilgisinin "success" oldugu dogrulanmali.
    * userType admin
    * endPoint "api/coursefaqs"
    * method GET
    * statusCode 200
    * match response remark == success
    * extract and print "data.coursefaqs.id" as minID
    * endPoint "api/coursefaq/minID"
    * method GET
    * print response
    * statusCode 200
    * match response remark == success
    * match response body "data.id" equals variable minID
    * verify field "creator_id" is 929
    * verify field "title" is null
    * verify field "translations[0].locale" is "en"






