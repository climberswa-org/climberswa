/* -----------------  TO DO   ---------------------------------
# auto-submittin based on time??
  -----------------   DONE   ---------------------------------
  # auto-submitting after field changed  - with onInput="handleFormSubmit(this.form);" in every field
*/

/*
# CREATED BY: BPWEBS.COM
# full description: https://www.bpwebs.com/crud-operations-on-google-sheets-with-online-forms/

# color theming 
  with material design: https://material.io/design/color/the-color-system.html#tools-for-picking-colors
  colormmind http://colormind.io/bootstrap/
*/


function doGet(request) {
  return HtmlService.createTemplateFromFile('Index').evaluate().setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}


/* DEFINE GLOBAL VARIABLES, CHANGE THESE VARIABLES TO MATCH WITH YOUR SHEET */
function globalVariables(){ 
  var varArray = {
    spreadsheetId   : '1IJP5gNZ7jiW9qc3XRFNrESD8NPz1SWnUdP-Nl4o0JBU',       //** CHANGE !!! 
    dataRage        : 'submission!A6:BT',                                    //** CHANGE !!!
    idRange         : 'submission!A6:A',                                    //** CHANGE !!!
    lastCol         : 'BT',                                                  //** CHANGE !!!
    firstDataRow    :  6,
    insertRange     : 'submission!A1:BT1',                                   //** CHANGE !!!
    sheetID         : '1636354712',                                         //** CHANGE !!! 
    submitionOpen   : 'setting!H3',                                         // indicate if submissions are opened
    metersCol       : 'BU',
    gradeCol        : 'BV',
    compName        : 'setting!H1'
  };
  return varArray;
}


/*
# PROCESSING FORM ---------------------------------------------------------------------------------
*/


/* PROCESS FORM */
function processForm(formObject){  
  let userScore = "";
  if(formObject.RecId && checkID(formObject.RecId)){//Execute if form passes an ID and if is an existing ID
    updateData(getFormValues(formObject),globalVariables().spreadsheetId,getRangeByID(formObject.RecId)); // Update Data
    userScore = getCurrentSrore(formObject.RecId);
  }else{ //Execute if form does not pass an ID
    appendData(getFormValues(formObject),globalVariables().spreadsheetId,globalVariables().insertRange); //Append Form Data
    userScore = "unknown for new user";
  }
  return userScore;
}

