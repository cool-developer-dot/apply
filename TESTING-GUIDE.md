# Testing Guide - New Application Fields

## Quick Start Testing

### 1. Start the Server
```bash
npm start
# or
node server.js
```

### 2. Access the Application
- **Main Application Form**: http://localhost:5000
- **Admin Dashboard**: http://localhost:5000/view-data.html

## Test Cases

### Test Case 1: CNIC Validation and Auto-Formatting
1. Navigate to the application form
2. Scroll to the CNIC field
3. Start typing numbers: `3520112345678`
4. **Expected Result**: Automatically formats to `35201-1234567-8`
5. Remove some digits and click outside the field
6. **Expected Result**: Red border with error message "Invalid CNIC format"

### Test Case 2: Conditional Countries Visited Field
1. Scroll to "Out of Country Visits" dropdown
2. Select "No"
3. **Expected Result**: "Countries Visited" field remains hidden
4. Change selection to "Yes"
5. **Expected Result**: "Countries Visited" field appears below with placeholder text
6. Try to submit form without filling it
7. **Expected Result**: Validation error (required field)

### Test Case 3: Complete Application Submission
Fill out the form with these test values:

**Personal Information:**
- First Name: `Ahmed`
- Last Name: `Khan`
- Email: `ahmed.khan@example.com`
- Phone: `+92-300-1234567`
- CNIC: `35201-1234567-8`
- Date of Birth: `1998-05-15`
- Nationality: `Pakistani`
- Number of Siblings: `2`

**Address:**
- Current Address: `123 Main Street, Apartment 4B`
- City: `Islamabad`
- Country: `Pakistan`

**Languages & Travel:**
- Languages Spoken: `English, Urdu, Chinese`
- Out of Country Visits: `Yes`
- Countries Visited: `China, UAE, Malaysia`

**Emergency Contact:**
- Emergency Contact Name: `Fatima Khan`
- Emergency Contact Phone: `+92-321-9876543`

**Education:**
- University: `NUST Islamabad`
- Major: `Computer Science`
- Graduation Year: `2025`
- Program: `Internship Program`

**Documents:**
- Upload a sample PDF resume
- Cover Letter: `I am excited to apply for this position...`

**Terms:**
- Check the terms and conditions box

**Expected Result**: 
- Success modal appears
- Application ID displayed
- Form resets

### Test Case 4: Admin Dashboard View
1. Navigate to http://localhost:5000/view-data.html
2. Find the newly submitted application
3. Click "View" button
4. **Expected Result**: Modal opens with all sections:
   - Personal Information (with CNIC, DOB, Nationality, Siblings)
   - Contact Details (Address, City, Country, Languages)
   - Travel Information (Traveled Abroad, Countries Visited)
   - Emergency Contact (Name, Phone)
   - Education & Program
   - Application Status

### Test Case 5: Form Validation
Test that all fields are required:
1. Leave CNIC empty and submit
2. **Expected Result**: "Please fill in all required fields"
3. Enter invalid CNIC format `123456` and submit
4. **Expected Result**: "Invalid CNIC format"
5. Select "Yes" for traveled abroad but leave countries empty
6. **Expected Result**: Validation error for countries visited

### Test Case 6: Number Input Validation
1. Try to enter `-5` in "Number of Siblings"
2. **Expected Result**: Field should not accept negative numbers (min=0)
3. Enter `0` 
4. **Expected Result**: Accepted
5. Enter `10`
6. **Expected Result**: Accepted

## Visual Inspection Checklist

### Form Layout
- [ ] All fields are properly aligned
- [ ] Labels are clearly visible
- [ ] Required fields marked with asterisk (*)
- [ ] Form hints appear in gray italic text below relevant fields
- [ ] Two-column layout on desktop
- [ ] Single column layout on mobile (responsive)
- [ ] Proper spacing between form rows

### CNIC Field
- [ ] Placeholder shows: "XXXXX-XXXXXXX-X"
- [ ] Helper text appears below: "Format: XXXXX-XXXXXXX-X"
- [ ] Auto-formats as user types
- [ ] Error message appears on invalid input

### Countries Visited Field
- [ ] Hidden by default
- [ ] Appears smoothly when "Yes" is selected
- [ ] Disappears when "No" is selected
- [ ] Clears value when hidden
- [ ] Placeholder text is helpful

### Date of Birth Field
- [ ] Calendar picker appears
- [ ] Date is selectable
- [ ] Format is consistent

### Emergency Contact Section
- [ ] Clearly separated from main contact info
- [ ] Both name and phone fields present
- [ ] Labeled appropriately

## Browser Compatibility Testing

Test in multiple browsers:
- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if available)
- [ ] Mobile browsers (responsive view)

## Database Verification

After submitting a test application:

1. Check MongoDB database:
```javascript
// In MongoDB shell or Compass
db.applications.find().sort({createdAt: -1}).limit(1).pretty()
```

2. Verify all new fields are saved:
- [ ] cnic
- [ ] dateOfBirth
- [ ] nationality
- [ ] numberOfSiblings
- [ ] currentAddress
- [ ] city
- [ ] country
- [ ] languages
- [ ] traveledAbroad
- [ ] countriesVisited (if applicable)
- [ ] emergencyContactName
- [ ] emergencyContactPhone

## API Testing

Test the API endpoint directly:

```bash
# Get all applications
curl http://localhost:5000/api/applications

# Get specific application
curl http://localhost:5000/api/applications/[APPLICATION_ID]
```

## Common Issues & Solutions

### Issue 1: CNIC not formatting
**Solution**: Clear browser cache and reload

### Issue 2: Countries field not showing
**Solution**: Check browser console for JavaScript errors

### Issue 3: Form submission fails
**Solution**: 
1. Check server is running
2. Check MongoDB connection
3. Verify all required fields are filled
4. Check browser console for errors

### Issue 4: Admin dashboard not showing new fields
**Solution**: 
1. Hard refresh (Ctrl+Shift+R)
2. Check if application has the new fields in database

## Performance Testing

1. Fill form multiple times rapidly
2. **Check**: No lag or freezing
3. **Check**: Auto-formatting happens smoothly
4. **Check**: Conditional field shows/hides without delay

## Accessibility Testing

1. Navigate form using Tab key
2. **Check**: All fields are reachable
3. **Check**: Focus indicators are visible
4. **Check**: Labels are associated with inputs
5. **Check**: Helper text is readable by screen readers

## Success Criteria

✅ All 11 new fields are present in the form
✅ CNIC auto-formats correctly
✅ CNIC validation works with proper error messages
✅ Countries Visited field conditionally displays
✅ Form submits successfully with all new fields
✅ Data saves correctly to MongoDB
✅ Admin dashboard displays all new fields organized by category
✅ No console errors in browser
✅ No linter errors in code
✅ Responsive design maintained on mobile
✅ Professional appearance and UX

---

**Note**: If you encounter any issues, check the browser console (F12) and server terminal for error messages.

