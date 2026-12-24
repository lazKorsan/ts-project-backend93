@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq bilgilerini silebilmek istiyorum.

  @US020TC02_A2_ATIF_get_delete
  Scenario: (id) icermeyen bir DELETE request gönderildiginde de
  dönen status code'in 203,
  response body'deki remark bilgisinin "failed" ve
  message bilgisinin de "No id" oldugu dogrulanmali.
    * userType admin
    * endPoint "api/deleteCoursefaq/"
    * method DELETE
    * print response
    * statusCode 203
    * match response remark == failed
    * match response data.message == No id