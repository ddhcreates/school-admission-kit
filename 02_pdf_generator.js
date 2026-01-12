/**
 * ============================================================
 * ADMISSION PDF GENERATOR
 * ============================================================
 * 
 * This script automatically creates PDF forms when you mark
 * an application as "Verified" and "Print".
 * 
 * HOW TO USE:
 * 1. Open your Admission Responses spreadsheet
 * 2. Go to Extensions > Apps Script
 * 3. Delete any existing code
 * 4. Paste this entire file
 * 5. CHANGE THE VALUES BELOW (Lines 25-45)
 * 6. Click Save (Ctrl+S)
 * 7. Run the function "setupTrigger" once
 * 8. Grant permissions when asked
 * 
 * WHAT YOU NEED TO CHANGE:
 * See the CONFIG section below (Lines 25-45)
 */

// ========== CHANGE THESE VALUES ==========
const CONFIG = {
    // YOUR SCHOOL DETAILS
    SCHOOL_NAME: 'YOUR SCHOOL NAME HERE',
    SCHOOL_ADDRESS: 'Your School Address, City - Pincode',
    SCHOOL_PHONE: 'Ph: XXXX-XXXXXX',

    // YOUR GOOGLE DRIVE FOLDER ID
    // To find this: Open your folder in Google Drive, 
    // look at the URL: https://drive.google.com/drive/folders/XXXXXX
    // The XXXXXX part is your folder ID
    PDF_FOLDER_ID: 'PASTE_YOUR_FOLDER_ID_HERE',

    // YOUR SCHOOL LOGO FILE ID (optional)
    // Upload your logo to Google Drive, right-click > Get Link
    // The ID is the part after /d/ and before /view
    // Set to '' (empty) if you don't have a logo
    LOGO_FILE_ID: '',

    // BRAND COLOR (optional)
    // Use a hex color code like '#800020' for maroon
    // or '#000080' for navy blue
    BRAND_COLOR: '#800020',

    // SHEET NAMES (usually no need to change)
    RESPONSES_SHEET: 'Form Responses 1',
    VERIFICATION_SHEET: 'Verification Check',

    // COLUMN POSITIONS in Verification Check (usually no need to change)
    NAME_COL: 0,        // Column A
    VERIFIED_COL: 9,    // Column J
    PRINT_COL: 10,      // Column K
    PDF_LINK_COL: 11    // Column L
};
// ==========================================


/**
 * Run this ONCE to set up automatic PDF generation
 */
function setupTrigger() {
    // Remove any existing triggers
    var triggers = ScriptApp.getProjectTriggers();
    for (var i = 0; i < triggers.length; i++) {
        ScriptApp.deleteTrigger(triggers[i]);
    }

    // Create new trigger
    ScriptApp.newTrigger('onSheetEdit')
        .forSpreadsheet(SpreadsheetApp.getActive())
        .onEdit()
        .create();

    Logger.log('SUCCESS! Trigger has been set up.');
    Logger.log('PDF will be created when you set Column J = "Verified" and Column K = "Print"');
}

/**
 * Triggered on every edit
 */
function onSheetEdit(e) {
    var sheet = e.source.getActiveSheet();

    // Only process Verification Check sheet
    if (sheet.getName() !== CONFIG.VERIFICATION_SHEET) return;

    var row = e.range.getRow();
    if (row < 2) return; // Skip header

    // Check conditions
    var verified = sheet.getRange(row, CONFIG.VERIFIED_COL + 1).getValue();
    var printStatus = sheet.getRange(row, CONFIG.PRINT_COL + 1).getValue();

    if (verified === 'Verified' && printStatus === 'Print') {
        generatePDFForRow(row);
    }
}

/**
 * Generate PDF for a specific row
 */
