@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq'in bilgilerini güncelleyebilmek istiyorum.

  @US019TC04_AFBTST_patch
  Scenario: /api/updateCoursefaq/{id} endpoint'ine
  gecersiz (invalid token) authorization bilgileri ile
  dogru (id) ve dogru datalar (title, answer) iceren bir
  PATCH body gönderildiginde
  dönen status code'in 401 oldugu ve
  response body'deki message bilgisinin "Unauthenticated." oldugu dogrulanmali
    * userType invalid
    * body "True Create Course FAQ"
    * endPoint "api/updateCoursefaq/1"
    * method PATCH
    * print response
    * statusCode 401
    * match response message == Unauthenticated.
