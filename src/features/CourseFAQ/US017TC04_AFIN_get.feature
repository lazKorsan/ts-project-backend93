@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq'in detaylı bilgilerine erisebilmeliyim.

  @US017TC04_AFIN_get
  Scenario: /api/coursefaq/{id} endpoint'ine
  gecersiz (invalid token) authorization bilgileri ve
  dogru data (id) iceren bir GET request gönderildiginde
  dönen status code'in 401 ve
  response body'deki message bilgisinin "Unauthenticated." oldugu dogrulanmali.
    * userType invalid
    * endPoint "api/coursefaq/1"
    * method GET
    * print response
    * statusCode 401
    * match response message == Unauthenticated.