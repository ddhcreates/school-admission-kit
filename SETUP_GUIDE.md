# School Admission Form System
## Complete Setup Guide

---

# Welcome

This guide will help you set up a digital admission form system for your school. You do not need any coding experience. Just follow the steps carefully.

**What this system does:**
- Parents fill a form on their phone
- Their answers are saved in a spreadsheet
- Office staff can verify and print PDF forms

**What you need:**
- A Google account (Gmail or Google Workspace)
- About 1-2 hours of time

---

# PART 1: Create the Form

## Step 1.1: Open Google Apps Script

1. Open your web browser (Chrome is best)
2. Go to this website: **https://script.google.com**
3. Sign in with your Google account
4. Click the blue button: **"New Project"**

![Step 1](You will see a code editor with some text)

## Step 1.2: Prepare the Code

1. You will see some text like this:
   ```
   function myFunction() {
   
   }
   ```
2. **Delete all of it** (Select all with Ctrl+A, then press Delete)
3. Open the file: **`01_create_form.js`**
4. Copy everything from that file (Ctrl+A, then Ctrl+C)
5. Paste it into the code editor (Ctrl+V)

## Step 1.3: Change Your School Details

Find these lines near the top of the code (around line 25):

```javascript
const SCHOOL_NAME = 'YOUR SCHOOL NAME HERE';
const SCHOOL_ADDRESS = 'Your School Address, City - Pincode';
const SCHOOL_PHONE = 'Ph: XXXX-XXXXXX';
```

**Change them to your school's information:**

```javascript
const SCHOOL_NAME = 'ABC Public School';
const SCHOOL_ADDRESS = 'No. 123, Main Road, Chennai - 600001';
const SCHOOL_PHONE = 'Ph: 044-12345678';
```

## Step 1.4: Change Class Options (if needed)

Find these lines (around line 30):

```javascript
const CLASS_OPTIONS = [
  'LKG', 'UKG', 
  'Class I', 'Class II', 'Class III', 'Class IV', 'Class V', 
  'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X',
  'Class XI', 'Class XII'
];
```

**Remove or add classes** as per your school. For example, if you only have up to Class X:

```javascript
const CLASS_OPTIONS = [
  'LKG', 'UKG', 
  'Class I', 'Class II', 'Class III', 'Class IV', 'Class V', 
  'Class VI', 'Class VII', 'Class VIII', 'Class IX', 'Class X'
];
```

## Step 1.5: Save and Run

1. Click **File > Save** or press **Ctrl+S**
2. Give your project a name: "Admission Form"
3. Click the **dropdown** next to "Run" and select: **createAdmissionForm**
4. Click the **Run** button (▶)

## Step 1.6: Grant Permissions

A popup will appear asking for permissions:

1. Click **"Review permissions"**
2. Choose your Google account
3. You may see a warning: "Google hasn't verified this app"
   - Click **"Advanced"**
   - Click **"Go to Admission Form (unsafe)"**
4. Click **"Allow"**

## Step 1.7: Check the Results

1. Click **View > Logs** or press **Ctrl+Enter**
2. You will see three URLs:
   - **Form URL (for editing)** - Use this to make changes
   - **Form URL (for parents)** - Share this with parents
   - **Responses Spreadsheet** - This is where answers are saved
3. Open all three links and save them somewhere safe

---

# PART 2: Add File Upload Fields

The form is created but we need to add file upload fields manually.

## Step 2.1: Open the Form

1. Open the **Form URL (for editing)** from the previous step
2. Scroll to the bottom of the form

## Step 2.2: Add File Uploads

For each document, do the following:

1. Click the **"+"** button to add a question
2. Click the dropdown (it says "Multiple choice") and select **"File upload"**
3. Click **"Continue"** to allow file uploads
4. Enter the title (see list below)
5. Under "Allow specific file types", select: **PDF, Image**
6. Set "Maximum number of files" to: **1**
7. Set "Maximum file size" to: **10 MB**
8. Toggle **"Required"** on

**Add these 7 file upload fields:**

| # | Title (English / Tamil) |
|---|------------------------|
| 1 | Passport Size Photo of Child / குழந்தையின் புகைப்படம் |
| 2 | Birth Certificate of Child / பிறப்புச் சான்றிதழ் |
| 3 | Aadhar Copy of Child / குழந்தையின் ஆதார் நகல் |
| 4 | Community Certificate / சாதிச் சான்றிதழ் |
| 5 | Aadhar Copy of Father / தந்தையின் ஆதார் நகல் |
| 6 | Aadhar Copy of Mother / தாயின் ஆதார் நகல் |
| 7 | Medical Report for Blood Group / இரத்த வகை மருத்துவ அறிக்கை |

---

# PART 3: Set Up Verification Sheet

## Step 3.1: Open the Responses Sheet

1. Open the **Responses Spreadsheet** link from Step 1.7
2. You will see a sheet called "Form Responses 1"

## Step 3.2: Create Verification Tab

1. At the bottom, click the **"+"** button to add a new sheet
2. Name it: **Verification Check**

## Step 3.3: Set Up Columns

In the **Verification Check** sheet, add these headers in Row 1:

| Column | Header |
|--------|--------|
| A | Student Name |
| B | Name (Tamil) |
| C | Date of Birth |
| D | Gender |
| E | Community |
| F | Father's Name |
| G | Father's Mobile |
| H | Mother's Name |
| I | Mother's Mobile |
| J | Status |
| K | Print? |
| L | PDF Link |

## Step 3.4: Create Data Validation for Column A

To select students easily:

1. Click on cell **A2**
2. Go to **Data > Data validation**
3. Under "Criteria", select: **Dropdown (from a range)**
4. Enter the range: `'Form Responses 1'!C2:C`
   (This refers to the Name column)