function generatePDFForRow(verificationRow) {
    var ss = SpreadsheetApp.getActive();
    var verificationSheet = ss.getSheetByName(CONFIG.VERIFICATION_SHEET);
    var responsesSheet = ss.getSheetByName(CONFIG.RESPONSES_SHEET);

    // Get identifier from verification sheet
    var nameIdentifier = verificationSheet.getRange(verificationRow, CONFIG.NAME_COL + 1).getValue();

    // Find matching row in Form Responses
    var responseRow = findResponseRow(nameIdentifier, responsesSheet);
    if (!responseRow) {
        Logger.log('ERROR: Could not find row for: ' + nameIdentifier);
        return;
    }

    // Get all data
    var responseData = responsesSheet.getRange(responseRow, 1, 1, responsesSheet.getLastColumn()).getValues()[0];
    var studentData = parseResponseData(responseData);

    // Generate PDF
    var pdfUrl = createAdmissionPDF(studentData, responseRow);

    // Update sheet
    if (pdfUrl) {
        verificationSheet.getRange(verificationRow, CONFIG.PDF_LINK_COL + 1).setValue(pdfUrl);
        verificationSheet.getRange(verificationRow, CONFIG.PRINT_COL + 1).setValue('Printed ✓');
    }

    Logger.log('PDF created: ' + pdfUrl);
}

/**
 * Find the row number from identifier
 */
function findResponseRow(nameIdentifier, sheet) {
    // If format is "Name | DOB | Row X", extract row number
    var match = nameIdentifier.match(/Row\s*(\d+)/i);
    if (match) {
        return parseInt(match[1]);
    }

    // Otherwise search by name
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
        if (data[i][2] && data[i][2].toString().indexOf(nameIdentifier.split('|')[0].trim()) >= 0) {
            return i + 1;
        }
    }
    return null;
}

/**
 * Parse response data
 * IMPORTANT: Adjust these column numbers to match YOUR form!
 * Column A = 0, Column B = 1, etc.
 */
function parseResponseData(row) {
    return {
        timestamp: row[0],
        classApplied: row[1] || '',
        nameEnglish: row[2] || '',
        nameTamil: row[3] || '',
        dob: row[4],
        gender: row[5] || '',
        bloodGroup: row[6] || '',
        idMark1: row[7] || '',
        idMark2: row[8] || '',
        motherTongue: row[9] || '',
        religion: row[10] || '',
        community: row[11] || '',
        nationality: row[12] || '',
        previousSchool: row[13] || '',
        previousClass: row[14] || '',
        healthIssues: row[15] || '',

        // Address
        doorNo: row[16] || '',
        street: row[17] || '',
        area: row[18] || '',
        city: row[19] || '',
        district: row[20] || '',
        pincode: row[21] || '',
        primaryContact: row[22] || '',

        // Father
        fatherName: row[23] || '',
        fatherEducation: row[24] || '',
        fatherOccupation: row[25] || '',
        fatherIncome: row[26] || '',
        fatherMobile: row[27] || '',
        fatherEmail: row[28] || '',

        // Mother
        motherName: row[29] || '',
        motherEducation: row[30] || '',
        motherOccupation: row[31] || '',
        motherIncome: row[32] || '',
        motherMobile: row[33] || '',
        motherEmail: row[34] || ''
    };
}

/**
 * Create the PDF document
 */
