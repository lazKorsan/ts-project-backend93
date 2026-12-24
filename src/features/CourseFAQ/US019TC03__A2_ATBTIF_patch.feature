@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq'in bilgilerini güncelleyebilmek istiyorum.

  @US019TC03__A2_ATBTIF_get_patch
  Scenario:  (id) icermeyen ve dogru datalar (title, answer) iceren bir
  PATCH body gönderildiginde de
  dönen status code'in 203,
  response body'deki remark bilgisinin "failed" ve
  message bilgisinin de "No id" oldugu dogrulanmali.
    * userType admin
    * body "True Create Course FAQ"
    * endPoint "api/updateCoursefaq/"
    * method PATCH
    * print response
    * statusCode 203
    * match response remark == failed
    * match response data.message == No id