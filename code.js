function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('神的指引')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}