function createAdmissionPDF(data, rowNum) {
    var doc = DocumentApp.create('Admission_' + data.nameEnglish.replace(/\s+/g, '_') + '_' + rowNum);
    var body = doc.getBody();

    // Page setup
    body.setMarginTop(28);
    body.setMarginBottom(28);
    body.setMarginLeft(36);
    body.setMarginRight(36);

    var BRAND_COLOR = CONFIG.BRAND_COLOR;

    // Logo (if provided)
    if (CONFIG.LOGO_FILE_ID && CONFIG.LOGO_FILE_ID !== '') {
        try {
            var logoFile = DriveApp.getFileById(CONFIG.LOGO_FILE_ID);
            var logoBlob = logoFile.getBlob();
            var logoPara = body.appendParagraph('');
            var logoImage = logoPara.appendInlineImage(logoBlob);
            logoImage.setWidth(50);
            logoImage.setHeight(50);
            logoPara.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
            logoPara.setSpacingAfter(0);
        } catch (e) {
            Logger.log('Could not load logo: ' + e);
        }
    }

    // School Header
    var schoolName = body.appendParagraph(CONFIG.SCHOOL_NAME);
    schoolName.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
    schoolName.setBold(true);
    schoolName.setFontSize(13);
    schoolName.setFontFamily('Calibri');
    schoolName.setForegroundColor(BRAND_COLOR);
    schoolName.setSpacingBefore(0);
    schoolName.setSpacingAfter(0);

    var schoolAddr = body.appendParagraph(CONFIG.SCHOOL_ADDRESS + ' | ' + CONFIG.SCHOOL_PHONE);
    schoolAddr.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
    schoolAddr.setFontSize(10);
    schoolAddr.setFontFamily('Calibri');
    schoolAddr.setSpacingAfter(0);

    // Title
    var appTitle = body.appendParagraph('APPLICATION FOR ADMISSION  |  App No: ' + rowNum + '  |  Class: ' + data.classApplied);
    appTitle.setBold(true);
    appTitle.setAlignment(DocumentApp.HorizontalAlignment.CENTER);
    appTitle.setFontSize(11);
    appTitle.setFontFamily('Calibri');
    appTitle.setForegroundColor(BRAND_COLOR);
    appTitle.setSpacingBefore(4);
    appTitle.setSpacingAfter(4);

    // Student Details
    addSectionHeader(body, 'I. STUDENT DETAILS', BRAND_COLOR);
    var studentTable = body.appendTable([
        ['Name (English)', data.nameEnglish, 'Name (Tamil)', data.nameTamil],
        ['Date of Birth', formatDate(data.dob), 'Gender', data.gender],
        ['Blood Group', data.bloodGroup, 'Mother Tongue', data.motherTongue],
        ['Religion', data.religion, 'Community', data.community],
        ['Nationality', data.nationality, 'ID Mark 1', data.idMark1 || 'NA'],
        ['ID Mark 2', data.idMark2 || 'NA', 'Health Issues', data.healthIssues || 'NA'],
        ['Previous School', data.previousSchool || 'NA', 'Previous Class', data.previousClass || 'NA']
    ]);
    styleTable(studentTable, BRAND_COLOR);

    // Family Details
    addSectionHeader(body, 'II. FAMILY DETAILS', BRAND_COLOR);
    var familyTable = body.appendTable([
        ["FATHER'S DETAILS", '', "MOTHER'S DETAILS", ''],
        ['Name', data.fatherName, 'Name', data.motherName],
        ['Education', data.fatherEducation, 'Education', data.motherEducation],
        ['Occupation', data.fatherOccupation, 'Occupation', data.motherOccupation],
        ['Income', data.fatherIncome, 'Income', data.motherIncome],
        ['Mobile', data.fatherMobile, 'Mobile', data.motherMobile],
        ['Email', data.fatherEmail || 'NA', 'Email', data.motherEmail || 'NA']
    ]);
    styleTable(familyTable, BRAND_COLOR);
    familyTable.getRow(0).getCell(0).setBold(true);
    familyTable.getRow(0).getCell(2).setBold(true);

    // Address
    addSectionHeader(body, 'III. ADDRESS & CONTACT', BRAND_COLOR);
    var addrPara = body.appendParagraph(
        data.doorNo + ', ' + data.street + ', ' + data.area + ', ' + data.city + ', ' + data.district + ' - ' + data.pincode + '  |  Primary Contact: ' + data.primaryContact
    );
    addrPara.setFontFamily('Calibri');
    addrPara.setFontSize(10);
    addrPara.setSpacingAfter(0);

    // Documents
    addSectionHeader(body, 'IV. DOCUMENTS (Office Use)', BRAND_COLOR);
    var docsTable = body.appendTable([
        ['☐ Birth Certificate', '☐ Passport Photo', '☐ Child Aadhar', '☐ Community Certificate'],
        ['☐ Father Aadhar', '☐ Mother Aadhar', '☐ Blood Group Report', '']
    ]);
    styleTable(docsTable, BRAND_COLOR);

    // Declaration
    var declPara = body.appendParagraph(
        'DECLARATION: I declare that the above particulars are correct. I will abide by all school rules. False information may lead to cancellation of admission.'
    );
    declPara.setFontFamily('Calibri');
    declPara.setFontSize(9);
    declPara.setItalic(true);
    declPara.setSpacingBefore(6);
    declPara.setSpacingAfter(4);

    // Signatures
    var sigTable = body.appendTable([
        ['Date: ______________', '________________________', '________________________'],
        ['', 'Parent/Guardian Signature', 'Principal Signature']
    ]);
    sigTable.setBorderWidth(0);
    for (var i = 0; i < sigTable.getNumRows(); i++) {
        for (var j = 0; j < sigTable.getRow(i).getNumCells(); j++) {
            var cell = sigTable.getRow(i).getCell(j);
            cell.setFontFamily('Calibri');
            cell.setFontSize(10);
            cell.setPaddingTop(2);
            cell.setPaddingBottom(2);
            if (j > 0 && cell.getNumChildren() > 0) {
                cell.getChild(0).asParagraph().setAlignment(DocumentApp.HorizontalAlignment.CENTER);
            }
        }
    }

    // Office Use
    body.appendParagraph('').appendHorizontalRule();
    var officeHeader = body.appendParagraph('FOR OFFICE USE ONLY');
    officeHeader.setBold(true);
    officeHeader.setFontFamily('Calibri');
    officeHeader.setFontSize(10);
    officeHeader.setForegroundColor(BRAND_COLOR);
    officeHeader.setSpacingBefore(2);
    officeHeader.setSpacingAfter(2);

    var officeTable = body.appendTable([
        ['Admission GRANTED ☐', 'Admission NOT GRANTED ☐'],
        ['EMIS No: ______________', 'Fee Receipt No: ______________']
    ]);
    styleTable(officeTable, BRAND_COLOR);

    // Save and convert to PDF
    doc.saveAndClose();

    try {
        var docFile = DriveApp.getFileById(doc.getId());
        var pdfBlob = docFile.getAs('application/pdf');
        pdfBlob.setName('Admission_' + data.nameEnglish.replace(/\s+/g, '_') + '_' + rowNum + '.pdf');

        var folder = DriveApp.getFolderById(CONFIG.PDF_FOLDER_ID);
        var pdfFile = folder.createFile(pdfBlob);

        docFile.setTrashed(true);

        return pdfFile.getUrl();
    } catch (e) {
        Logger.log('Error creating PDF: ' + e.toString());
        return doc.getUrl();
    }
}

// Helper functions
function addSectionHeader(body, text, color) {
    var para = body.appendParagraph(text);
    para.setBold(true);
    para.setFontFamily('Calibri');
    para.setFontSize(11);
    para.setForegroundColor(color);
    para.setSpacingBefore(3);
    para.setSpacingAfter(1);
}

function styleTable(table, color) {
    table.setBorderColor(color);
    table.setBorderWidth(0.5);
    for (var i = 0; i < table.getNumRows(); i++) {
        var row = table.getRow(i);
        for (var j = 0; j < row.getNumCells(); j++) {
            var cell = row.getCell(j);
            cell.setFontFamily('Calibri');
            cell.setFontSize(10);
            cell.setPaddingTop(1);
            cell.setPaddingBottom(1);
            cell.setPaddingLeft(3);
            cell.setPaddingRight(3);
            if (j % 2 === 0) {
                cell.setBold(true);
            }
        }
    }
}

function formatDate(dateValue) {
    if (!dateValue) return '';
    if (dateValue instanceof Date) {
        return Utilities.formatDate(dateValue, Session.getScriptTimeZone(), 'dd/MM/yyyy');
    }
    return dateValue.toString();
}

// Test function
function testGeneratePDF() {
    generatePDFForRow(2);
}
