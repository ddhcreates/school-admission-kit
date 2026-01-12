/**
 * ============================================================
 * SCHOOL ADMISSION FORM CREATOR
 * ============================================================
 * 
 * This script automatically creates a Google Form for school admissions.
 * 
 * HOW TO USE:
 * 1. Open Google Apps Script: https://script.google.com
 * 2. Click "New Project"
 * 3. Delete any existing code
 * 4. Paste this entire file
 * 5. Click Save (Ctrl+S)
 * 6. Click Run
 * 7. Grant permissions when asked
 * 
 * WHAT YOU NEED TO CHANGE:
 * - Line 25: Your school name
 * - Line 26: Your school address
 * - Line 27: Your school phone number
 * - Line 30-32: Classes offered at your school
 */

// ========== CHANGE THESE VALUES ==========
const SCHOOL_NAME = 'YOUR SCHOOL NAME HERE';
const SCHOOL_ADDRESS = 'Your School Address, City - Pincode';
const SCHOOL_PHONE = 'Ph: XXXX-XXXXXX';

// Classes offered (add or remove as needed)
const CLASS_OPTIONS = [
    'LKG', 'UKG',
    'Class I', 'Class II', 'Class III', 'Class IV', 'Class V',
    'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X',
    'Class XI', 'Class XII'
];
// ==========================================