/* GET FORM VALUES AS AN ARRAY */
function getFormValues(formObject){
  if(formObject.RecId && checkID(formObject.RecId)){
    var values = [[formObject.RecId.toString(),
                  formObject.name,
                  formObject.category,
                  formObject.team_name,
                  formObject.team_category,
                  formObject.pb1, 
                  formObject.pb2,
                  formObject.pb3,
                  formObject.pb4,
                  formObject.pb5,
                  formObject.pb6,
                  formObject.pb7,
                  formObject.pb8,
                  formObject.pb9,
                  formObject.pb10,
                  formObject.pb11,
                  formObject.pb12,
                  formObject.pb13,
                  formObject.pb14,
                  formObject.pb15,
                  formObject.pb16,
                  formObject.pb17,
                  formObject.pb18,
                  formObject.pb19,
                  formObject.bb1, 
                  formObject.bb2,
                  formObject.bb3,
                  formObject.bb4,
                  formObject.bb5,
                  formObject.bb6,
                  formObject.bb7,
                  formObject.bb8,
                  formObject.bb9, 
                  formObject.mub1, 
                  formObject.mub2,
                  formObject.mub3,
                  formObject.mub4,
                  formObject.mub5,
                  formObject.mub6,
                  formObject.mub7, 
                  formObject.fb1, 
                  formObject.fb2,
                  formObject.fb3,
                  formObject.fb4,
                  formObject.fb5,
                  formObject.fb6,
                  formObject.fb7,
                  formObject.fb8,
                  formObject.fb9,
                  formObject.fb10,
                  formObject.fb11,
                  formObject.mw1, 
                  formObject.mw2,
                  formObject.mw3,
                  formObject.mw4,
                  formObject.mw5,
                  formObject.mw6,
                  formObject.mw7,
                  formObject.mw8,
                  formObject.mw9,
                  formObject.mw10,
                  formObject.mw11,
                  formObject.mw12,
                  formObject.ht1, 
                  formObject.ht2,
                  formObject.ht3,
                  formObject.ht4,
                  formObject.ht5,
                  formObject.ht6,
                  formObject.ht7,
                  formObject.ht8,
                  formObject.ht9
                  ]];
  }else{
    var values = [[new Date().getTime().toString(),//https://webapps.stackexchange.com/a/51012/244121
                  formObject.name,
                  formObject.category,
                  formObject.team_name,
                  formObject.team_category,
                  formObject.pb1, 
                  formObject.pb2,
                  formObject.pb3,
                  formObject.pb4,
                  formObject.pb5,
                  formObject.pb6,
                  formObject.pb7,
                  formObject.pb8,
                  formObject.pb9,
                  formObject.pb10,
                  formObject.pb11,
                  formObject.pb12,
                  formObject.pb13,
                  formObject.pb14,
                  formObject.pb15,
                  formObject.pb16,
                  formObject.pb17,
                  formObject.pb18,
                  formObject.pb19,
                  formObject.bb1, 
                  formObject.bb2,
                  formObject.bb3,
                  formObject.bb4,
                  formObject.bb5,
                  formObject.bb6,
                  formObject.bb7,
                  formObject.bb8,
                  formObject.bb9, 
                  formObject.mub1, 
                  formObject.mub2,
                  formObject.mub3,
                  formObject.mub4,
                  formObject.mub5,
                  formObject.mub6,
                  formObject.mub7, 
                  formObject.fb1, 
                  formObject.fb2,
                  formObject.fb3,
                  formObject.fb4,
                  formObject.fb5,
                  formObject.fb6,
                  formObject.fb7,
                  formObject.fb8,
                  formObject.fb9,
                  formObject.fb10,
                  formObject.fb11,
                  formObject.mw1, 
                  formObject.mw2,
                  formObject.mw3,
                  formObject.mw4,
                  formObject.mw5,
                  formObject.mw6,
                  formObject.mw7,
                  formObject.mw8,
                  formObject.mw9,
                  formObject.mw10,
                  formObject.mw11,
                  formObject.mw12,
                  formObject.ht1, 
                  formObject.ht2,
                  formObject.ht3,
                  formObject.ht4,
                  formObject.ht5,
                  formObject.ht6,
                  formObject.ht7,
                  formObject.ht8,
                  formObject.ht9
                  ]];
  }
  return values;
}

// returns CATEGORY NAME based on age and log year - category ranges set in sheet 'setting'
function getCategoryName(bornYear, logYear){

  var age =  Number(logYear) - Number(bornYear);
  var category = '';
  
  if (age <= readData(globalVariables().spreadsheetId,'setting!b3')[0][0]) {
    category = readData(globalVariables().spreadsheetId,'setting!c3')[0][0];
  } else if (age <= readData(globalVariables().spreadsheetId,'setting!b4')[0][0]) {
    category = readData(globalVariables().spreadsheetId,'setting!c4')[0][0];
  } else if (age <= readData(globalVariables().spreadsheetId,'setting!b5')[0][0]) {
    category = readData(globalVariables().spreadsheetId,'setting!c5')[0][0];
  } else {
    category = readData(globalVariables().spreadsheetId,'setting!c6')[0][0];
  }
  
  return category;
}

/*
## CURD FUNCTIONS ----------------------------------------------------------------------------------------
*/


/* CREATE / APPEND DATA */
function appendData(values, spreadsheetId,range){
  var valueRange = Sheets.newRowData();
  valueRange.values = values;
  var appendRequest = Sheets.newAppendCellsRequest();
  appendRequest.sheetID = spreadsheetId;
  appendRequest.rows = valueRange;
  var results = Sheets.Spreadsheets.Values.append(valueRange, spreadsheetId, range,{valueInputOption: "USER_ENTERED"});
}


