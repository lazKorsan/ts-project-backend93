@CourseFAQ
Feature: Bir yönetici olarak API bağlantısı üzerinden course faqs'e erişebilmek istiyorum.

  @US016TC03_AFIN_get
  Scenario: /api/coursefaqs endpoint'ine
  gecersiz (invalid token) authorization bilgileri ile
  bir GET request gönderildiginde
  dönen status code'in 401 ve response body'deki
  message bilgisinin "Unauthenticated." oldugu dogrulanmali.
    * userType invalid
    * endPoint "api/coursefaqs"
    * method GET
    * print response
    * statusCode 401
    * match response message == Unauthenticated.