5. Click **Done**
6. Drag this cell down to copy the dropdown to other rows

## Step 3.5: Create Dropdowns for Status and Print

For **Column J (Status)**:
1. Click on cell J2
2. Data > Data validation
3. Criteria: **Dropdown**
4. Add options: `Pending`, `Verified`, `Rejected`
5. Click Done
6. Drag down to other rows

For **Column K (Print?)**:
1. Click on cell K2
2. Data > Data validation
3. Criteria: **Dropdown**
4. Add options: `Print`, `Printed ✓`
5. Click Done
6. Drag down to other rows

---

# PART 4: Set Up PDF Generator

## Step 4.1: Create a Folder for PDFs

1. Open **Google Drive**: https://drive.google.com
2. Click **"+ New" > Folder**
3. Name it: **Admission PDFs**
4. Open the folder
5. **Copy the folder ID** from the URL:
   - Look at the URL: `https://drive.google.com/drive/folders/`**`XXXXXXXXXXXXXX`**
   - Copy the part after `/folders/` (this is your folder ID)

## Step 4.2: Upload Your School Logo (Optional)

1. Upload your school logo image to Google Drive
2. Right-click on the file and select **"Get link"**
3. The URL looks like: `https://drive.google.com/file/d/`**`YYYYYYYYYYYY`**`/view`
4. Copy the part between `/d/` and `/view` (this is your logo ID)

## Step 4.3: Open the Script Editor

1. Go back to your **Responses Spreadsheet**
2. Click **Extensions > Apps Script**
3. This opens a new code editor

## Step 4.4: Add the PDF Generator Code

1. Delete any existing code
2. Open the file: **`02_pdf_generator.js`**
3. Copy everything and paste it

## Step 4.5: Configure Your Settings

Find these lines near the top (around line 25):

```javascript
const CONFIG = {
  SCHOOL_NAME: 'YOUR SCHOOL NAME HERE',
  SCHOOL_ADDRESS: 'Your School Address, City - Pincode',
  SCHOOL_PHONE: 'Ph: XXXX-XXXXXX',
  PDF_FOLDER_ID: 'PASTE_YOUR_FOLDER_ID_HERE',
  LOGO_FILE_ID: '',
  BRAND_COLOR: '#800020',
  ...
```

**Change these values:**

| Setting | What to enter |
|---------|---------------|
| SCHOOL_NAME | Your school's full name |
| SCHOOL_ADDRESS | Your school's address |
| SCHOOL_PHONE | Your school's phone number |
| PDF_FOLDER_ID | The folder ID from Step 4.1 |
| LOGO_FILE_ID | The logo ID from Step 4.2 (or leave empty: '') |
| BRAND_COLOR | Your school's color (like '#800020' for maroon) |

## Step 4.6: Save and Set Up Trigger

1. Click **File > Save** (Ctrl+S)
2. Click the dropdown next to Run and select: **setupTrigger**
3. Click **Run**
4. Grant permissions when asked (same process as before)

---

# PART 5: Test the System

## Step 5.1: Submit a Test Application

1. Open the **Form URL (for parents)**
2. Fill in all the details with test data
3. Upload some test documents
4. Click **Submit**

## Step 5.2: Check the Responses

1. Open the **Responses Spreadsheet**
2. Go to the **Form Responses 1** sheet
3. You should see your test submission

## Step 5.3: Test the PDF Generator

1. Go to the **Verification Check** sheet
2. In Column A, select the student from dropdown
3. Set Column J to: **Verified**
4. Set Column K to: **Print**
5. Wait a few seconds
6. Column K should change to: **Printed ✓**
7. Column L should show a link to the PDF

## Step 5.4: Check the PDF

1. Click the link in Column L
2. The PDF should open with all the student details

---

# Common Problems and Solutions

## Problem: "I don't see the file upload option"

**Solution:** File uploads are only available when:
- The form collects email addresses
- OR you are using Google Workspace

Go to Form Settings and enable "Collect email addresses".

## Problem: "PDF is not being created"

**Solution:** Check these things:
1. Is Column J exactly "Verified"? (not "verified" or "VERIFIED")
2. Is Column K exactly "Print"? (not "print" or "PRINT")
3. Is the folder ID correct?

To see error messages:
1. Open **Extensions > Apps Script**
2. Click **View > Executions**
3. Look for any red error messages

## Problem: "Column numbers don't match"

If your form has different columns, you need to update the `parseResponseData` function in the PDF generator script. Count your columns starting from 0 (Column A = 0, Column B = 1, etc.)

## Problem: "The form is in English only"

All the field labels already have Tamil translations. If you need other languages, change the text in the form editor.

---

# Daily Operation Guide

## For Office Staff

### When a new application arrives:

1. Open the **Responses Spreadsheet**
2. Go to **Form Responses 1** sheet
3. Check the new row
4. Verify the uploaded documents

### To verify and print:

1. Go to **Verification Check** sheet
2. In Column A, select the student name
3. Check all details
4. Set Column J to **Verified**
5. Set Column K to **Print**
6. Wait for PDF link in Column L
7. Click the link to open and print the PDF

### To reject an application:

1. Set Column J to **Rejected**
2. Contact the parent to explain the issue

---

# Getting Help

If you need help:

1. **Check the Logs:** Extensions > Apps Script > View > Logs
2. **Check Executions:** Extensions > Apps Script > View > Executions
3. **Search online:** Google the exact error message

---

# Files Included in This Kit

| File | Purpose |
|------|---------|
| `01_create_form.js` | Creates the admission form |
| `02_pdf_generator.js` | Generates PDF from responses |
| `SETUP_GUIDE.md` | This setup guide |

---

*Good luck with your digital transformation!*