function createAdmissionForm() {

    // Create the Form
    var form = FormApp.create('Application for Admission / சேர்க்கை விண்ணப்பம்');

    form.setDescription(
        SCHOOL_NAME + '\n' +
        SCHOOL_ADDRESS + '\n\n' +
        'Please fill all details carefully.\nஅனைத்து விவரங்களையும் கவனமாக நிரப்பவும்.'
    );

    form.setConfirmationMessage(
        'Your application has been submitted successfully. We will contact you shortly.\n\n' +
        'உங்கள் விண்ணப்பம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது. விரைவில் உங்களை தொடர்பு கொள்வோம்.'
    );

    // Create linked spreadsheet
    var ss = SpreadsheetApp.create('Admission Responses');
    form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

    // -----------------------------------------------------------
    // SECTION I: Student Personal Information
    // -----------------------------------------------------------
    var section1 = form.addSectionHeaderItem();
    section1.setTitle('I. Student Personal Information / மாணவர் தனிப்பட்ட தகவல்கள்');

    // Class
    form.addListItem()
        .setTitle('Class to which admission is sought / எந்த வகுப்பில் சேர விரும்புகிறீர்கள்?')
        .setChoiceValues(CLASS_OPTIONS)
        .setRequired(true);

    // Name
    form.addTextItem()
        .setTitle('Name of Student (in English) / மாணவரின் பெயர் (ஆங்கிலத்தில்)')
        .setHelpText('As given in the Birth Certificate / பிறப்புச் சான்றிதழில் உள்ளபடி')
        .setRequired(true);

    form.addTextItem()
        .setTitle('Name of Student (in Tamil) / மாணவரின் பெயர் (தமிழில்)')
        .setRequired(false);

    // DOB
    form.addDateItem()
        .setTitle('Date of Birth / பிறந்த தேதி')
        .setRequired(true);

    // Gender
    form.addMultipleChoiceItem()
        .setTitle('Gender / பாலினம்')
        .setChoiceValues(['Male / ஆண்', 'Female / பெண்'])
        .setRequired(true);

    // Blood Group
    form.addListItem()
        .setTitle('Blood Group / இரத்த வகை')
        .setChoiceValues(['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-', 'Unknown'])
        .setRequired(true);

    // ID Marks
    form.addTextItem()
        .setTitle('Identification Mark 1 / அங்க அடையாளம் 1');

    form.addTextItem()
        .setTitle('Identification Mark 2 / அங்க அடையாளம் 2');

    // Mother Tongue
    form.addTextItem()
        .setTitle('Mother Tongue / தாய் மொழி')
        .setRequired(true);

    // Religion
    form.addListItem()
        .setTitle('Religion / மதம்')
        .setChoiceValues(['Buddhist', 'Christian', 'Hindu', 'Jain', 'Muslim', 'Sikh', 'Others', 'Not Disclosed'])
        .setRequired(true);

    // Community
    form.addListItem()
        .setTitle('Community / சமூகம்')
        .setChoiceValues(['OC', 'BC', 'MBC', 'DNC', 'SC', 'ST', 'Others'])
        .setRequired(true);

    // Nationality
    form.addTextItem()
        .setTitle('Nationality / தேசியம்')
        .setRequired(true);

    // Previous School
    form.addTextItem()
        .setTitle('School last attended / கடைசியாகப் படித்த பள்ளி');

    form.addTextItem()
        .setTitle('Class last attended / கடைசியாகப் படித்த வகுப்பு');

    // Health
    form.addParagraphTextItem()
        .setTitle('Details of physical disability or health problems / உடல் ஊனம் அல்லது உடல்நலப் பிரச்சனைகள்')
        .setHelpText('Enter "NA" if not applicable / இல்லை என்றால் "NA" என குறிப்பிடவும்');

    // -----------------------------------------------------------
    // SECTION II: Address
    // -----------------------------------------------------------
    form.addPageBreakItem().setTitle('II. Communication Details / தொடர்பு விவரங்கள்');

    form.addTextItem().setTitle('Door No. / Building Name / கதவு எண் / கட்டிடத்தின் பெயர்').setRequired(true);
    form.addTextItem().setTitle('Street Name / தெரு பெயர்').setRequired(true);
    form.addTextItem().setTitle('Area Name / பகுதி பெயர்').setRequired(true);
    form.addTextItem().setTitle('City Name / நகரம் / ஊர் பெயர்').setRequired(true);
    form.addTextItem().setTitle('District / மாவட்டம்').setRequired(true);
    form.addTextItem().setTitle('Pincode / அஞ்சல் குறியீடு').setRequired(true);

    form.addListItem()
        .setTitle('Primary Contact Person / முதன்மை தொடர்பாளர்')
        .setChoiceValues(['Father / தந்தை', 'Mother / தாய்', 'Guardian / பாதுகாவலர்'])
        .setRequired(true);

    // -----------------------------------------------------------
    // SECTION III: Family Details
    // -----------------------------------------------------------
    form.addPageBreakItem().setTitle('III. Family Details / குடும்ப விவரங்கள்');

    // Father
    form.addSectionHeaderItem().setTitle("Father's Details / தந்தையின் விவரங்கள்");

    form.addTextItem().setTitle("Father's Name / தந்தையின் பெயர்").setRequired(true);

    form.addListItem()
        .setTitle("Father's Educational Qualification / தந்தையின் கல்வித் தகுதி")
        .setChoiceValues(['Below SSLC', 'SSLC', 'Higher Secondary', 'Graduate', 'Post Graduate', 'M.Phil', 'Ph.D.', 'Others']);

    form.addListItem()
        .setTitle("Father's Occupation / தந்தையின் தொழில்")
        .setChoiceValues(['Government', 'Private', 'Self-employed', 'Daily Wages', 'Un-employed', 'NA']);

    form.addTextItem().setTitle("Monthly Income / மாத வருமானம்");
    form.addTextItem().setTitle("Mobile No. / அலைபேசி எண்").setRequired(true);
    form.addTextItem().setTitle("Email ID / மின்னஞ்சல்");

    // Mother
    form.addSectionHeaderItem().setTitle("Mother's Details / தாயின் விவரங்கள்");

    form.addTextItem().setTitle("Mother's Name / தாயின் பெயர்").setRequired(true);

    form.addListItem()
        .setTitle("Mother's Educational Qualification / தாயின் கல்வித் தகுதி")
        .setChoiceValues(['Below SSLC', 'SSLC', 'Higher Secondary', 'Graduate', 'Post Graduate', 'M.Phil', 'Ph.D.', 'Others']);

    form.addListItem()
        .setTitle("Mother's Occupation / தாயின் தொழில்")
        .setChoiceValues(['Government', 'Private', 'Self-employed', 'Daily Wages', 'Un-employed', 'NA']);

    form.addTextItem().setTitle("Monthly Income / மாத வருமானம்");
    form.addTextItem().setTitle("Mobile No. / அலைபேசி எண்");
    form.addTextItem().setTitle("Email ID / மின்னஞ்சல்");

    // -----------------------------------------------------------
    // SECTION IV: Documents
    // -----------------------------------------------------------
    form.addPageBreakItem().setTitle('IV. Documents Upload / ஆவணங்கள் பதிவேற்றம்');

    form.addSectionHeaderItem()
        .setTitle('Upload Required Documents / தேவையான ஆவணங்களை பதிவேற்றவும்')
        .setHelpText('Maximum file size: 10 MB each. Supported: PDF, JPG, PNG');

    // NOTE: File upload fields must be added manually in Google Forms UI
    // This is because the addFileUploadItem() API has restrictions

    Logger.log('============================================');
    Logger.log('SUCCESS! Your form has been created.');
    Logger.log('============================================');
    Logger.log('');
    Logger.log('Form URL (for editing): ' + form.getEditUrl());
    Logger.log('Form URL (for parents): ' + form.getPublishedUrl());
    Logger.log('Responses Spreadsheet: ' + ss.getUrl());
    Logger.log('');
    Logger.log('IMPORTANT: You must add File Upload fields manually.');
    Logger.log('See the setup guide for instructions.');
}
