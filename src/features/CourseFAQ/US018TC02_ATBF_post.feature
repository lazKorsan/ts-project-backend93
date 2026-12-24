@CourseFAQ
Feature: Bir yönetici olarak API bağlantısı üzerinden yeni bir course faq kaydı olusturabilmek istiyorum.

  @US018TC02_ATBF_post
  Scenario: /api/addCoursefaq endpoint'ine
  gecerli authorization bilgileri ve
  data icermeyen bir POST request gönderildiginde
  dönen status code'in 422 oldugu ve
  response body'deki message bilgisinin "The title field is required. (and 1 more error)" oldugu dogrulanmali
    * userType admin
    * body "Non Body Post"
    * endPoint "api/addCoursefaq"
    * method POST
    * print response
    * statusCode 422
    * match response message == The title field is required. (and 1 more error)
    * match response errors.title[0] == The title field is required.
    * match response errors.answer[0] == The answer field is required.