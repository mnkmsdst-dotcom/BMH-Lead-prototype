# BMH Thodupuzha Care Lead Tracker

A browser-based workflow prototype for capturing patient leads and routing them to Financial Counselling and follow-up modules.

## Files
- `index.html` — tracker interface and styling.
- `app.js` — lead creation, module updates, browser storage, search, dashboard and CSV export.
- `assets/bmh-logo.jpeg` — BMH logo used in the tracker header/sidebar.

## Start the app
Keep `index.html`, `app.js` and the `assets` folder together, then open `index.html` in a current browser (Chrome or Edge recommended). No package installation or server is needed for this prototype. Use sample data to try the workflow.

## Mobile access
The tracker uses a responsive mobile layout for phones and tablets. Login, navigation, forms, notifications and module tables adapt to narrow screens. The Lead Conversion Matrix remains horizontally scrollable so all monthly columns remain available without widening the page.

## Prototype sign-in
Select a department / role and enter any non-empty username and password. Credentials are intentionally not assigned in this prototype; the password is not stored.

- **OPD Assistants:** Lead Capture
- **Business Office:** Full access to all modules
- **Operations Department:** Full access to all modules
- **Radiology:** Radiology Follow-up
- **Pharmacy:** Pharmacy Follow-up
- **Lab:** Lab Follow-up
- **Financial Counselling:** Financial Counselling module and Central Lead Register
- **Admission Department:** Admission status, ward, bed number, updater and remarks
- **Call Centre:** Elective IP Follow-up staged calls

The selected role is kept in browser session storage until Sign out or the browser tab session ends. This is a UI prototype only and does not provide secure authentication or authorization.

After sign-in, the workspace shows a welcome banner with the BMH logo, signed-in username and selected department / role.

## Language
Use the Language dropdown in the sign-in card or workspace header to switch between English, Malayalam, Tamil and Hindi. The selected language is kept for the browser tab session. The prototype translates the main navigation, login, dashboard, lead capture and module labels.

## Modules
1. **Dashboard:** Filter by date, patient / UHID / billing number / lead ID, department, consultant, payer, counselling status and IPD status. Use the **Analysis by** dropdown to switch between Department-wise, Doctor-wise, Date-wise and Month-wise views. Each view displays a bar chart and a summary table with leads generated, counselling conversions, admissions and conversion rate. The existing daily, consultant and payer summaries remain available. “Converted” means Financial Counselling has set the status to “Counselled - converted”. Export the filtered daily, doctor and payer summaries to CSV. Load fictional demo leads to try the workflow; loading is repeat-safe and does not replace existing leads. Demo records can be removed separately.
2. **Lead Conversion Matrix:** A separate dashboard tab for funnel-wise monthly conversion analysis. Select a funnel and matrix year to see OP footfall, leads generated, conversion counts by month, overall conversion percentage, same-month conversion percentage, lost leads and open leads. OP footfall is entered manually in the table and saved per funnel / year / month.
3. **Lead Capture:** Record the 10-digit UHID in the format `0000XXXXXX` (the final six digits change), patient name, age, sex, billing number, required contact number, OPD department, referring doctor, assistant, funnel (IP Advised, MRI, CT, USG, Pharmacy or Lab), required Advised For procedure / treatment, required planned date, optional prescription photograph evidence and initial hand-off remarks. Filter recent leads by date, patient / UHID / billing number / lead ID, department, consultant, payer, counselling status and IPD status. Generating a lead makes it visible in the routed module and central register.
4. **Financial Counselling:** Monitor the OP coordinator handoff, confirm patient arrival, record payer and estimate details, and update counselling status and remarks. The financial counsellor updates the handoff status.
5. **Follow-up:** A single dropdown contains Admission Department, Elective IP Follow-up, Radiology Follow-up, Pharmacy Follow-up and Lab Follow-up.
   - **Admission Department:** Counselling-converted IP Advised leads appear here. The Admission Department updates the final admission status, selects the ward, records the bed number, updater name and remarks. Ward and bed number are required when the status is “Admitted”.
   - **Elective IP Follow-up:** IP Advised leads receive three staged follow-ups: within 24 hours, within 3 days and within 5 days. The next stage unlocks only after the previous stage is completed with remarks. Final patient status unlocks after the 3rd follow-up is completed with remarks.
   - **Radiology Follow-up:** MRI, USG and CT leads are routed here for contact, scheduling and follow-up status updates.
   - **Pharmacy Follow-up:** Pharmacy leads are routed here for drug advice and follow-up updates.
   - **Lab Follow-up:** Lab leads are routed here for test advice and follow-up updates.
