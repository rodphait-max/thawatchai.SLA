function doGet() {
  return HtmlService.createHtmlOutputFromFile('index');
}

function getSheetData() {
  var sheet = SpreadsheetApp.openById("1zBK-pY-pKtxF5X3mlM-XjmuI1NXqyc2znm8HWA2a49k")
                           .getSheetByName("Data");
  var data = sheet.getDataRange().getValues();
  return data;
}