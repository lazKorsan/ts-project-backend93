@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq bilgilerini silebilmek istiyorum.

  @US020TC03_AFIT_delete
  Scenario: /api/deleteCoursefaq/{id} endpoint'ine
  gecersiz (invalid token) authorization bilgileri ile dogru (id) iceren bir
  DELETE request gönderildiginde dönen
  status code'in 401 oldugu ve
  response body'deki message bilgisinin "Unauthenticated." oldugu dogrulanmali
    * userType invalid
    * endPoint "api/deleteCoursefaq/1"
    * method DELETE
    * print response
    * statusCode 401
    * match response message == Unauthenticated.