/* READ DATA */
function readData(spreadsheetId,range){
  var result = Sheets.Spreadsheets.Values.get(spreadsheetId, range);
  return result.values;
}


/* UPDATE DATA */
function updateData(values,spreadsheetId,range){
  var valueRange = Sheets.newValueRange();
  valueRange.values = values;
  var result = Sheets.Spreadsheets.Values.update(valueRange, spreadsheetId, range, {valueInputOption: "USER_ENTERED"});
}


/*DELETE DATA*/
function deleteData(ID){ 
  //https://developers.google.com/sheets/api/guides/batchupdate
  //https://developers.google.com/sheets/api/samples/rowcolumn#delete_rows_or_columns
  var startIndex = getRowIndexByID(ID);
  
  var deleteRange = {
                      "sheetId"     : globalVariables().sheetID,
                      "dimension"   : "ROWS",
                      "startIndex"  : startIndex,
                      "endIndex"    : startIndex+1
                    }
  
  var deleteRequest= [{"deleteDimension":{"range":deleteRange}}];
  Sheets.Spreadsheets.batchUpdate({"requests": deleteRequest}, globalVariables().spreadsheetId);
  
}



/* 
## HELPER FUNCTIONS FOR CRUD OPERATIONS --------------------------------------------------------------
*/ 


/* CHECK FOR EXISTING ID, RETURN BOOLEAN */
function checkID(ID){
  var idList = readData(globalVariables().spreadsheetId,globalVariables().idRange).reduce(function(a,b){return a.concat(b);});
  return idList.includes(ID);
}


/* CHECK IF SUBMITION IS OPEN, RETURN string */
function checkSubmition(){
  var submition = readData(globalVariables().spreadsheetId,globalVariables().submitionOpen);
  return submition;
}

/* Comp name; RETURN string */
function getCompName(){
  var submition = readData(globalVariables().spreadsheetId,globalVariables().compName);
  return submition;
}

/* Competitors scored meters; RETURN string */
function getCurrentSrore(id){
  var rowID = getRowIndexByID(id); 
  rowID = rowID + globalVariables().firstDataRow - 1;
  var meters = readData(globalVariables().spreadsheetId,"submission!" + globalVariables().metersCol + rowID);
  var ewb = readData(globalVariables().spreadsheetId,"submission!" + globalVariables().gradeCol + rowID);
  return [meters,ewb];
}


/* GET DATA RANGE A1 NOTATION FOR GIVEN ID */
function getRangeByID(id){
  if(id){
    var idList = readData(globalVariables().spreadsheetId,globalVariables().idRange);
    for(var i=0;i<idList.length;i++){
      if(id==idList[i][0]){
        return 'submission!A'+(i+globalVariables().firstDataRow)+':'+globalVariables().lastCol+(i+globalVariables().firstDataRow);
      }
    }
  }
}


/* GET RECORD BY ID */
function getRecordById(id){
  if(id && checkID(id)){
    var result = readData(globalVariables().spreadsheetId,getRangeByID(id));
    return result;
  } else {
    return false;
  }
}


/* GET ROW NUMBER FOR GIVEN ID */
function getRowIndexByID(id){
  if(id){
    var idList = readData(globalVariables().spreadsheetId,globalVariables().idRange);
    for(var i=0;i<idList.length;i++){
      if(id==idList[i][0]){
        var rowIndex = parseInt(i+1);
        return rowIndex;
      }
    }
  }
}


/*
## OTHER HELPERS FUNCTIONS ------------------------------------------------------------------------
*/


/*GET DROPDOWN LIST */
function getDropdownList(range){
  var list = readData(globalVariables().spreadsheetId,range);
  return list;
}


/* INCLUDE HTML PARTS, EG. JAVASCRIPT, CSS, OTHER HTML FILES */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename)
      .getContent();
}