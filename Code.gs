const APP_TITLE = 'プロンプトフィーダー';
const SPREADSHEET_ID = 'PUT_SPREADSHEET_ID_HERE';
const SHEET_NAME = 'Sheet1';

function doGet() {
  const template = HtmlService.createTemplateFromFile('index');
  template.prompts = getPromptData();
  template.appTitle = APP_TITLE;
  return template
    .evaluate()
    .setTitle(APP_TITLE)
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getPromptData() {
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
  if (!sheet) {
    throw new Error(`Sheet "${SHEET_NAME}" was not found.`);
  }
  const values = sheet.getDataRange().getValues();
  const prompts = [];
  for (let i = 1; i < values.length; i++) {
    const [title, body] = values[i];
    if (title && body) {
      prompts.push({ title, body });
    }
  }
  return prompts;
}

function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}
