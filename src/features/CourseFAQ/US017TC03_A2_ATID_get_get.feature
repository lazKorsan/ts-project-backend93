@CourseFAQ
Feature: Bir yönetici olarak API baglantisi üzerinden belirtilen id numarasına sahip course faq'in detaylı bilgilerine erisebilmeliyim.

  @US017TC03_A2_ATID_get_get
  Scenario:  (id) icermeyen bir
  GET request gönderildiginde de
  dönen status code'un 203,
  response body'deki remark bilgisinin "failed" ve message bilgisinin de "No id" oldugu dogrulanmali.
    * userType admin
    * endPoint "api/coursefaq/"
    * method GET
    * statusCode 203
    * match response remark == failed
    * match response data.message == No id