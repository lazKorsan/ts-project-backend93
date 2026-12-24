@CourseFAQ
Feature: Bir yönetici olarak API bağlantısı üzerinden yeni bir course faq kaydı olusturabilmek istiyorum.

  @US018TC03_AFBT_post
  Scenario: /api/addCoursefaq endpoint'ine
  gecersiz (invalid token) authorization bilgileri ile dogru datalar (title, answer, webinar_id) iceren bir
  POST body gönderildiginde
  dönen status code'in 401 oldugu ve response body'deki
  message bilgisinin "Unauthenticated." oldugu dogrulanmali
    * userType invalid
    * body "Non Body Post"
    * endPoint "api/addCoursefaq"
    * method POST
    * print response
    * statusCode 401
    * match response message == Unauthenticated.