6. **Call Centre:** Dedicated Elective IP follow-up module for IP Advised leads. The Call Centre completes the 24-hour, 3-day and 5-day staged follow-ups, with remarks required to unlock the next stage and final patient status.
7. **Lead Register:** Filter and search the combined workflow by date, department, consultant, payer, counselling status and admission status. The register uses the supplied Excel headings: SL No, MONTH, UHID, NAME, Unnamed: 4, OP VISITED DATE, DOCTOR, DEPARTMENT, ADVISED FOR, Unnamed: 9, CASE, PAY, FINANCIAL COUNSELLING, COUNSELLED AMOUNT, ADVANCE AMNT, COUNSELLING DONE BY, NEXT FOLLOW UP DATE, FOLLOW UP CALLS REMARKS, ADMITTED DATE, CONVERSION STATUS and MOB NO. The CSV export uses the same headings and filtered records. Unsupported fields remain blank rather than being estimated.

## Module analysis
Every operational module includes an **Analysis by** dropdown with a bar chart and summary table. The analysis uses the module's active filters:
- **Lead Capture:** Department, Doctor, Funnel, Age, Sex, Billing Number, Date or Month.
- **Financial Counselling:** Counselling status, Payer, Arrival, Coordinator handoff, Department, Doctor, Date or Month.
- **Admission Department:** Admission status, Counselling status, Payer, Department, Doctor, Date or Month.
- **Elective IP Follow-up:** 1st, 2nd or 3rd follow-up status, Final status, Department, Doctor, Date or Month.
- **Call Centre:** 1st, 2nd or 3rd follow-up status, Final status, Department, Doctor, Date or Month.
- **Radiology / Pharmacy / Lab:** Follow-up status, Department, Doctor, Date or Month.
- **Lead Register:** Department, Doctor, Funnel, Counselling status, Admission status, Payer, Date or Month.

The summary table shows lead count, counselling conversions, admissions and completed outcomes for the selected grouping.

## Lead notifications
When an OPD lead is captured, a notification is saved for:
- Financial Counselling
- Business Office / Operations Department (Lead Register)
- Admission Department
- The funnel-specific department: Call Centre for IP Advised, Radiology for MRI / CT / USG, Pharmacy for Pharmacy, and Lab for Lab

The notification popup includes patient name, UHID, age, sex, billing number, contact, department, doctor, funnel and planned date. The topbar bell opens the latest notification for the signed-in role. Notifications are synchronized between browser tabs using the same browser origin.

## Remarks and follow-up editing
Operational module tables use a single file-view icon for remarks and follow-up editing. Click the icon to open the corresponding editor dialog, update the fields, and save. Financial Counselling, Elective IP Follow-up, Call Centre, Radiology, Pharmacy and Lab all use this compact editor.

## Patient deletion
Business Office, Financial Counselling and Operations Department can delete a patient from the Financial Counselling remarks dialog or the Central Lead Register. Deletion requires confirmation and permanently removes the lead and all associated updates from the current browser.

Global tracker counters show total leads, pipeline leads not yet converted, leads awaiting counselling, completed counselling outcomes and admitted patients. Pipeline includes every lead whose counselling status is not “Counselled - converted”. Dashboard charts and doctor summaries use the dashboard's selected creation-date range. Data updates are saved in the browser and synchronized between tabs using the same browser storage.

## Prototype limitations and privacy
Data is stored only in this browser's `localStorage`; it is not shared between computers, browsers or users. This is not connected to a hospital information system, EMR, billing or admission database. Prototype sign-in only controls which modules are shown in the current tab; it has no secure authentication, server-side authorization, audit trail, central backup or server-side validation.

**Do not enter real patient-identifiable information.** Before live use, obtain hospital IT, information-security, privacy and management approval. Production deployment needs authenticated role permissions, audit logs, encrypted transport and storage, central backups, retention rules and access controls.

## Suggested production access
- Lead Capture: create leads and view status.
- Financial Counselling: view patient hand-offs and update arrival, counselling member name, payer, estimate, outcome and remarks.
- Business Office / Admin: view and reconcile the register and reports.

For reconciliation, compare IPD recommendation records, tracker leads, counselling updates and verified admission records. Do not treat a lead as converted until admission has been verified against the hospital's admission record.
