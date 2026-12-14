(function () {
  "use strict";

  const STORAGE_KEY = "opd-ipd-lead-tracker-v1";
  const NOTIFICATION_KEY = "opd-ipd-notifications-v1";
  const NOTIFICATION_SEEN_KEY = "opd-ipd-notification-seen-v1";
  const MATRIX_FOOTFALL_KEY = "opd-ipd-matrix-footfall-v1";
  const SESSION_KEY = "opd-ipd-prototype-session-v1";
  const LANGUAGE_KEY = "opd-ipd-language-v1";
  const TRANSLATIONS = {
    ml: {
      "BMH Thodupuzha Care Lead Tracker": "BMH തൊടുപുഴ കെയർ ലീഡ് ട്രാക്കർ",
      "Lead hand-off • Financial counselling • Admission follow-up": "ലീഡ് കൈമാറ്റം • ഫിനാൻഷ്യൽ കൗൺസിലിംഗ് • അഡ്മിഷൻ ഫോളോ-അപ്പ്",
      "Select your department and sign in to the prototype workspace.": "നിങ്ങളുടെ വിഭാഗം തിരഞ്ഞെടുത്ത് പ്രോട്ടോടൈപ്പ് വർക്ക്‌സ്പേസിൽ സൈൻ ഇൻ ചെയ്യുക.",
      "Department / role *": "വകുപ്പ് / റോൾ *",
      "Select role": "റോൾ തിരഞ്ഞെടുക്കുക",
      "OPD Assistants": "OPD അസിസ്റ്റന്റുകൾ",
      "Business Office": "ബിസിനസ് ഓഫീസ",
      "Operations Department": "ഓപ്പറേഷൻസ് ഡിപ്പാർട്ട്മെന്റ്",
      "Radiology": "റേഡിയോളജി",
      "Pharmacy": "ഫാർമസി",
      "Lab": "ലാബ്",
      "Financial Counselling": "ഫിനാൻഷ്യൽ കൗൺസിലിംഗ്",
      "Admission Department": "അഡ്മിഷൻ ഡിപ്പാർട്ട്മെന്റ്",
      "New lead captured": "പുതിയ ലീഡ് ക്യാപ്ചർ ചെയ്തു",
      "Patient": "രോഗി",
      "UHID": "UHID",
      "Age / Sex": "പ്രായം / ലിംഗം",
      "Billing number": "ബില്ലിംഗ് നമ്പർ",
      "Contact": "ഫോൺ",
      "Department": "വിഭാഗം",
      "Doctor": "ഡോക്ടർ",
      "Funnel": "ഫണൽ",
      "Planned date": "ആസൂത്രിത തീയതി",
      "Not recorded": "രേഖപ്പെടുത്തിയിട്ടില്ല",
      "Admission status *": "അഡ്മിഷൻ സ്റ്റാറ്റസ് *",
      "Ward": "വാർഡ്",
      "Bed number": "ബെഡ് നമ്പർ",
      "Select ward": "വാർഡ് തിരഞ്ഞെടുക്കുക",
      "Admission Department member *": "അഡ്മിഷൻ ഡിപ്പാർട്ട്മെന്റ് അംഗം *",
      "Name of updater": "അപ്ഡേറ്റ് ചെയ്ത വ്യക്തിയുടെ പേര്",
      "Admission details": "അഡ്മിഷൻ വിവരങ്ങൾ",
      "Save admission status": "അഡ്മിഷൻ സ്റ്റാറ്റസ് സംരക്ഷിക്കുക",
      "Ward / bed": "വാർഡ് / ബെഡ്",
      "Ward not selected": "വാർഡ് തിരഞ്ഞെടുത്തിട്ടില്ല",
      "Bed not recorded": "ബെഡ് രേഖപ്പെടുത്തിയിട്ടില്ല",
      "View / edit admission status": "അഡ്മിഷൻ സ്റ്റാറ്റസ് കാണുക / എഡിറ്റുചെയ്യുക",
      "Counselling-converted IP Advised leads appear here. Update the admission status, select the ward, record the bed number and updater.": "കൗൺസിലിംഗ് Converted ആയ IP Advised ലീഡുകൾ ഇവിടെ കാണുന്നു. അഡ്മിഷൻ സ്റ്റാറ്റസ് അപ്ഡേറ്റ് ചെയ്യുക, വാർഡ് തിരഞ്ഞെടുക്കുക, ബെഡ് നമ്പർ, അപ്ഡേറ്റർ എന്നിവ രേഖപ്പെടുത്തുക.",
      "No counselling-converted leads are awaiting admission.": "അഡ്മിഷൻ കാത്തിരിക്കുന്ന കൗൺസിലിംഗ് Converted ലീഡുകളൊന്നുമില്ല.",
      "Call Centre": "കാൾ സെന്റർ",
      "Username *": "യൂസർനെയിം *",
      "Password *": "പാസ്വേഡ് *",
      "Sign in": "സൈൻ ഇൻ",
      "Prototype login: credentials are not assigned. Enter any non-empty username and password. No password is stored.": "പ്രോട്ടോടൈപ്പ് ലോഗിൻ: ക്രെഡൻഷ്യലുകൾ നിർദ്ദിഷ്ടമല്ല. ഏതെങ്കിലും യൂസർനെയിമും പാസ്വേഡും നൽകുക. പാസ്വേഡ് സംഭരിക്കില്ല.",
      "Language": "ഭാഷ",
      "Dashboard": "ഡാഷ്ബോർഡ്",
      "Lead Conversion Matrix": "ലീഡ് കൺവർഷൻ മാട്രിക്സ്",
      "Monthly lead conversion by funnel. Enter OP footfall manually for each month; conversion counts update from captured leads.": "ഫണൽ അനുസരിച്ചുള്ള മാസിക ലീഡ് കൺവർഷൻ. ഓരോ മാസത്തിനും OP ഫൂട്ട്ഫോൾ മാന്യ്വലി നൽകുക; ക്യാപ്ചർ ചെയ്ത ലീഡുകളിൽ നിന്ന് കൺവർഷൻ എണ്ണം അപ്ഡേറ്റ് ചെയ്യും.",
      "Funnel": "ഫണൽ",
      "Matrix year": "മാട്രിക്സ് വർഷം",
      "All funnels": "എല്ലാ ഫണലുകളും",
      "MONTH": "മാസം",
      "OP CONSULTS": "OP കൺസൾട്ടുകൾ",
      "LEADS GENERATED": "സൃഷ്ടിച്ച ലീഡുകൾ",
      "OVERALL CONVERSION %": "മൊത്തം കൺവർഷൻ %",
      "SAME MONTH CONV % OVERALL": "അതേ മാസ കൺവർഷൻ %",
      "LOST LEADS": "നഷ്‌ടമായ ലീഡുകൾ",
      "OPEN LEADS": "ഓപ്പൺ ലീഡുകൾ",
      "TOTAL": "ആകെ",
      "Lead Capture": "ലീഡ് ക്യാപ്ചർ",
      "Follow-up": "ഫോളോ-അപ്പ്",
      "Elective IP Follow-up": "Elective IP ഫോളോ-അപ്പ്",
      "Radiology Follow-up": "റേഡിയോളജി ഫോളോ-അപ്പ്",
      "Pharmacy Follow-up": "ഫാർമസി ഫോളോ-അപ്പ്",
      "Lab Follow-up": "ലാബ് ഫോളോ-അപ്പ്",
      "Lead Register": "ലീഡ് രജിസ്റ്റർ",
      "Sign out": "സൈൻ ഔട്ട്",
      "Prototype workspace": "പ്രോട്ടോടൈപ്പ് വർക്ക്‌സ്പേസ്",
      "Welcome,": "സ്വാഗതം,",
      "Welcome": "സ്വാഗതം",
      "Prototype": "പ്രോട്ടോടൈപ്പ്",
      "This version stores data in this browser only. Use dummy data for testing. Do not enter real patient-identifiable information until the hospital approves access controls, hosting, backups and privacy safeguards.": "ഈ പതിപ്പ് ഈ ബ്രൗസറിൽ മാത്രം ഡാറ്റ സംഭരിക്കുന്നു. ടെസ്റ്റിംഗിനായി ഡമ്മി ഡാറ്റ ഉപയോഗിക്കുക. ആശുപത്രി അനുമതിക്കുന്നതുവരെ യഥാർത്ഥ രോഗ വിവരങ്ങൾ നൽകരുത്.",
      "1. OPD capture": "1. OPD ക്യാപ്ചർ",
      "Assistant photographs the OPD sheet and enters the lead.": "അസിസ്റ്റന്റ് OPD ഷീറ്റ് ഫോട്ടോ എടുത്ത് ലീഡ് രേഖപ്പെടുത്തുന്നു.",
      "2. Route": "2. റൂട്ട്",
      "The funnel sends the lead to the right department.": "ഫണൽ ലീഡിനെ ശരിയായ വിഭാഗത്തിലേക്ക് അയയ്ക്കുന്നു.",
      "3. Follow-up": "3. ഫോളോ-അപ്പ്",
      "The routed department updates its follow-up.": "റൂട്ടുചെയ്ത വിഭാഗം ഫോളോ-അപ്പ് അപ്ഡേറ്റ് ചെയ്യുന്നു.",
      "4. Financial counselling": "4. ഫിനാൻഷ്യൽ കൗൺസിലിംഗ്",
      "OP coordinator hands over the patient; counsellor updates status.": "OP കോർഡിനേറ്റർ രോഗിയെ കൈമാറുന്നു; കൗൺസിലർ സ്റ്റാറ്റസ് അപ്ഡേറ്റ് ചെയ്യുന്നു.",
      "5. Admission": "5. അഡ്മിഷൻ",
      "Admission Department records the final status.": "അഡ്മിഷൻ ഡിപ്പാർട്ട്മെന്റ് അവസാന സ്റ്റാറ്റസ് രേഖപ്പെടുത്തുന്നു.",
      "Admission Department records the final status, ward and bed.": "അഡ്മിഷൻ ഡിപ്പാർട്ട്മെന്റ് അവസാന സ്റ്റാറ്റസ്, വാർഡ്, ബെഡ് എന്നിവ രേഖപ്പെടുത്തുന്നു.",
      "Total leads": "ആകെ ലീഡുകൾ",
      "Pipeline (not converted)": "പൈപ്പ്ലൈൻ (പരിവർത്തനം ചെയ്തിട്ടില്ല)",
      "Awaiting counselling": "കൗൺസിലിംഗ് കാത്തിരിക്കുന്നു",
      "Counselling completed": "കൗൺസിലിംഗ് പൂർത്തിയായി",
      "Admitted": "അഡ്മിറ്റ് ചെയ്തു",
      "Lead performance dashboard": "ലീഡ് പ്രകടന ഡാഷ്ബോർഡ്",
      "Daily IPD leads and consultant doctor performance. Converted leads are those marked “Counselled - converted” by Financial Counselling.": "ദൈനംദിന IPD ലീഡുകളും കൺസൽട്ടന്റ് ഡോക്ടർ പ്രകടനവും. ഫിനാൻഷ്യൽ കൗൺസിലിംഗ് “Counselled - converted” എന്ന് Mark ചെയ്ത ലീഡുകൾ Converted ആണ്.",
      "Created from": "സൃഷ്ടിച്ചത് തുടങ്ങിയത്",
      "Created to": "സൃഷ്ടിച്ചത് വരെ",
      "Clear filters": "ഫിൽട്ടറുകൾ മായ്ക്കുക",
      "Load demo data": "ഡെമോ ഡാറ്റ ലോഡ് ചെയ്യുക",
      "Remove demo data": "ഡെമോ ഡാറ്റ हटിക്കുക",
      "Export dashboard CSV": "ഡാഷ്ബോർഡ് CSV എക്സ്പോർട്ട്",
      "Search": "തിരയുക",
      "Department": "വിഭാഗം",
      "Consultant doctor": "കൺസൽട്ടന്റ് ഡോക്ടർ",
      "Payer type": "പേയർ തരം",
      "Counselling status": "കൗൺസിലിംഗ് സ്റ്റാറ്റസ്",
      "IPD admission status": "IPD അഡ്മിഷൻ സ്റ്റാറ്റസ്",
      "All departments": "എല്ലാ വിഭാഗങ്ങളും",
      "All consultants": "എല്ലാ കൺസൽട്ടന്റുമാർ",
      "All payer types": "എല്ലാ പേയർ തരങ്ങളും",
      "All counselling statuses": "എല്ലാ കൗൺസിലിംഗ് സ്റ്റാറ്റസുകളും",
      "All IPD statuses": "എല്ലാ IPD സ്റ്റാറ്റസുകളും",
      "IPD leads generated": "സൃഷ്ടിച്ച IPD ലീഡുകൾ",
      "Leads converted by counselling": "കൗൺസിലിംഗ് വഴി Converted ആയ ലീഡുകൾ",
      "Lead analysis": "ലീഡ് വിശകലനം",
      "Choose a view to compare generated leads, counselling conversions and admissions.": "ലീഡുകൾ, Converted, അഡ്മിഷൻ എന്നിവ താരതമ്യപ്പെടുത്താൻ ഒരു കാഴ്ച തിരഞ്ഞെടുക്കുക.",
      "Analysis by": "വിശകലനം",
      "Department-wise": "വിഭാഗം അനുസരിച്ച്",
      "Doctor-wise": "ഡോക്ടർ അനുസരിച്ച്",
      "Date-wise": "തീയതി അനുസരിച്ച്",
      "Month-wise": "മാസം അനുസരിച്ച്",
      "IPD leads per day": "ദിനസരി IPD ലീഡുകൾ",
      "Counts are based on the date each lead was created.": "എല്ലാ ലീഡും സൃഷ്ടിച്ച തീയതി അടിസ്ഥാനമാക്കി കണക്കാക്കുന്നു.",
      "Consultant doctor performance": "കൺസൽട്ടന്റ് ഡോക്ടർ പ്രകടനം",
      "Lead counts and conversion rate by consultant / referring doctor and OPD department.": "കൺസൽട്ടന്റ് / റഫറിംഗ് ഡോക്ടറും OPD വിഭാഗവും അനുസരിച്ചുള്ള ലീഡ് കണക്കും Conversion Rate ഉം.",
      "Payer and approximate amount summary": "പേയർ, ഏകദേശ തുക സംഗ്രഹം",
      "Financial counselling estimates grouped by payer type for the selected date range.": "തിരഞ്ഞെടുത്ത തീയതി പരിധിയിലെ പേയർ തരം അനുസരിച്ചുള്ള കൗൺസിലിംഗ് ഏകദേശ തുക.",
      "Generate a new lead": "പുതിയ ലീഡ് സൃഷ്ടിക്കുക",
      "Capture the patient lead and route it to the appropriate follow-up module.": "രോഗി ലീഡ് രേഖപ്പെടുത്തുകയും ശരിയായ ഫോളോ-അപ്പ് മൊഡ്യൂളിലേക്ക് റൂട്ട് ചെയ്യുകയും ചെയ്യുക.",
      "UHID *": "UHID *",
      "Patient name *": "രോഗിയുടെ പേര് *",
      "Age *": "പ്രായം *",
      "Sex *": "ലിംഗം *",
      "Billing number *": "ബില്ലിംഗ് നമ്പർ *",
      "Token number *": "ടോക്കൺ നമ്പർ *",
      "Contact number *": "ഫോൺ നമ്പർ *",
      "OPD department *": "OPD വിഭാഗം *",
      "Referring doctor *": "റഫറിംഗ് ഡോക്ടർ *",
      "OPD assistant *": "OPD അസിസ്റ്റന്റ് *",
      "Tracking desk member *": "ട്രാക്കിംഗ് ഡെസ്ക് അംഗം *",
      "Funnel *": "ഫണൽ *",
      "Advised For *": "അഡ്വൈസ്ഡ് ഫോർ *",
      "Procedure / treatment advised": "നിർദ്ദേശിച്ച പ്രോസീജർ / ചികിത്സ",
      "Planned date *": "ആസൂത്രിത തീയതി *",
      "Patient prescription photograph (evidence document)": "രോഗിയുടെ പ്രിസ്ക്രിപ്ഷൻ ഫോട്ടോ (സാക്ഷ്യ രേഖ)",
      "Initial remarks / hand-off notes": "ആദ്യ കുറിപ്പുകൾ / കൈമാറ്റ കുറിപ്പുകൾ",
      "Generate lead & route to follow-up": "ലീഡ് സൃഷ്ടിച്ച് ഫോളോ-അപ്പിലേക്ക് റൂട്ട് ചെയ്യുക",
      "Clear form": "ഫോം മായ്ക്കുക",
      "Recently generated leads": "സമീപത്തിൽ സൃഷ്ടിച്ച ലീഡുകൾ",
      "Captured leads are routed to the module matching their funnel.": "ക്യാപ്ചർ ചെയ്ത ലീഡുകൾ ഫണൽ അനുസരിച്ച് മൊഡ്യൂളിലേക്ക് റൂട്ട് ചെയ്യപ്പെടുന്നു.",
      "Financial Counselling module": "ഫിനാൻഷ്യൽ കൗൺസിലിംഗ് മൊഡ്യൂൾ",
      "Admission Department module": "അഡ്മിഷൻ ഡിപ്പാർട്ട്മെന്റ് മൊഡ്യൂൾ",
      "Elective IP Follow-up module": "Elective IP ഫോളോ-അപ്പ് മൊഡ്യൂൾ",
      "Radiology follow-up module": "റേഡിയോളജി ഫോളോ-അപ്പ് മൊഡ്യൂൾ",
      "Pharmacy follow-up module": "ഫാർമസി ഫോളോ-അപ്പ് മൊഡ്യൂൾ",
      "Lab follow-up module": "ലാബ് ഫോളോ-അപ്പ് മൊഡ്യൂൾ",
      "Central lead register": "മധ്യ ലീഡ് രജിസ്റ്റർ",
      "Export CSV": "CSV എക്സ്പോർട്ട്",
      "Print": "പ്രിന്റ്",
      "Select department": "വിഭാഗം തിരഞ്ഞെടുക്കുക",
      "Select consultant": "കൺസൽട്ടന്റ് തിരഞ്ഞെടുക്കുക",
      "Select department first": "ആദ്യം വിഭാഗം തിരഞ്ഞെടുക്കുക",
      "Select funnel": "ഫണൽ തിരഞ്ഞെടുക്കുക",
      "Routine": "സാധാരണ",
      "Urgent": "അടിയന്തിര",
      "Immediate clinical review": "ഉടനടി ക്ലിനിക്കൽ റിവ്യൂ",
      "IP Advised": "IP നിർദ്ദേശിച്ചു",
      "MRI": "MRI",
      "CT": "CT",
      "USG": "USG",
      "Awaiting patient": "രോഗിക്കായി കാത്തിരിക്കുന്നു",
      "Arrived - counselling pending": "വന്നിട്ടുണ്ട് - കൗൺസിലിംഗ് കാത്തിരിക്കുന്നു",
      "Counselling in progress": "കൗൺസിലിംഗ് പുരോഗമിക്കുന്നു",
      "Counselled - converted": "കൗൺസിലിംഗ് - Converted",
      "Counselled - not converted": "കൗൺസിലിംഗ് - Converted അല്ല",
      "Deferred": "മുൻപ്രയോഗം മാറ്റി",
      "Not reviewed": "റിവ്യൂ ചെയ്തിട്ടില്ല",
      "Follow-up required": "ഫോളോ-അപ്പ് ആവശ്യമാണ്",
      "Not admitted": "അഡ്മിറ്റ് ചെയ്തിട്ടില്ല"
    },
    ta: {
      "BMH Thodupuzha Care Lead Tracker": "BMH தொடுபுழா கேர் லீட் ட்ராக்கர்",
      "Lead hand-off • Financial counselling • Admission follow-up": "லீட் கைமாற்றம் • நிதி ஆலோசனை • அனுமதி தொடர்பார்வை",
      "Select your department and sign in to the prototype workspace.": "உங்கள் துறையைத் தேர்ந்து மாதிரி பணியிடத்தில் உள்நுழைக.",
      "Department / role *": "துறை / பங்கு *",
      "Select role": "பங்கைத் தேர்ந்தெடுக்கவும்",
      "OPD Assistants": "OPD உதவியாளர்கள்",
      "Business Office": "பிசினஸ் ஆஃபிஸ்",
      "Operations Department": "செயல்பாட்டு துறை",
      "Radiology": "கதிரியக்கம்",
      "Pharmacy": "மருந்தகம்",
      "Lab": "ஆய்வகம்",
      "Financial Counselling": "நிதி ஆலோசனை",
      "Admission Department": "அனுமதி துறை",
      "New lead captured": "புதிய லீட் பதிவு செய்யப்பட்டது",
      "Patient": "நோயாளர்",
      "UHID": "UHID",
      "Age / Sex": "வயது / பாலினம்",
      "Billing number": "பில்லிங் எண்",
      "Contact": "தொடர்பு",
      "Department": "துறை",
      "Doctor": "மருத்துவர்",
      "Funnel": "புனல்",
      "Planned date": "திட்டமிட்ட தேதி",
      "Not recorded": "பதிவு செய்யப்படவில்லை",
      "Admission status *": "அனுமதி நிலை *",
      "Ward": "வார்ட்",
      "Bed number": "படுக்கை எண்",
      "Select ward": "வார்டைத் தேர்ந்தெடுக்கவும்",
      "Admission Department member *": "அனுமதி துறை உறுப்பினர் *",
      "Name of updater": "புதுப்பித்தவர் பெயர்",
      "Admission details": "அனுமதி விவரங்கள்",
      "Save admission status": "அனுமதி நிலையைச் சேமி",
      "Ward / bed": "வார்ட் / படுக்கை",
      "Ward not selected": "வார்ட் தேர்ந்தெடுக்கப்படவில்லை",
      "Bed not recorded": "படுக்கை பதிவு செய்யப்படவில்லை",
      "View / edit admission status": "அனுமதி நிலையைப் பார்த்து திருத்து",
      "Counselling-converted IP Advised leads appear here. Update the admission status, select the ward, record the bed number and updater.": "ஆலோசனை Converted IP Advised லீட்கள் இங்கே காணப்படும். அனுமதி நிலையை புதுப்பித்து, வார்டைத் தேர்ந்து, படுக்கை எண் மற்றும் புதுப்பித்தவரை பதிவு செய்யவும்.",
      "No counselling-converted leads are awaiting admission.": "அனுமதிக்காக காத்திருக்கும் ஆலோசனை Converted லீட்கள் இல்லை.",
      "Call Centre": "கால் சென்டர்",
      "Username *": "பயனர்பெயர் *",
      "Password *": "கடவுச்சொல் *",
      "Sign in": "உள்நுழை",
      "Prototype login: credentials are not assigned. Enter any non-empty username and password. No password is stored.": "மாதிரி உள்நுழைவு: சான்றுகள் ஒதுக்கப்படவில்லை. எந்தவொரு பயனர்பெயர் மற்றும் கடவுச்சொல்லையும் உள்ளிடவும். கடவுச்சொல் சேமிக்கப்படாது.",
      "Language": "மொழி",
      "Dashboard": "டாஷ்போர்டு",
      "Lead Conversion Matrix": "லீட் மாற்ற மேட்ரிக்ஸ்",
      "Monthly lead conversion by funnel. Enter OP footfall manually for each month; conversion counts update from captured leads.": "புனல் வாரியாக மாதாந்திர லீட் மாற்றம். ஒவ்வொரு மாதத்திற்கும் OP வருகையை கைமுறையாக உள்ளிடவும்; பதிவு செய்யப்பட்ட லீட்களிலிருந்து மாற்ற எண்ணிக்கை புதுப்பிக்கப்படும்.",
      "Funnel": "புனல்",
      "Matrix year": "மேட்ரிக்ஸ் ஆண்டு",
      "All funnels": "அனைத்து புனல்கள்",
      "MONTH": "மாதம்",
      "OP CONSULTS": "OP ஆலோசனைகள்",
      "LEADS GENERATED": "உருவாக்கப்பட்ட லீட்கள்",
      "OVERALL CONVERSION %": "மொத்த மாற்றம் %",
      "SAME MONTH CONV % OVERALL": "அதே மாத மாற்றம் %",
      "LOST LEADS": "இழந்த லீட்கள்",
      "OPEN LEADS": "திறந்த லீட்கள்",
      "TOTAL": "மொத்தம்",
      "Lead Capture": "லீட் பதிவு",
      "Follow-up": "தொடர்பார்வை",
      "Elective IP Follow-up": "Elective IP தொடர்பார்வை",
      "Radiology Follow-up": "கதிரியக்கம் தொடர்பார்வை",
      "Pharmacy Follow-up": "மருந்தகம் தொடர்பார்வை",
      "Lab Follow-up": "ஆய்வகம் தொடர்பார்வை",
      "Lead Register": "லீட் பதிவு பட்டியல்",
      "Sign out": "வெளியேறு",
      "Prototype workspace": "மாதிரி பணியிடம்",
      "Welcome,": "வரவேற்கிறோம்,",
      "Welcome": "வரவேற்கிறோம்",
      "Prototype": "மாதிரி",
      "This version stores data in this browser only. Use dummy data for testing. Do not enter real patient-identifiable information until the hospital approves access controls, hosting, backups and privacy safeguards.": "இந்த பதிப்பு இந்த உலாவியில் மட்டுமே தரவைச் சேமிக்கிறது. சோதனைக்கு போலி தரவைப் பயன்படுத்தவும். மருத்துவமனை அனுமதிக்கும் வரை உண்மையான நோயாளர் தகவலை உள்ளிட வேண்டாம்.",
      "1. OPD capture": "1. OPD பதிவு",
      "Assistant photographs the OPD sheet and enters the lead.": "உதவியாளர் OPD தாளைப் படம் எடுத்து லீட்டை உள்ளிடுகிறார்.",
      "2. Route": "2. வழிகாட்டல்",
      "The funnel sends the lead to the right department.": "புனல் லீட்டை சரியான துறைக்கு அனுப்புகிறது.",
      "3. Follow-up": "3. தொடர்பார்வை",
      "The routed department updates its follow-up.": "வழிகாட்டப்பட்ட துறை தொடர்பார்வையை புதுப்பிக்கிறது.",
      "4. Financial counselling": "4. நிதி ஆலோசனை",
      "OP coordinator hands over the patient; counsellor updates status.": "OP ஒருங்கிணைப்பாளர் நோயாளியை ஒப்படைக்கிறார்; ஆலோசகர் நிலையை புதுப்பிக்கிறார்.",
      "5. Admission": "5. அனுமதி",
      "Admission Department records the final status.": "அனுமதி துறை இறுதி நிலையை பதிவு செய்கிறது.",
      "Admission Department records the final status, ward and bed.": "அனுமதி துறை இறுதி நிலை, வார்ட் மற்றும் படுக்கையை பதிவு செய்கிறது.",
      "Total leads": "மொத்த லீட்கள்",
      "Pipeline (not converted)": "பைப்லைன் (மாற்றப்படவில்லை)",
      "Awaiting counselling": "ஆலோசனைக்காக காத்திருக்கிறது",
      "Counselling completed": "ஆலோசனை முடிந்தது",
      "Admitted": "அனுமதிக்கப்பட்டது",
      "Lead performance dashboard": "லீட் செயல்திறன் டாஷ்போர்டு",
      "Daily IPD leads and consultant doctor performance. Converted leads are those marked “Counselled - converted” by Financial Counselling.": "தினசரி IPD லீட்கள் மற்றும் மருத்துவர் செயல்திறன். நிதி ஆலோசனை “Counselled - converted” என்று குறித்த லீட்கள் Converted ஆகும்.",
      "Created from": "உருவாக்கப்பட்ட தேதி முதல்",
      "Created to": "உருவாக்கப்பட்ட தேதி வரை",
      "Clear filters": "வடிகட்டிகளை அழி",
      "Load demo data": "டெமோ தரவை ஏற்று",
      "Remove demo data": "டெமோ தரவை நீக்கு",
      "Export dashboard CSV": "டாஷ்போர்டு CSV ஏற்றுமதி",
      "Search": "தேடு",
      "Department": "துறை",
      "Consultant doctor": "ஆலோசகர் மருத்துவர்",
      "Payer type": "செலுத்துநர் வகை",
      "Counselling status": "ஆலோசனை நிலை",
      "IPD admission status": "IPD அனுமதி நிலை",
      "All departments": "அனைத்து துறைகள்",
      "All consultants": "அனைத்து ஆலோசகர்கள்",
      "All payer types": "அனைத்து செலுத்துநர் வகைகள்",
      "All counselling statuses": "அனைத்து ஆலோசனை நிலைகள்",
      "All IPD statuses": "அனைத்து IPD நிலைகள்",
      "IPD leads generated": "உருவாக்கப்பட்ட IPD லீட்கள்",
      "Leads converted by counselling": "ஆலோசனை மூலம் Converted லீட்கள்",
      "Lead analysis": "லீட் பகுப்பாய்வு",
      "Choose a view to compare generated leads, counselling conversions and admissions.": "லீட்கள், Converted மற்றும் அனுமதிகளை ஒப்பிட ஒரு காட்சியைத் தேர்ந்தெடுக்கவும்.",
      "Analysis by": "பகுப்பாய்வு",
      "Department-wise": "துறை வாரியாக",
      "Doctor-wise": "மருத்துவர் வாரியாக",
      "Date-wise": "தேதி வாரியாக",
      "Month-wise": "மாதம் வாரியாக",
      "IPD leads per day": "தினசரி IPD லீட்கள்",
      "Counts are based on the date each lead was created.": "ஒவ்வொரு லீட் உருவாக்கப்பட்ட தேதியின் அடிப்படையில் கணக்கிடப்படுகிறது.",
      "Consultant doctor performance": "ஆலோசகர் மருத்துவர் செயல்திறன்",
      "Lead counts and conversion rate by consultant / referring doctor and OPD department.": "ஆலோசகர் / பரிந்துரைத்த மருத்துவர் மற்றும் OPD துறை வாரியான லீட் எண்ணிக்கை மற்றும் Conversion Rate.",
      "Payer and approximate amount summary": "செலுத்துநர் மற்றும் தோராயத் தொகை சுருக்கம்",
      "Financial counselling estimates grouped by payer type for the selected date range.": "தேர்ந்த தேதி வரம்பில் செலுத்துநர் வகை வாரியான நிதி ஆலோசனை தோராயத் தொகை.",
      "Generate a new lead": "புதிய லீட்டை உருவாக்கு",
      "Capture the patient lead and route it to the appropriate follow-up module.": "நோயாளர் லீட்டை பதிவு செய்து சரியான தொடர்பார்வை தொகுதிக்கு அனுப்பவும்.",
      "UHID *": "UHID *",
      "Patient name *": "நோயாளர் பெயர் *",
      "Age *": "வயது *",
      "Sex *": "பாலினம் *",
      "Billing number *": "பில்லிங் எண் *",
      "Token number *": "டோக்கன் எண் *",
      "Contact number *": "தொடர்பு எண் *",
      "OPD department *": "OPD துறை *",
      "Referring doctor *": "பரிந்துரைத்த மருத்துவர் *",
      "OPD assistant *": "OPD உதவியாளர் *",
      "Tracking desk member *": "தொடர்பார்வை மேசை உறுப்பினர் *",
      "Funnel *": "புனல் *",
      "Advised For *": "அறிவுரை வழங்கப்பட்டது *",
      "Procedure / treatment advised": "பரிந்துரைக்கப்பட்ட சிகிச்சை / நடைமுறை",
      "Planned date *": "திட்டமிட்ட தேதி *",
      "Patient prescription photograph (evidence document)": "நோயாளர் மருந்துச்சீட்டு படம் (சான்று)",
      "Initial remarks / hand-off notes": "ஆரம்ப குறிப்புகள் / கைமாற்ற குறிப்புகள்",
      "Generate lead & route to follow-up": "லீட்டை உருவாக்கி தொடர்பார்வைக்கு அனுப்பு",
      "Clear form": "படிவத்தை அழி",
      "Recently generated leads": "சமீபத்தில் உருவாக்கப்பட்ட லீட்கள்",
      "Captured leads are routed to the module matching their funnel.": "பதிவு செய்யப்பட்ட லீட்கள் புனல் தகுதியின் அடிப்படையில் தொகுதிக்கு அனுப்பப்படுகின்றன.",
      "Financial Counselling module": "நிதி ஆலோசனை தொகுதி",
      "Admission Department module": "அனுமதி துறை தொகுதி",
      "Elective IP Follow-up module": "Elective IP தொடர்பார்வை தொகுதி",
      "Radiology follow-up module": "கதிரியக்கம் தொடர்பார்வை தொகுதி",
      "Pharmacy follow-up module": "மருந்தகம் தொடர்பார்வை தொகுதி",
      "Lab follow-up module": "ஆய்வகம் தொடர்பார்வை தொகுதி",
      "Central lead register": "மைய லீட் பதிவு",
      "Export CSV": "CSV ஏற்றுமதி",
      "Print": "அச்சிடு",
      "Select department": "துறையைத் தேர்ந்தெடுக்கவும்",
      "Select consultant": "ஆலோசகரைத் தேர்ந்தெடுக்கவும்",
      "Select department first": "முதலில் துறையைத் தேர்ந்தெடுக்கவும்",
      "Select funnel": "புனலைத் தேர்ந்தெடுக்கவும்",
      "Routine": "வழக்கமான",
      "Urgent": "அவசரம்",
      "Immediate clinical review": "உடனடி மருத்துவ பரிசீலனை",
      "IP Advised": "IP பரிந்துரைக்கப்பட்டது",
      "Awaiting patient": "நோயாளிக்காக காத்திருக்கிறது",
      "Arrived - counselling pending": "வந்துள்ளார் - ஆலோசனை நிலுவையில்",
      "Counselling in progress": "ஆலோசனை நடந்து கொண்டிருக்கிறது",
      "Counselled - converted": "ஆலோசனை - Converted",
      "Counselled - not converted": "ஆலோசனை - Converted இல்லை",
      "Deferred": "ஒத்திவைக்கப்பட்டது",
      "Not reviewed": "மதிப்பீடு செய்யப்படவில்லை",
      "Follow-up required": "தொடர்பார்வை தேவை",
      "Not admitted": "அனுமதிக்கப்படவில்லை"
    },
    hi: {
      "BMH Thodupuzha Care Lead Tracker": "BMH थोडुपुझा केयर लीड ट्रैकर",
      "Lead hand-off • Financial counselling • Admission follow-up": "लीड हस्तांतरण • वित्तीय सलाह • भर्ती फॉलो-अप",
      "Select your department and sign in to the prototype workspace.": "अपना विभाग चुनें और प्रोटोटाइप वर्कस्पेस में साइन इन करें।",
      "Department / role *": "विभाग / भूमिका *",
      "Select role": "भूमिका चुनें",
      "OPD Assistants": "OPD सहायक",
      "Business Office": "बिजनेस ऑफिस",
      "Operations Department": "ऑपरेशंस विभाग",
      "Radiology": "रेडियोलॉजी",
      "Pharmacy": "फार्मेसी",
      "Lab": "लैब",
      "Financial Counselling": "वित्तीय सलाह",
      "Admission Department": "भर्ती विभाग",
      "New lead captured": "नई लीड कैप्चर हुई",
      "Patient": "रोगी",
      "UHID": "UHID",
      "Age / Sex": "आयु / लिंग",
      "Billing number": "बिलिंग नंबर",
      "Contact": "संपर्क",
      "Department": "विभाग",
      "Doctor": "डॉक्टर",
      "Funnel": "फनल",
      "Planned date": "नियोजित तिथि",
      "Not recorded": "दर्ज नहीं",
      "Admission status *": "भर्ती स्थिति *",
      "Ward": "वार्ड",
      "Bed number": "बेड नंबर",
      "Select ward": "वार्ड चुनें",
      "Admission Department member *": "भर्ती विभाग सदस्य *",
      "Name of updater": "अपडेट करने वाले का नाम",
      "Admission details": "भर्ती विवरण",
      "Save admission status": "भर्ती स्थिति सेव करें",
      "Ward / bed": "वार्ड / बेड",
      "Ward not selected": "वार्ड चयनित नहीं",
      "Bed not recorded": "बेड दर्ज नहीं",
      "View / edit admission status": "भर्ती स्थिति देखें / संपादित करें",
      "Counselling-converted IP Advised leads appear here. Update the admission status, select the ward, record the bed number and updater.": "सलाह Converted IP Advised लीड यहां दिखाई देती हैं। भर्ती स्थिति अपडेट करें, वार्ड चुनें और बेड नंबर तथा अपडेट करने वाले का नाम दर्ज करें।",
      "No counselling-converted leads are awaiting admission.": "भर्ती की प्रतीक्षा में कोई सलाह Converted लीड नहीं है।",
      "Call Centre": "कॉल सेंटर",
      "Username *": "यूज़रनेम *",
      "Password *": "पासवर्ड *",
      "Sign in": "साइन इन",
      "Prototype login: credentials are not assigned. Enter any non-empty username and password. No password is stored.": "प्रोटोटाइप लॉगिन: क्रेडेंशियल निर्धारित नहीं हैं। कोई भी यूज़रनेम और पासवर्ड दर्ज करें। पासवर्ड संग्रहीत नहीं किया जाता।",
      "Language": "भाषा",
      "Dashboard": "डैशबोर्ड",
      "Lead Conversion Matrix": "लीड कन्वर्ज़न मैट्रिक्स",
      "Monthly lead conversion by funnel. Enter OP footfall manually for each month; conversion counts update from captured leads.": "फनल के अनुसार मासिक लीड कन्वर्ज़न। हर महीने OP फुटफॉल मैन्युअल दर्ज करें; कैप्चर की गई लीड से कन्वर्ज़न संख्या अपडेट होगी।",
      "Funnel": "फनल",
      "Matrix year": "मैट्रिक्स वर्ष",
      "All funnels": "सभी फनल",
      "MONTH": "महीना",
      "OP CONSULTS": "OP सलाह",
      "LEADS GENERATED": "उत्पन्न लीड",
      "OVERALL CONVERSION %": "समग्र कन्वर्ज़न %",
      "SAME MONTH CONV % OVERALL": "उसी माह कन्वर्ज़न %",
      "LOST LEADS": "खोई गई लीड",
      "OPEN LEADS": "खुली लीड",
      "TOTAL": "कुल",
      "Lead Capture": "लीड कैप्चर",
      "Follow-up": "फॉलो-अप",
      "Elective IP Follow-up": "Elective IP फॉलो-अप",
      "Radiology Follow-up": "रेडियोलॉजी फॉलो-अप",
      "Pharmacy Follow-up": "फार्मेसी फॉलो-अप",
      "Lab Follow-up": "लैब फॉलो-अप",
      "Lead Register": "लीड रजिस्टर",
      "Sign out": "साइन आउट",
      "Prototype workspace": "प्रोटोटाइप वर्कस्पेस",
      "Welcome,": "स्वागत है,",
      "Welcome": "स्वागत है",
      "Prototype": "प्रोटोटाइप",
      "This version stores data in this browser only. Use dummy data for testing. Do not enter real patient-identifiable information until the hospital approves access controls, hosting, backups and privacy safeguards.": "यह संस्करण डेटा केवल इसी ब्राउज़र में संग्रहीत करता है। टेस्ट के लिए डमी डेटा उपयोग करें। अस्पताल की अनुमति मिलने तक वास्तविक रोगी जानकारी दर्ज न करें।",
      "1. OPD capture": "1. OPD कैप्चर",
      "Assistant photographs the OPD sheet and enters the lead.": "सहायक OPD शीट की फोटो लेकर लीड दर्ज करता है।",
      "2. Route": "2. रूट",
      "The funnel sends the lead to the right department.": "फनल लीड को सही विभाग तक भेजता है।",
      "3. Follow-up": "3. फॉलो-अप",
      "The routed department updates its follow-up.": "रूट किया गया विभाग फॉलो-अप अपडेट करता है।",
      "4. Financial counselling": "4. वित्तीय सलाह",
      "OP coordinator hands over the patient; counsellor updates status.": "OP coordinator रोगी को सौंपता है; counsellor स्थिति अपडेट करता है।",
      "5. Admission": "5. भर्ती",
      "Admission Department records the final status.": "भर्ती विभाग अंतिम स्थिति दर्ज करता है।",
      "Admission Department records the final status, ward and bed.": "भर्ती विभाग अंतिम स्थिति, वार्ड और बेड दर्ज करता है।",
      "Total leads": "कुल लीड",
      "Pipeline (not converted)": "पाइपलाइन (Converted नहीं)",
      "Awaiting counselling": "सलाह की प्रतीक्षा",
      "Counselling completed": "सलाह पूर्ण",
      "Admitted": "भर्ती",
      "Lead performance dashboard": "लीड प्रदर्शन डैशबोर्ड",
      "Daily IPD leads and consultant doctor performance. Converted leads are those marked “Counselled - converted” by Financial Counselling.": "दैनिक IPD लीड और चिकित्सक प्रदर्शन। वित्तीय सलाह द्वारा “Counselled - converted” चिह्नित लीड Converted हैं।",
      "Created from": "निर्माण तिथि से",
      "Created to": "निर्माण तिथि तक",
      "Clear filters": "फ़िल्टर साफ़ करें",
      "Load demo data": "डेमो डेटा लोड करें",
      "Remove demo data": "डेमो डेटा हटाएं",
      "Export dashboard CSV": "डैशबोर्ड CSV निर्यात",
      "Search": "खोजें",
      "Department": "विभाग",
      "Consultant doctor": "सलाहकार डॉक्टर",
      "Payer type": "भुगतानकर्ता प्रकार",
      "Counselling status": "सलाह स्थिति",
      "IPD admission status": "IPD भर्ती स्थिति",
      "All departments": "सभी विभाग",
      "All consultants": "सभी सलाहकार",
      "All payer types": "सभी भुगतानकर्ता प्रकार",
      "All counselling statuses": "सभी सलाह स्थितियां",
      "All IPD statuses": "सभी IPD स्थितियां",
      "IPD leads generated": "उत्पन्न IPD लीड",
      "Leads converted by counselling": "सलाह से Converted लीड",
      "Lead analysis": "लीड विश्लेषण",
      "Choose a view to compare generated leads, counselling conversions and admissions.": "लीड, Converted और भर्ती की तुलना करने के लिए दृश्य चुनें।",
      "Analysis by": "विश्लेषण",
      "Department-wise": "विभाग अनुसार",
      "Doctor-wise": "डॉक्टर अनुसार",
      "Date-wise": "तिथि अनुसार",
      "Month-wise": "महीना अनुसार",
      "IPD leads per day": "दैनिक IPD लीड",
      "Counts are based on the date each lead was created.": "गणना प्रत्येक लीड की निर्माण तिथि पर आधारित है।",
      "Consultant doctor performance": "सलाहकार डॉक्टर प्रदर्शन",
      "Lead counts and conversion rate by consultant / referring doctor and OPD department.": "सलाहकार / रेफरिंग डॉक्टर और OPD विभाग के अनुसार लीड और Conversion Rate.",
      "Payer and approximate amount summary": "भुगतानकर्ता और अनुमानित राशि सारांश",
      "Financial counselling estimates grouped by payer type for the selected date range.": "चयनित तिथि सीमा में भुगतानकर्ता प्रकार के अनुसार वित्तीय सलाह अनुमान।",
      "Generate a new lead": "नई लीड बनाएं",
      "Capture the patient lead and route it to the appropriate follow-up module.": "रोगी लीड दर्ज करें और सही फॉलो-अप मॉड्यूल पर भेजें।",
      "UHID *": "UHID *",
      "Patient name *": "रोगी का नाम *",
      "Age *": "आयु *",
      "Sex *": "लिंग *",
      "Billing number *": "बिलिंग नंबर *",
      "Token number *": "टोकन नंबर *",
      "Contact number *": "संपर्क नंबर *",
      "OPD department *": "OPD विभाग *",
      "Referring doctor *": "रेफरिंग डॉक्टर *",
      "OPD assistant *": "OPD सहायक *",
      "Tracking desk member *": "ट्रैकिंग डेस्क सदस्य *",
      "Funnel *": "फनल *",
      "Advised For *": "सलाह हेतु *",
      "Procedure / treatment advised": "सलाह दिया गया प्रक्रिया / उपचार",
      "Planned date *": "नियोजित तिथि *",
      "Patient prescription photograph (evidence document)": "रोगी प्रिस्क्रिप्शन फोटो (साक्ष्य)",
      "Initial remarks / hand-off notes": "प्रारंभिक टिप्पणी / हस्तांतरण नोट",
      "Generate lead & route to follow-up": "लीड बनाएं और फॉलो-अप पर भेजें",
      "Clear form": "फ़ॉर्म साफ़ करें",
      "Recently generated leads": "हाल में बनाई गई लीड",
      "Captured leads are routed to the module matching their funnel.": "कैप्चर की गई लीड उनके फनल के अनुसार मॉड्यूल पर भेजी जाती हैं।",
      "Financial Counselling module": "वित्तीय सलाह मॉड्यूल",
      "Admission Department module": "भर्ती विभाग मॉड्यूल",
      "Elective IP Follow-up module": "Elective IP फॉलो-अप मॉड्यूल",
      "Radiology follow-up module": "रेडियोलॉजी फॉलो-अप मॉड्यूल",
      "Pharmacy follow-up module": "फार्मेसी फॉलो-अप मॉड्यूल",
      "Lab follow-up module": "लैब फॉलो-अप मॉड्यूल",
      "Central lead register": "केंद्रीय लीड रजिस्टर",
      "Export CSV": "CSV निर्यात",
      "Print": "प्रिंट",
      "Select department": "विभाग चुनें",
      "Select consultant": "सलाहकार चुनें",
      "Select department first": "पहले विभाग चुनें",
      "Select funnel": "फनल चुनें",
      "Routine": "नियमित",
      "Urgent": "अत्यावश्यक",
      "Immediate clinical review": "तत्काल नैदानिक समीक्षा",
      "IP Advised": "IP सलाह दी गई",
      "Awaiting patient": "रोगी की प्रतीक्षा",
      "Arrived - counselling pending": "पहुंचा - सलाह लंबित",
      "Counselling in progress": "सलाह जारी है",
      "Counselled - converted": "सलाह - Converted",
      "Counselled - not converted": "सलाह - Converted नहीं",
      "Deferred": "स्थगित",
      "Not reviewed": "समीक्षा नहीं हुई",
      "Follow-up required": "फॉलो-अप आवश्यक",
      "Not admitted": "भर्ती नहीं"
    }
  };
  const PLACEHOLDER_TRANSLATIONS = {
    ml: {
      "Enter any prototype username": "ഏതെങ്കിലും പ്രോട്ടോടൈപ്പ് യൂസർനെയിം നൽകുക",
      "Enter any prototype password": "ഏതെങ്കിലും പ്രോട്ടോടൈപ്പ് പാസ്വേഡ് നൽകുക",
      "0000102302": "0000102302",
      "Patient name": "രോഗിയുടെ പേര്",
      "OPD token number": "OPD ടോക്കൺ നമ്പർ",
      "Contact number": "ഫോൺ നമ്പർ",
      "Doctor name": "ഡോക്ടർ పేరు",
      "Assistant name": "അസിസ്റ്റന്റ് പേര്",
      "Desk member name": "ഡെസ്ക് അംഗത്തിന്റെ പേര്",
      "Optional operational notes. Avoid unnecessary clinical details.": "ഓപ്ഷണൽ പ്രവർത്തന കുറിപ്പുകൾ. അനാവശ്യ ക്ലിനിക്കൽ വിവരങ്ങൾ ഒഴിവാക്കുക.",
      "Patient, UHID, billing number or lead ID": "രോഗി, UHID, ബില്ലിംഗ് നമ്പർ അല്ലെങ്കിൽ ലീഡ് ID",
      "Search patient, UHID, billing number or lead ID...": "രോഗി, UHID, ബില്ലിംഗ് നമ്പർ അല്ലെങ്കിൽ ലീഡ് ID തിരയുക...",
      "Name of the counsellor": "കൗൺസിലർ പേര്",
      "Outcome or follow-up notes": "ഫലം അല്ലെങ്കിൽ ഫോളോ-അപ്പ് കുറിപ്പുകൾ",
      "Follow-up or admission details": "ഫോളോ-അപ്പ് അല്ലെങ്കിൽ അഡ്മിഷൻ വിവരങ്ങൾ",
      "Name of updater": "അപ്ഡേറ്റ് ചെയ്ത വ്യക്തിയുടെ പേര്",
      "Admission details": "അഡ്മിഷൻ വിവരങ്ങൾ",
      "Member name": "അംഗത്തിന്റെ പേര്",
      "Call, scheduling or service update": "കാൾ, ഷെഡ്യൂൾ അല്ലെങ്കിൽ സേവന അപ്ഡേറ്റ്"
    },
    ta: {
      "Enter any prototype username": "எந்த மாதிரி பயனர்பெயரையும் உள்ளிடவும்",
      "Enter any prototype password": "எந்த மாதிரி கடவுச்சொல்லையும் உள்ளிடவும்",
      "0000102302": "0000102302",
      "Patient name": "நோயாளர் பெயர்",
      "OPD token number": "OPD டோக்கன் எண்",
      "Contact number": "தொடர்பு எண்",
      "Doctor name": "மருத்துவர் பெயர்",
      "Assistant name": "உதவியாளர் பெயர்",
      "Desk member name": "மேசை உறுப்பினர் பெயர்",
      "Optional operational notes. Avoid unnecessary clinical details.": "விருப்ப செயல்பாட்டு குறிப்புகள். தேவையற்ற மருத்துவ விவரங்களைத் தவிர்க்கவும்.",
      "Patient, UHID, billing number or lead ID": "நோயாளர், UHID, பில்லிங் எண் அல்லது லீட் ID",
      "Search patient, UHID, billing number or lead ID...": "நோயாளர், UHID, பில்லிங் எண் அல்லது லீட் ID தேடவும்...",
      "Name of the counsellor": "ஆலோசகர் பெயர்",
      "Outcome or follow-up notes": "முடிவு அல்லது தொடர்பார்வை குறிப்புகள்",
      "Follow-up or admission details": "தொடர்பார்வை அல்லது அனுமதி விவரங்கள்",
      "Name of updater": "புதுப்பித்தவர் பெயர்",
      "Admission details": "அனுமதி விவரங்கள்",
      "Member name": "உறுப்பினர் பெயர்",
      "Call, scheduling or service update": "அழைப்பு, திட்டமிடல் அல்லது சேவை புதுப்பிப்பு"
    },
    hi: {
      "Enter any prototype username": "कोई भी प्रोटोटाइप यूज़रनेम दर्ज करें",
      "Enter any prototype password": "कोई भी प्रोटोटाइप पासवर्ड दर्ज करें",
      "0000102302": "0000102302",
      "Patient name": "रोगी का नाम",
      "OPD token number": "OPD टोकन नंबर",
      "Contact number": "संपर्क नंबर",
      "Doctor name": "डॉक्टर का नाम",
      "Assistant name": "सहायक का नाम",
      "Desk member name": "डेस्क सदस्य का नाम",
      "Optional operational notes. Avoid unnecessary clinical details.": "वैकल्पिक ऑपरेशनल नोट। अनावश्यक नैदानिक विवरण से बचें।",
      "Patient, UHID, billing number or lead ID": "रोगी, UHID, बिलिंग नंबर या लीड ID",
      "Search patient, UHID, billing number or lead ID...": "रोगी, UHID, बिलिंग नंबर या लीड ID खोजें...",
      "Name of the counsellor": "सलाहकार का नाम",
      "Outcome or follow-up notes": "परिणाम या फॉलो-अप नोट",
      "Follow-up or admission details": "फॉलो-अप या भर्ती विवरण",
      "Name of updater": "अपडेट करने वाले का नाम",
      "Admission details": "भर्ती विवरण",
      "Member name": "सदस्य का नाम",
      "Call, scheduling or service update": "कॉल, शेड्यूल या सेवा अपडेट"
    }
  };
  const MODULE_ANALYSIS_TRANSLATIONS = {
    ml: {
      "Lead Capture analysis": "ലീഡ് ക്യാപ്ചർ വിശകലനം",
      "Compare captured leads by department, doctor, funnel, age, sex, billing number or date.": "വിഭാഗം, ഡോക്ടർ, ഫണൽ, പ്രായം, ലിംഗം, ബില്ലിംഗ് നമ്പർ അല്ലെങ്കിൽ തീയതി അനുസരിച്ച് ക്യാപ്ചർ ചെയ്ത ലീഡുകൾ താരതമ്യപ്പെടുത്തുക.",
      "Financial Counselling analysis": "ഫിനാൻഷ്യൽ കൗൺസിലിംഗ് വിശകലനം",
      "Compare counselling leads by outcome, payer, arrival, handoff, department or date.": "ഫലം, പേയർ, വരവ്, കൈമാറ്റം, വിഭാഗം അല്ലെങ്കിൽ തീയതി അനുസരിച്ച് കൗൺസിലിംഗ് ലീഡുകൾ താരതമ്യപ്പെടുത്തുക.",
      "Admission Department analysis": "അഡ്മിഷൻ ഡിപ്പാർട്ട്മെന്റ് വിശകലനം",
      "Compare admission leads by final status, counselling outcome, payer, department or date.": "അവസാന സ്റ്റാറ്റസ്, കൗൺസിലിംഗ് ഫലം, പേയർ, വിഭാഗം അല്ലെങ്കിൽ തീയതി അനുസരിച്ച് അഡ്മിഷൻ ലീഡുകൾ താരതമ്യപ്പെടുത്തുക.",
      "Elective IP Follow-up analysis": "Elective IP ഫോളോ-അപ്പ് വിശകലനം",
      "Call Centre - Elective IP Follow-up": "കാൾ സെന്റർ - Elective IP ഫോളോ-അപ്പ്",
      "Call Centre follows IP Advised patients within 24 hours, 3 days and 5 days. Each stage unlocks only after the previous stage is completed with remarks.": "കാൾ സെന്റർ IP നിർദ്ദേശിച്ച രോഗികളെ 24 മണിക്കൂർ, 3 ദിവസം, 5 ദിവസം داخل ഫോളോ-അപ്പ് ചെയ്യുന്നു. മുൻ ഘട്ടം Remarks ഉൾപ്പെടുത്തി പൂർത്തിയാക്കിയാൽ മാത്രമേ അടുത്ത ഘട്ടം തുറക്കൂ.",
      "Call Centre analysis": "കാൾ സെന്റർ വിശകലനം",
      "Compare staged follow-up completion and final patient status.": "ഘട്ടങ്ങൾക്കുള്ള ഫോളോ-അപ്പ് പൂർത്തിയും അവസാന രോഗി സ്റ്റാറ്റസും താരതമ്യപ്പെടുത്തുക.",
      "Radiology analysis": "റേഡിയോളജി വിശകലനം",
      "Pharmacy analysis": "ഫാർമസി വിശകലനം",
      "Lab analysis": "ലാബ് വിശകലനം",
      "Compare follow-up leads by status, department, doctor or date.": "ഫോളോ-അപ്പ് ലീഡുകൾ സ്റ്റാറ്റസ്, വിഭാഗം, ഡോക്ടർ അല്ലെങ്കിൽ തീയതി അനുസരിച്ച് താരതമ്യപ്പെടുത്തുക.",
      "Lead Register analysis": "ലീഡ് രജിസ്റ്റർ വിശകലനം",
      "Compare the combined register by department, doctor, funnel, status, payer or date.": "സംയുക്ത രജിസ്റ്റർ വിഭാഗം, ഡോക്ടർ, ഫണൽ, സ്റ്റാറ്റസ്, പേയർ അല്ലെങ്കിൽ തീയതി അനുസരിച്ച് താരതമ്യപ്പെടുത്തുക.",
      "Analysis by": "വിശകലനം",
      "Counselling status-wise": "കൗൺസിലിംഗ് സ്റ്റാറ്റസ് അനുസരിച്ച്",
      "Payer-wise": "പേയർ അനുസരിച്ച്",
      "Arrival-wise": "വരവ് അനുസരിച്ച്",
      "Coordinator handoff-wise": "കോർഡിനേറ്റർ കൈമാറ്റം അനുസരിച്ച്",
      "Admission status-wise": "അഡ്മിഷൻ സ്റ്റാറ്റസ് അനുസരിച്ച്",
      "Final status-wise": "അവസാന സ്റ്റാറ്റസ് അനുസരിച്ച്",
      "1st follow-up status-wise": "1-ാം ഫോളോ-അപ്പ് സ്റ്റാറ്റസ് അനുസരിച്ച്",
      "2nd follow-up status-wise": "2-ാം ഫോളോ-അപ്പ് സ്റ്റാറ്റസ് അനുസരിച്ച്",
      "3rd follow-up status-wise": "3-ാം ഫോളോ-അപ്പ് സ്റ്റാറ്റസ് അനുസരിച്ച്",
      "Follow-up status-wise": "ഫോളോ-അപ്പ് സ്റ്റാറ്റസ് അനുസരിച്ച്",
      "Funnel-wise": "ഫണൽ അനുസരിച്ച്",
      "Age-wise": "പ്രായം അനുസരിച്ച്",
      "Sex-wise": "ലിംഗം അനുസരിച്ച്",
      "Billing number-wise": "ബില്ലിംഗ് നമ്പർ അനുസരിച്ച്",
      "Analysis item": "വിശകലന ഇനം",
      "Leads": "ലീഡുകൾ",
      "Counselling converted": "കൗൺസിലിംഗ് Converted",
      "Completed": "പൂർത്തിയായി",
      "No leads found for the selected filters.": "തിരഞ്ഞെടുത്ത ഫിൽട്ടറുകൾക്ക് ലീഡുകളൊന്നും കണ്ടെത്തിയില്ല."
    },
    ta: {
      "Lead Capture analysis": "லீட் பதிவு பகுப்பாய்வு",
      "Compare captured leads by department, doctor, funnel, age, sex, billing number or date.": "துறை, மருத்துவர், புனல், வயது, பாலினம், பில்லிங் எண் அல்லது தேதி வாரியாக பதிவு செய்யப்பட்ட லீட்களை ஒப்பிடவும்.",
      "Financial Counselling analysis": "நிதி ஆலோசனை பகுப்பாய்வு",
      "Compare counselling leads by outcome, payer, arrival, handoff, department or date.": "முடிவு, செலுத்துநர், வருகை, கைமாற்றம், துறை அல்லது தேதி வாரியாக ஆலோசனை லீட்களை ஒப்பிடவும்.",
      "Admission Department analysis": "அனுமதி துறை பகுப்பாய்வு",
      "Compare admission leads by final status, counselling outcome, payer, department or date.": "இறுதி நிலை, ஆலோசனை முடிவு, செலுத்துநர், துறை அல்லது தேதி வாரியாக அனுமதி லீட்களை ஒப்பிடவும்.",
      "Elective IP Follow-up analysis": "Elective IP தொடர்பார்வை பகுப்பாய்வு",
      "Call Centre - Elective IP Follow-up": "கால் சென்டர் - Elective IP தொடர்பார்வை",
      "Call Centre follows IP Advised patients within 24 hours, 3 days and 5 days. Each stage unlocks only after the previous stage is completed with remarks.": "கால் சென்டர் IP பரிந்துரைக்கப்பட்ட நோயாளர்களை 24 மணி, 3 நாள், 5 நாள் இடைவெளியில் தொடர்பார்வை செய்கிறது. முந்தைய நிலை குறிப்புகளுடன் முடிக்கப்பட்டால் மட்டுமே அடுத்த நிலை திறக்கும்.",
      "Call Centre analysis": "கால் சென்டர் பகுப்பாய்வு",
      "Compare staged follow-up completion and final patient status.": "அடுக்கு தொடர்பார்வை முடிவு மற்றும் இறுதி நோயாளர் நிலையை ஒப்பிடவும்.",
      "Radiology analysis": "கதிரியக்கம் பகுப்பாய்வு",
      "Pharmacy analysis": "மருந்தகம் பகுப்பாய்வு",
      "Lab analysis": "ஆய்வகம் பகுப்பாய்வு",
      "Compare follow-up leads by status, department, doctor or date.": "தொடர்பார்வை லீட்களை நிலை, துறை, மருத்துவர் அல்லது தேதி வாரியாக ஒப்பிடவும்.",
      "Lead Register analysis": "லீட் பதிவு பகுப்பாய்வு",
      "Compare the combined register by department, doctor, funnel, status, payer or date.": "ஒருங்கிணைந்த பதிவை துறை, மருத்துவர், புனல், நிலை, செலுத்துநர் அல்லது தேதி வாரியாக ஒப்பிடவும்.",
      "Analysis by": "பகுப்பாய்வு",
      "Counselling status-wise": "ஆலோசனை நிலை வாரியாக",
      "Payer-wise": "செலுத்துநர் வாரியாக",
      "Arrival-wise": "வருகை வாரியாக",
      "Coordinator handoff-wise": "ஒருங்கிணைப்பாளர் கைமாற்றம் வாரியாக",
      "Admission status-wise": "அனுமதி நிலை வாரியாக",
      "Final status-wise": "இறுதி நிலை வாரியாக",
      "1st follow-up status-wise": "1வது தொடர்பார்வை நிலை வாரியாக",
      "2nd follow-up status-wise": "2வது தொடர்பார்வை நிலை வாரியாக",
      "3rd follow-up status-wise": "3வது தொடர்பார்வை நிலை வாரியாக",
      "Follow-up status-wise": "தொடர்பார்வை நிலை வாரியாக",
      "Funnel-wise": "புனல் வாரியாக",
      "Age-wise": "வயது வாரியாக",
      "Sex-wise": "பாலினம் வாரியாக",
      "Billing number-wise": "பில்லிங் எண் வாரியாக",
      "Analysis item": "பகுப்பாய்வு உருப்படி",
      "Leads": "லீட்கள்",
      "Counselling converted": "ஆலோசனை Converted",
      "Completed": "முடிந்தது",
      "No leads found for the selected filters.": "தேர்ந்த வடிகட்டிகளுக்கு லீட்கள் இல்லை."
    },
    hi: {
      "Lead Capture analysis": "लीड कैप्चर विश्लेषण",
      "Compare captured leads by department, doctor, funnel, age, sex, billing number or date.": "विभाग, डॉक्टर, फनल, आयु, लिंग, बिलिंग नंबर या तिथि के अनुसार कैप्चर की गई लीड की तुलना करें।",
      "Financial Counselling analysis": "वित्तीय सलाह विश्लेषण",
      "Compare counselling leads by outcome, payer, arrival, handoff, department or date.": "परिणाम, भुगतानकर्ता, आगमन, हस्तांतरण, विभाग या तिथि के अनुसार सलाह लीड की तुलना करें।",
      "Admission Department analysis": "भर्ती विभाग विश्लेषण",
      "Compare admission leads by final status, counselling outcome, payer, department or date.": "अंतिम स्थिति, सलाह परिणाम, भुगतानकर्ता, विभाग या तिथि के अनुसार भर्ती लीड की तुलना करें।",
      "Elective IP Follow-up analysis": "Elective IP फॉलो-अप विश्लेषण",
      "Call Centre - Elective IP Follow-up": "कॉल सेंटर - Elective IP फॉलो-अप",
      "Call Centre follows IP Advised patients within 24 hours, 3 days and 5 days. Each stage unlocks only after the previous stage is completed with remarks.": "कॉल सेंटर IP सलाह वाले रोगियों का 24 घंटे, 3 दिन और 5 दिन के अंदर फॉलो-अप करता है। पिछला चरण Remarks के साथ पूरा होने पर ही अगला चरण खुलता है।",
      "Call Centre analysis": "कॉल सेंटर विश्लेषण",
      "Compare staged follow-up completion and final patient status.": "चरणबद्ध फॉलो-अप पूर्णता और अंतिम रोगी स्थिति की तुलना करें।",
      "Radiology analysis": "रेडियोलॉजी विश्लेषण",
      "Pharmacy analysis": "फार्मेसी विश्लेषण",
      "Lab analysis": "लैब विश्लेषण",
      "Compare follow-up leads by status, department, doctor or date.": "स्थिति, विभाग, डॉक्टर या तिथि के अनुसार फॉलो-अप लीड की तुलना करें।",
      "Lead Register analysis": "लीड रजिस्टर विश्लेषण",
      "Compare the combined register by department, doctor, funnel, status, payer or date.": "संयुक्त रजिस्टर की विभाग, डॉक्टर, फनल, स्थिति, भुगतानकर्ता या तिथि के अनुसार तुलना करें।",
      "Analysis by": "विश्लेषण",
      "Counselling status-wise": "सलाह स्थिति अनुसार",
      "Payer-wise": "भुगतानकर्ता अनुसार",
      "Arrival-wise": "आगमन अनुसार",
      "Coordinator handoff-wise": "Coordinator हस्तांतरण अनुसार",
      "Admission status-wise": "भर्ती स्थिति अनुसार",
      "Final status-wise": "अंतिम स्थिति अनुसार",
      "1st follow-up status-wise": "पहला फॉलो-अप स्थिति अनुसार",
      "2nd follow-up status-wise": "दूसरा फॉलो-अप स्थिति अनुसार",
      "3rd follow-up status-wise": "तीसरा फॉलो-अप स्थिति अनुसार",
      "Follow-up status-wise": "फॉलो-अप स्थिति अनुसार",
      "Funnel-wise": "फनल अनुसार",
      "Age-wise": "आयु अनुसार",
      "Sex-wise": "लिंग अनुसार",
      "Billing number-wise": "बिलिंग नंबर अनुसार",
      "Analysis item": "विश्लेषण आइटम",
      "Leads": "लीड",
      "Counselling converted": "सलाह Converted",
      "Completed": "पूर्ण",
      "No leads found for the selected filters.": "चयनित फ़िल्टर के लिए कोई लीड नहीं मिली।"
    }
  };
  const ROLE_LABELS = {
    opd: "OPD Assistants",
    business: "Business Office",
    operations: "Operations Department",
    radiology: "Radiology",
    pharmacy: "Pharmacy",
    lab: "Lab",
    counselling: "Financial Counselling",
    admission: "Admission Department",
    callCentre: "Call Centre"
  };
  const ALL_MODULES = [
    "dashboard", "conversionMatrix", "desk", "counselling", "ipd", "electiveIp", "callCentre",
    "radiology", "pharmacy", "lab", "report"
  ];
  const ROLE_ACCESS = {
    opd: ["desk"],
    business: ALL_MODULES,
    operations: ALL_MODULES,
    radiology: ["radiology"],
    pharmacy: ["pharmacy"],
    lab: ["lab"],
    counselling: ["counselling", "report"],
    admission: ["ipd"],
    callCentre: ["callCentre"]
  };
  const COUNSELLING_STATUSES = [
    "Awaiting patient",
    "Arrived - counselling pending",
    "Counselling in progress",
    "Counselled - converted",
    "Counselled - not converted",
    "Deferred"
  ];
  const IPD_STATUSES = [
    "Not reviewed",
    "Follow-up required",
    "Admitted",
    "Not admitted",
    "Deferred"
  ];
  const ARRIVAL_STATUSES = ["Awaiting arrival", "Arrived", "Did not arrive"];
  const PAYER_TYPES = ["Cash", "Insurance", "Corporate"];
  const ADMISSION_WARDS = [
    "General Ward",
    "Semi Private Ward",
    "Private Ward",
    "ICU",
    "Emergency Ward",
    "Day Care",
    "Other"
  ];
  const COORDINATOR_HANDOFF_STATUSES = [
    "Awaiting OP coordinator",
    "Coordinator handoff in progress",
    "Handed over to Financial Counselling",
    "Handoff incomplete"
  ];
  const MAX_EVIDENCE_SIZE = 2 * 1024 * 1024;
  const FOLLOW_UP_STATUSES = [
    "Awaiting follow-up",
    "Contacted",
    "Follow-up scheduled",
    "Completed",
    "Not reachable",
    "Deferred"
  ];
  const ROUTED_FUNNELS = {
    ipd: ["IP Advised"],
    electiveIp: ["IP Advised"],
    callCentre: ["IP Advised"],
    radiology: ["MRI", "USG", "CT"],
    pharmacy: ["Pharmacy"],
    lab: ["Lab"]
  };
  const DOCTOR_DEPARTMENT_LIST = [
    ["Dr. Tomy  Mathew", "General Surgery"],
    ["Dr. Sunil Mathew", "General Surgery"],
    ["Dr. Shiji Thomas Varghese", "Cardiology"],
    ["Dr. Stanely George", "Cardiology"],
    ["Dr. Anne  George", "Dermatology"],
    ["Dr. Sabine Joseph", "Dermatology"],
    ["Dr. Sreeshma Varghese", "Dermatology"],
    ["Dr. Liza Gem John", "ENT"],
    ["Dr. Shalini Kurian", "ENT"],
    ["Dr. Paul K Abraham", "ENT"],
    ["Dr. Sanu P Moideen", "ENT"],
    ["Dr. Divya Rajamannar", "Family Medicine"],
    ["Dr. C S Stephen", "Family Medicine"],
    ["Dr. Vianayak  Nandhanan", "Pulmonology"],
    ["Dr. Mathews J Chooracken", "Gastroenterology"],
    ["Dr. Abhay John", "General Medicine"],
    ["Dr. Amrith S Vysakh", "General Medicine"],
    ["Dr. Jeslie K Abraham", "General Medicine"],
    ["Dr. Faizal K Pareed", "General Medicine"],
    ["Dr. Joseph Stephen", "General Surgery"],
    ["Dr. Meena Soman", "Gynaecology"],
    ["Dr. Jesna K A", "Gynaecology"],
    ["Dr. Ammu Mohan", "Gynaecology"],
    ["Dr. Anuja Sebastian", "Gynaecology"],
    ["Dr. Ajaykumar J", "Neonatology"],
    ["Dr. Akshay Kishore", "Neonatology"],
    ["Dr. Preeti Singhai", "Nephrology & Transplant"],
    ["Dr. Krantiraj Popat Pawar", "Neuro Surgery"],
    ["Dr. Jithin George", "Neurology"],
    ["Dr. Neena John", "Oncology"],
    ["Dr. Nimmy Merin Mathew", "Ophathalmology"],
    ["D. Vishu Lal", "Oral and Maxillofacial Surgery"],
    ["Dr. Rince Mohammed", "Oral and Maxillofacial Surgery"],
    ["Dr. Anil J Thomas", "Orthopaedics"],
    ["Dr. Joseph Stephen (Ortho)", "Orthopaedics"],
    ["Dr. Ijas Sidheeq", "Orthopaedics"],
    ["Dr. Alex T Johnson", "Orthopaedics"],
    ["Dr. Nikhil Joseph Martin", "Orthopaedics"],
    ["Dr. Ot George", "Orthopaedics"],
    ["Dr. Santhosh", "Orthopaedics"],
    ["Dr. Manu", "Urology"],
    ["Dr. Sachin Mathew Jose", "Paediatric Intensivist"],
    ["Dr. Fajid Sainudeen", "Paediatrics"],
    ["Dr. Sruthimol Kk", "Paediatrics"],
    ["Dr. Fathima Mohzina", "Paediatrics"],
    ["Dr. Lorna Mathay", "Paediatrics"],
    ["Dr. Arun", "Pulmonology"],
    ["Dr. Saif Rahman M A", "Paediatrics"],
    ["Dr. Neljo Thomas", "Plastic Surgery"],
    ["Dr. Madhavi Chitta", "Plastic Surgery"],
    ["Dr. Neeju Jojo", "Psychiatrist"],
    ["Dr. Ajo K Jose", "Pulmonology"],
    ["Dr. Mariyam Beevi", "Pulmonology"],
    ["Dr. Rajeev Anand", "Radiology"],
    ["Dr. Lakshmi  Radhakrishnan", "Breast Oncoplastic & Endocrine Surgery"],
    ["Dr. Abraham Bose", "Clinical Psychology"],
    ["Dr. Golda Joseph", "ENT"],
    ["Dr. Sunil Thomas George", "Gastroenterology"],
    ["Dr. Shaun Sonny Jacob", "Nephrology"],
    ["Dr. Emmanuel James", "Neuro Surgery"],
    ["Dr. Reshma  Wilson", "Gynaecology"],
    ["Dr. Nithin Thomas George", "Orthopaedics"],
    ["Dr. Taniya Rachel Isaacs", "Paediatrics Cardiology"],
    ["Dr. Emil Mohan", "Pulmonology"],
    ["Dr. Arun K Rajan", "Pulmonology"],
    ["Dr. Vinayak  NandhanaN", "Pulmonology"],
    ["Dr. Prasanth  J", "Surgical Gastroenterology"],
    ["Dr. Philip T Kalloopparamban", "Urology"],
    ["Dr. Athul  Krishna", "Urology"],
    ["Dr. Santhosh", "Orthopaedics"],
    ["Dr. Nazneen", "Oncology"],
    ["Dr. Emmanuel", "Neuro surgery"],
    ["Dr. Vinayak Nandhanan", "Pulmonology"],
    ["Dr. Sunil  Thomas George", "Gastroenterology"],
    ["Dr. Prasanth J", "Gastro Surgery"],
    ["Dr. Lakshmi", "Breast Oncoplastic surgery"],
    ["Dr. Taniya", "Pediatric Cardiology"]
  ];

  const byId = (id) => document.getElementById(id);
  const leadForm = byId("leadForm");
  const loginForm = byId("loginForm");
  const originalTextMap = new Map();
  const translatedTextMap = new Map();
  const originalAttributeMap = new WeakMap();
  const translatedAttributeMap = new WeakMap();
  let leads = [];
  let notifications = [];
  let notificationQueue = [];
  let matrixFootfall = {};
  let storageReady = true;
  let currentRole = "";

  function translationFor(language, value) {
    const translations = TRANSLATIONS[language];
    const placeholders = PLACEHOLDER_TRANSLATIONS[language];
    const moduleAnalysis = MODULE_ANALYSIS_TRANSLATIONS[language];
    if (translations && translations[value]) return translations[value];
    if (placeholders && placeholders[value]) return placeholders[value];
    if (moduleAnalysis && moduleAnalysis[value]) return moduleAnalysis[value];
    return value;
  }

  function translateTextNode(node, language) {
    let current = node.nodeValue;
    let original = originalTextMap.get(node);
    const translated = translatedTextMap.get(node);
    if (translated && current === translated) current = original;
    else if (original === undefined || current !== translated) {
      original = current;
      originalTextMap.set(node, original);
    }
    if (language === "en") {
      node.nodeValue = original;
      translatedTextMap.delete(node);
      return;
    }
    const lookup = original.trim();
    const replacement = lookup ? translationFor(language, lookup) : lookup;
    if (replacement !== lookup) {
      const prefixLength = original.indexOf(lookup);
      const prefix = prefixLength > 0 ? original.slice(0, prefixLength) : "";
      const suffix = prefixLength >= 0 ?
        original.slice(prefixLength + lookup.length) : "";
      node.nodeValue = prefix + replacement + suffix;
      translatedTextMap.set(node, node.nodeValue);
    } else {
      node.nodeValue = original;
      translatedTextMap.delete(node);
    }
  }

  function translateAttribute(element, attribute, language) {
    const originals = originalAttributeMap.get(element) || {};
    const translated = translatedAttributeMap.get(element) || {};
    let current = element.getAttribute(attribute);
    let original = originals[attribute];
    const applied = translated[attribute];
    if (applied && current === applied) current = original;
    else if (original === undefined || current !== applied) {
      original = current;
      originals[attribute] = original;
      originalAttributeMap.set(element, originals);
    }
    if (language === "en") {
      element.setAttribute(attribute, original);
      delete translated[attribute];
      translatedAttributeMap.set(element, translated);
      return;
    }
    const replacement = translationFor(language, original);
    if (replacement !== original) {
      element.setAttribute(attribute, replacement);
      translated[attribute] = replacement;
      translatedAttributeMap.set(element, translated);
    } else {
      element.setAttribute(attribute, original);
      delete translated[attribute];
      translatedAttributeMap.set(element, translated);
    }
  }

  function translatePage(language) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && /^(SCRIPT|STYLE)$/.test(node.parentElement.tagName)) continue;
      translateTextNode(node, language);
    }
    document.querySelectorAll("[placeholder],[aria-label],[title]").forEach((element) => {
      ["placeholder", "aria-label", "title"].forEach((attribute) => {
        if (element.hasAttribute(attribute)) translateAttribute(element, attribute, language);
      });
    });
  }

  function applyLanguage(language) {
    const selected = TRANSLATIONS[language] ? language : "en";
    document.documentElement.lang = selected;
    document.title = translationFor(selected, "BMH Thodupuzha Care Lead Tracker");
    document.querySelectorAll("[data-language-select]").forEach((control) => {
      control.value = selected;
    });
    translatePage(selected);
  }

  function setLanguage(language) {
    applyLanguage(language);
    try {
      window.sessionStorage.setItem(LANGUAGE_KEY, language);
    } catch (error) {
      showMessage("Could not save the language preference in this browser.", true);
    }
  }

  function restoreLanguage() {
    let language = "en";
    try {
      language = window.sessionStorage.getItem(LANGUAGE_KEY) || "en";
    } catch (error) {
      language = "en";
    }
    applyLanguage(language);
  }

  function populateLeadDepartments() {
    const departmentControl = byId("department");
    const departments = Array.from(new Set(DOCTOR_DEPARTMENT_LIST.map((item) => item[1])))
      .sort((a, b) => a.localeCompare(b));
    departmentControl.innerHTML = '<option value="">Select department</option>' +
      departments.map((department) =>
        '<option value="' + escapeHtml(department) + '">' + escapeHtml(department) + "</option>"
      ).join("");
  }

  function populateLeadDoctors(department) {
    const doctorControl = byId("doctor");
    const doctors = DOCTOR_DEPARTMENT_LIST
      .filter((item) => item[1] === department)
      .map((item) => item[0])
      .filter((name, index, names) => names.indexOf(name) === index)
      .sort((a, b) => a.localeCompare(b));
    doctorControl.innerHTML = '<option value="">Select consultant</option>' +
      doctors.map((doctor) =>
        '<option value="' + escapeHtml(doctor) + '">' + escapeHtml(doctor) + "</option>"
      ).join("");
    doctorControl.disabled = !department;
  }

  function showLoginError(message) {
    byId("loginError").textContent = message;
  }

  function applyRoleAccess(role, username) {
    const access = ROLE_ACCESS[role];
    if (!access) return false;
    byId("loginScreen").classList.add("hidden");
    byId("appShell").classList.remove("hidden");
    currentRole = role;
    byId("currentUserRole").textContent = ROLE_LABELS[role];
    byId("welcomeUsername").textContent = username;
    byId("welcomeRole").textContent = ROLE_LABELS[role];
    document.querySelectorAll("[data-roles]").forEach((element) => {
      const allowed = element.dataset.roles.split(/\s+/).includes(role);
      element.classList.toggle("hidden", !allowed);
    });
    document.querySelector("[data-follow-up-options]").classList.add("hidden");
    document.querySelector("[data-follow-up-menu]").setAttribute("aria-expanded", "false");
    setActiveView(access[0]);
    refreshNotificationCount();
    translatePage(document.documentElement.lang);
    return true;
  }

  function signIn(event) {
    event.preventDefault();
    const role = byId("loginRole").value;
    const username = byId("loginUsername").value.trim();
    const password = byId("loginPassword").value;
    showLoginError("");
    if (!ROLE_ACCESS[role]) {
      showLoginError("Select a valid department / role.");
      return;
    }
    if (!username || !password) {
      showLoginError("Enter both a username and password.");
      return;
    }
    try {
      window.sessionStorage.setItem(SESSION_KEY, JSON.stringify({ role, username }));
    } catch (error) {
      showLoginError("Could not start the prototype session in this browser.");
      return;
    }
    applyRoleAccess(role, username);
    loginForm.reset();
  }

  function signOut() {
    try {
      window.sessionStorage.removeItem(SESSION_KEY);
    } catch (error) {
      showLoginError("Could not clear the prototype session.");
      return;
    }
    byId("appShell").classList.add("hidden");
    byId("loginScreen").classList.remove("hidden");
    currentRole = "";
    loginForm.reset();
    showLoginError("");
  }

  function restoreSession() {
    let saved;
    try {
      saved = window.sessionStorage.getItem(SESSION_KEY);
    } catch (error) {
      showLoginError("Prototype session storage is unavailable. Sign in to continue.");
      return;
    }
    if (!saved) return;
    try {
      const session = JSON.parse(saved);
      if (!session || !ROLE_ACCESS[session.role] || typeof session.username !== "string" ||
        !session.username.trim()) {
        throw new Error("Invalid prototype session.");
      }
      applyRoleAccess(session.role, session.username);
    } catch (error) {
      window.sessionStorage.removeItem(SESSION_KEY);
      showLoginError("Saved prototype session was invalid. Sign in again.");
    }
  }

  function showMessage(message, isError) {
    let node = byId("appMessage");
    if (!node) {
      node = document.createElement("div");
      node.id = "appMessage";
      node.setAttribute("role", "status");
      node.style.cssText = "position:sticky;top:8px;z-index:5;margin:0 auto 12px;padding:11px 14px;border-radius:8px;max-width:1160px";
      document.querySelector("main").prepend(node);
    }
    node.textContent = message;
    node.style.background = isError ? "#fee2e2" : "#dcfce7";
    node.style.color = isError ? "#991b1b" : "#166534";
    node.style.border = isError ? "1px solid #fecaca" : "1px solid #bbf7d0";
    node.classList.remove("hidden");
    window.clearTimeout(showMessage.timer);
    showMessage.timer = window.setTimeout(() => node.classList.add("hidden"), 5000);
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function loadLeads() {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.some((lead) => !lead || typeof lead.id !== "string")) {
      throw new Error("Stored lead data has an unexpected format.");
    }

    return parsed;
  }

  function loadNotifications() {
    const saved = window.localStorage.getItem(NOTIFICATION_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed) || parsed.some((notification) =>
      !notification || typeof notification.id !== "string" ||
      !Array.isArray(notification.targetRoles)
    )) {
      throw new Error("Stored notification data has an unexpected format.");
    }

    return parsed;
  }

  function loadMatrixFootfall() {
    const saved = window.localStorage.getItem(MATRIX_FOOTFALL_KEY);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") {
      throw new Error("Stored OP footfall data has an unexpected format.");
    }
    return parsed;
  }

  function saveMatrixFootfall() {
    try {
      window.localStorage.setItem(MATRIX_FOOTFALL_KEY, JSON.stringify(matrixFootfall));
      return true;
    } catch (error) {
      showMessage("Could not save OP footfall in this browser.", true);
      return false;
    }
  }

  function saveNotifications() {
    try {
      window.localStorage.setItem(NOTIFICATION_KEY, JSON.stringify(notifications));
      return true;
    } catch (error) {
      showMessage("Could not save lead notifications in this browser.", true);
      return false;
    }
  }

  function notificationSeenIds() {
    try {
      const parsed = JSON.parse(window.sessionStorage.getItem(NOTIFICATION_SEEN_KEY) || "[]");
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (error) {
      return new Set();
    }
  }

  function markNotificationSeen(notificationId) {
    const seen = notificationSeenIds();
    seen.add(notificationId);
    try {
      window.sessionStorage.setItem(NOTIFICATION_SEEN_KEY, JSON.stringify(Array.from(seen)));
    } catch (error) {
      showMessage("Could not remember the notification as read.", true);
    }
    refreshNotificationCount();
  }

  function notificationForRole(notification) {
    return notification.targetRoles.includes(currentRole);
  }

  function refreshNotificationCount() {
    const button = byId("notificationButton");
    const countNode = byId("notificationCount");
    if (!button || !countNode) return;
    const seen = notificationSeenIds();
    const count = notifications.filter((notification) =>
      notificationForRole(notification) && !seen.has(notification.id)
    ).length;
    countNode.textContent = String(count);
    countNode.classList.toggle("hidden", count === 0);
  }

  function notificationDetails(notification) {
    const language = document.documentElement.lang;
    const label = (key) => translationFor(language, key);
    return '<p><strong>' + escapeHtml(notification.patientName || label("Patient")) + "</strong></p>" +
      "<p>" + label("UHID") + ": " + escapeHtml(notification.patientId || label("Not recorded")) +
      "<br>" + label("Age / Sex") + ": " + escapeHtml(notification.age == null ? "—" : notification.age) + " / " +
      escapeHtml(notification.sex || "—") +
      "<br>" + label("Billing number") + ": " + escapeHtml(notification.billingNumber || label("Not recorded")) +
      "<br>" + label("Contact") + ": " + escapeHtml(notification.phone || label("Not recorded")) +
      "<br>" + label("Department") + ": " + escapeHtml(notification.department || label("Not recorded")) +
      "<br>" + label("Doctor") + ": " + escapeHtml(notification.doctor || label("Not recorded")) +
      "<br>" + label("Funnel") + ": " + escapeHtml(notification.funnel || label("Not recorded")) +
      "<br>" + label("Planned date") + ": " + escapeHtml(notification.plannedDate || label("Not recorded")) + "</p>" +
      '<span class="notification-route">' + escapeHtml(notification.routeLabel || "New lead") +
      "</span>";
  }

  function showNextNotification() {
    const dialog = byId("notificationDialog");
    if (!notificationQueue.length || dialog.open) return;
    const notification = notificationQueue.shift();
    byId("notificationTitle").textContent = "New lead captured";
    byId("notificationBody").innerHTML = notificationDetails(notification);
    translatePage(document.documentElement.lang);
    byId("notificationDialog").dataset.notificationId = notification.id;
    dialog.showModal();
  }

  function showNotificationPopup(notification) {
    if (!notification || !notificationForRole(notification)) return;
    notificationQueue.push(notification);
    showNextNotification();
  }

  function closeNotificationDialog() {
    const dialog = byId("notificationDialog");
    if (dialog.open) dialog.close();
  }

  function openLatestNotification() {
    const seen = notificationSeenIds();
    const latest = notifications.find((notification) =>
      notificationForRole(notification) && !seen.has(notification.id)
    ) || notifications.find(notificationForRole);
    if (!latest) {
      showMessage("No notifications for your role.", true);
      return;
    }
    showNotificationPopup(latest);
  }

  function routeNotificationTargets(funnel) {
    const targets = ["counselling", "admission", "business", "operations"];
    if (funnel === "IP Advised") targets.push("callCentre");
    else if (["MRI", "CT", "USG"].includes(funnel)) targets.push("radiology");
    else if (funnel === "Pharmacy") targets.push("pharmacy");
    else if (funnel === "Lab") targets.push("lab");
    return Array.from(new Set(targets));
  }

  function createLeadNotification(lead) {
    const notification = {
      id: "NT-" + lead.id,
      leadId: lead.id,
      targetRoles: routeNotificationTargets(lead.funnel),
      patientName: lead.patientName,
      patientId: lead.patientId,
      age: lead.age,
      sex: lead.sex,
      billingNumber: lead.billingNumber,
      phone: lead.phone,
      department: lead.department,
      doctor: lead.doctor,
      funnel: lead.funnel,
      plannedDate: lead.plannedDate,
      routeLabel: routeLabel(lead),
      createdAt: lead.createdAt
    };
    notifications.unshift(notification);
    if (!saveNotifications()) notifications.shift();
  }

  function saveLeads() {
    if (!storageReady) return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
      return true;
    } catch (error) {
      showMessage("Could not save changes in this browser. Check storage availability and try again.", true);
      return false;
    }
  }

  function makeId() {
    const now = new Date();
    const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
    return "LD-" + datePart + "-" + randomPart;
  }

  function formatDate(value) {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? escapeHtml(value) : escapeHtml(date.toLocaleString());
  }

  function parseAmount(value) {
    if (value === null || value === undefined || value === "") return null;
    const amount = Number(value);
    return Number.isFinite(amount) && amount >= 0 ? amount : null;
  }

  function formatRupees(value) {
    const amount = parseAmount(value);
    return amount === null ? "—" : new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2
    }).format(amount);
  }

  function readEvidenceFile(file) {
    if (!file) return Promise.resolve(null);
    if (!file.type || !file.type.startsWith("image/")) {
      return Promise.reject(new Error("Please select an image file for the prescription photograph."));
    }
    if (file.size > MAX_EVIDENCE_SIZE) {
      return Promise.reject(new Error("The prescription photograph must be 2 MB or smaller."));
    }
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve({
        evidenceFileName: file.name,
        evidenceMimeType: file.type,
        evidenceDataUrl: reader.result
      });
      reader.onerror = () => reject(new Error("Could not read the prescription photograph. Please try another file."));
      reader.readAsDataURL(file);
    });
  }

  function evidenceLink(lead) {
    if (!lead.evidenceDataUrl) return "";
    return '<br><a href="' + escapeHtml(lead.evidenceDataUrl) +
      '" target="_blank" rel="noopener" download="' + escapeHtml(lead.evidenceFileName || "prescription-photo") +
      '">Prescription evidence: ' + escapeHtml(lead.evidenceFileName || "View photograph") + "</a>";
  }

  function serviceFollowUpSummary(lead) {
    const funnel = leadFunnel(lead);
    if (ROUTED_FUNNELS.radiology.includes(funnel)) {
      return badge(lead.radiologyStatus || FOLLOW_UP_STATUSES[0]) + "<br>" +
        escapeHtml(lead.radiologyMember || "No follow-up member") + "<br>" +
        escapeHtml(lead.radiologyRemarks || "No follow-up remarks");
    }
    if (ROUTED_FUNNELS.pharmacy.includes(funnel)) {
      return badge(lead.pharmacyStatus || FOLLOW_UP_STATUSES[0]) + "<br>" +
        escapeHtml(lead.pharmacyMember || "No follow-up member") + "<br>" +
        escapeHtml(lead.pharmacyRemarks || "No follow-up remarks");
    }
    if (ROUTED_FUNNELS.lab.includes(funnel)) {
      return badge(lead.labStatus || FOLLOW_UP_STATUSES[0]) + "<br>" +
        escapeHtml(lead.labMember || "No follow-up member") + "<br>" +
        escapeHtml(lead.labRemarks || "No follow-up remarks");
    }
    return "Routed to Elective IP Follow-up";
  }

  function badge(status) {
    let tone = "gray";
    if (/Admitted|converted|Arrived|Completed|Handed over/.test(status)) tone = "green";
    else if (/Awaiting|pending|Follow-up|Deferred|in progress|Not reviewed/.test(status)) tone = "amber";
    else if (/not converted|Not admitted|Did not arrive|Not reachable/i.test(status)) tone = "red";
    return '<span class="pill ' + tone + '">' + escapeHtml(status || "—") + "</span>";
  }

  function matchSearch(lead, query) {
    if (!query) return true;
    const searchable = [
      lead.id, lead.patientId, lead.patientName, lead.age, lead.sex, lead.billingNumber, lead.phone, lead.department, lead.doctor,
      lead.assistant, lead.funnel, lead.advisedFor, lead.plannedDate, lead.evidenceFileName, lead.counsellingMember, lead.payerType, lead.approximatePayAmount,
      lead.coordinatorHandoffStatus, lead.coordinatorName, lead.counsellingStatus, lead.ipdStatus,
      lead.admissionMember, lead.admissionWard, lead.admissionBedNumber,
      lead.electiveIpFollowUp1Status, lead.electiveIpFollowUp1Remarks,
      lead.electiveIpFollowUp2Status, lead.electiveIpFollowUp2Remarks,
      lead.electiveIpFollowUp3Status, lead.electiveIpFollowUp3Remarks,
      lead.radiologyStatus, lead.radiologyMember, lead.radiologyRemarks,
      lead.pharmacyStatus, lead.pharmacyMember, lead.pharmacyRemarks, lead.labStatus, lead.labMember, lead.labRemarks
    ].join(" ").toLowerCase();
    return searchable.includes(query.toLowerCase());
  }

  function leadFunnel(lead) {
    return String(lead.funnel || "IP Advised").trim() || "IP Advised";
  }

  function routeLabel(lead) {
    const funnel = leadFunnel(lead);
    if (ROUTED_FUNNELS.radiology.includes(funnel)) return "Radiology";
    if (ROUTED_FUNNELS.pharmacy.includes(funnel)) return "Pharmacy";
    if (ROUTED_FUNNELS.lab.includes(funnel)) return "Lab";
    return "Elective IP Follow-up / Call Centre";
  }

  function matchesRoute(lead, viewName) {
    const routedFunnels = ROUTED_FUNNELS[viewName];
    if (!routedFunnels) return true;
    return routedFunnels.includes(leadFunnel(lead));
  }

  function localDateKey(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" +
      String(date.getDate()).padStart(2, "0");
  }

  function filteredLeads(viewName) {
    const query = byId(viewName + "Search") ? byId(viewName + "Search").value.trim() : "";
    const from = byId(viewName + "DateFrom").value;
    const to = byId(viewName + "DateTo").value;
    return leads.filter((lead) => {
      const createdDate = localDateKey(lead.createdAt);
      return matchesRoute(lead, viewName) &&
        matchSearch(lead, query) &&
        (!from || createdDate >= from) &&
        (!to || createdDate <= to) &&
        matchesModuleFilters(lead, viewName);
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function matchesModuleFilters(lead, viewName) {
    const departmentControl = byId(viewName + "Department");
    const consultantControl = byId(viewName + "Consultant");
    const payerControl = byId(viewName + "Payer");
    const counsellingStatusControl = byId(viewName + "CounsellingStatus");
    const ipdStatusControl = byId(viewName + "IpdStatus");
    const funnelControl = byId(viewName + "Funnel");
    const plannedDateFromControl = byId(viewName + "PlannedDateFrom");
    const plannedDateToControl = byId(viewName + "PlannedDateTo");
    const department = departmentControl ? departmentControl.value : "";
    const consultant = consultantControl ? consultantControl.value : "";
    const payer = payerControl ? payerControl.value : "";
    const counsellingStatus = counsellingStatusControl ? counsellingStatusControl.value : "";
    const ipdStatus = ipdStatusControl ? ipdStatusControl.value : "";
    const funnel = funnelControl ? funnelControl.value : "";
    const plannedDateFrom = plannedDateFromControl ? plannedDateFromControl.value : "";
    const plannedDateTo = plannedDateToControl ? plannedDateToControl.value : "";
    const followUpStatusControl = byId(viewName + "FollowUpStatus");
    const followUpStatus = followUpStatusControl ? followUpStatusControl.value : "";
    const followUpStatusField = viewName + "Status";
    const leadDepartment = String(lead.department || "").trim() || "Unspecified department";
    const leadConsultant = String(lead.doctor || "").trim() || "Unassigned doctor";
    const leadPayer = PAYER_TYPES.includes(lead.payerType) ? lead.payerType : "Not recorded";

    return (!department || leadDepartment === department) &&
      (!consultant || leadConsultant === consultant) &&
      (!payer || leadPayer === payer) &&
      (!funnel || leadFunnel(lead) === funnel) &&
      (!plannedDateFrom || String(lead.plannedDate || "") >= plannedDateFrom) &&
      (!plannedDateTo || String(lead.plannedDate || "") <= plannedDateTo) &&
      (!counsellingStatus || (lead.counsellingStatus || COUNSELLING_STATUSES[0]) === counsellingStatus) &&
      (!ipdStatus || (lead.ipdStatus || IPD_STATUSES[0]) === ipdStatus) &&
      (!followUpStatus || (lead[followUpStatusField] || FOLLOW_UP_STATUSES[0]) === followUpStatus);
  }

  function refreshConsultantFilters() {
    const consultants = Array.from(new Set(leads.map((lead) =>
      String(lead.doctor || "").trim() || "Unassigned doctor"
    ))).sort((a, b) => a.localeCompare(b));
    ["dashboard", "desk", "counselling", "ipd", "electiveIp", "callCentre", "report"].forEach((viewName) => {
      const select = byId(viewName + "Consultant");
      const selected = select.value;
      select.innerHTML = '<option value="">All consultants</option>' +
        consultants.map((consultant) =>
          '<option value="' + escapeHtml(consultant) + '">' + escapeHtml(consultant) + "</option>"
        ).join("");
      select.value = consultants.includes(selected) ? selected : "";
    });
  }

  function dashboardLeads() {
    return filteredLeads("dashboard");
  }

  function dashboardSummary() {
    const selectedLeads = dashboardLeads();
    const byDay = new Map();
    const byDoctor = new Map();
    const byPayer = new Map(PAYER_TYPES.concat(["Not recorded"]).map((payerType) => [
      payerType,
      { payerType, leads: 0, amountCount: 0, amountTotal: 0 }
    ]));

    selectedLeads.forEach((lead) => {
      const date = localDateKey(lead.createdAt);
      byDay.set(date, (byDay.get(date) || 0) + 1);

      const doctorName = String(lead.doctor || "").trim() || "Unassigned doctor";
      const department = String(lead.department || "").trim() || "Unspecified department";
      const doctorKey = JSON.stringify([doctorName, department]);
      const doctor = byDoctor.get(doctorKey) || {
        name: doctorName,
        department,
        generated: 0,
        converted: 0
      };
      doctor.generated += 1;
      if (lead.counsellingStatus === "Counselled - converted") doctor.converted += 1;
      byDoctor.set(doctorKey, doctor);

      const payerType = PAYER_TYPES.includes(lead.payerType) ? lead.payerType : "Not recorded";
      const payer = byPayer.get(payerType);
      payer.leads += 1;
      const amount = parseAmount(lead.approximatePayAmount);
      if (amount !== null) {
        payer.amountCount += 1;
        payer.amountTotal += amount;
      }
    });

    const daily = Array.from(byDay.entries())
      .map(([date, count]) => ({ date, count }))
      .sort((a, b) => a.date.localeCompare(b.date));
    const doctors = Array.from(byDoctor.values())
      .sort((a, b) => b.generated - a.generated || a.name.localeCompare(b.name) ||
        a.department.localeCompare(b.department));
    const payerSummary = Array.from(byPayer.values());
    const converted = selectedLeads.filter((lead) => lead.counsellingStatus === "Counselled - converted").length;
    return { selectedLeads, daily, doctors, payerSummary, converted };
  }

  function matrixYearOptions() {
    const currentYear = new Date().getFullYear();
    const years = [currentYear, currentYear - 1, currentYear - 2];
    const control = byId("conversionMatrixYear");
    if (!control) return;
    control.innerHTML = years.map((year) =>
      '<option value="' + year + '">' + year + "</option>"
    ).join("");
    control.value = String(currentYear);
  }

  function matrixMonthKeys(year) {
    const keys = [];
    for (let month = 3; month <= 10; month += 1) {
      keys.push(year + "-" + String(month + 1).padStart(2, "0"));
    }
    return keys;
  }

  function matrixMonthLabel(key) {
    const date = new Date(key + "-01T00:00:00");
    return date.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
  }

  function matrixFootfallKey(funnel, year, monthKey) {
    return (funnel || "All funnels") + ":" + year + ":" + monthKey;
  }

  function matrixFootfallValue(funnel, year, monthKey) {
    const value = Number(matrixFootfall[matrixFootfallKey(funnel, year, monthKey)]);
    return Number.isFinite(value) && value >= 0 ? value : 0;
  }

  function matrixLeadRows(funnel, year) {
    const monthKeys = matrixMonthKeys(year);
    const monthSet = new Set(monthKeys);
    const selected = leads.filter((lead) => {
      const createdMonth = localDateKey(lead.createdAt).slice(0, 7);
      return monthSet.has(createdMonth) && (!funnel || leadFunnel(lead) === funnel);
    });
    return monthKeys.map((monthKey) => {
      const generated = selected.filter((lead) =>
        localDateKey(lead.createdAt).slice(0, 7) === monthKey
      );
      const converted = generated.filter((lead) =>
        lead.counsellingStatus === "Counselled - converted"
      );
      const lost = generated.filter((lead) =>
        lead.counsellingStatus === "Counselled - not converted"
      );
      const conversions = {};
      monthKeys.forEach((key) => { conversions[key] = 0; });
      converted.forEach((lead) => {
        const conversionMonth = localDateKey(lead.updatedAt).slice(0, 7);
        if (Object.prototype.hasOwnProperty.call(conversions, conversionMonth)) {
          conversions[conversionMonth] += 1;
        }
      });
      const sameMonth = conversions[monthKey] || 0;
      const convertedCount = converted.length;
      return {
        monthKey,
        footfall: matrixFootfallValue(funnel, year, monthKey),
        generated: generated.length,
        conversions,
        overallConversion: generated.length ? convertedCount / generated.length * 100 : 0,
        sameMonthConversion: generated.length ? sameMonth / generated.length * 100 : 0,
        lost: lost.length,
        open: generated.length - convertedCount - lost.length
      };
    });
  }

  function renderConversionMatrix() {
    const funnel = byId("conversionMatrixFunnel").value;
    const year = Number(byId("conversionMatrixYear").value);
    const monthKeys = matrixMonthKeys(year);
    const rows = matrixLeadRows(funnel, year);
    const total = {
      footfall: rows.reduce((sum, row) => sum + row.footfall, 0),
      generated: rows.reduce((sum, row) => sum + row.generated, 0),
      conversions: {},
      lost: rows.reduce((sum, row) => sum + row.lost, 0),
      open: rows.reduce((sum, row) => sum + row.open, 0)
    };
    monthKeys.forEach((key) => {
      total.conversions[key] = rows.reduce((sum, row) => sum + row.conversions[key], 0);
    });
    const totalConverted = monthKeys.reduce((sum, key) =>
      sum + total.conversions[key], 0
    );
    const sameMonthConverted = rows.reduce((sum, row) =>
      sum + row.conversions[row.monthKey], 0
    );
    const overallConversion = total.generated ? totalConverted / total.generated * 100 : 0;
    const sameMonthConversion = total.generated ? sameMonthConverted / total.generated * 100 : 0;

    const headers = ["MONTH", "OP CONSULTS", "LEADS GENERATED"]
      .concat(monthKeys.map((key) =>
        matrixMonthLabel(key).slice(0, 3).toUpperCase()
      ))
      .concat(["OVERALL CONVERSION %", "SAME MONTH CONV % OVERALL", "LOST LEADS", "OPEN LEADS"]);
    const rowHtml = rows.map((row) =>
      '<tr><td data-label="MONTH">' + escapeHtml(matrixMonthLabel(row.monthKey)) +
      '</td><td data-label="OP CONSULTS"><input class="matrix-footfall" type="number" min="0" step="1" ' +
      'data-footfall-month="' + escapeHtml(row.monthKey) + '" value="' + row.footfall + '"></td>' +
      '<td data-label="LEADS GENERATED">' + row.generated + "</td>" +
      monthKeys.map((key) => '<td>' + row.conversions[key] + "</td>").join("") +
      '<td data-label="OVERALL CONVERSION %">' + row.overallConversion.toFixed(1) + "%" +
      '</td><td data-label="SAME MONTH CONV % OVERALL">' + row.sameMonthConversion.toFixed(1) + "%" +
      '</td><td data-label="LOST LEADS">' + row.lost +
      '</td><td data-label="OPEN LEADS">' + row.open + "</td></tr>"
    ).join("");
    const totalHtml = '<tr class="matrix-total"><td>TOTAL</td><td>' + total.footfall +
      '</td><td>' + total.generated + "</td>" +
      monthKeys.map((key) => "<td>" + total.conversions[key] + "</td>").join("") +
      '<td>' + overallConversion.toFixed(1) + "%" +
      '</td><td>' + sameMonthConversion.toFixed(1) + "%" +
      '</td><td>' + total.lost + '</td><td>' + total.open + "</td></tr>";
    byId("conversionMatrixTable").innerHTML = '<div class="table-wrap"><table class="matrix-table"><thead><tr>' +
      headers.map((header) => "<th>" + escapeHtml(header) + "</th>").join("") +
      "</tr></thead><tbody>" + rowHtml + totalHtml + "</tbody></table></div>";
  }

  function updateMatrixFootfall(input) {
    const funnel = byId("conversionMatrixFunnel").value;
    const year = byId("conversionMatrixYear").value;
    const value = Number(input.value);
    if (!Number.isFinite(value) || value < 0) {
      showMessage("OP footfall must be zero or more.", true);
      input.value = String(matrixFootfallValue(funnel, year, input.dataset.footfallMonth));
      return;
    }
    matrixFootfall[matrixFootfallKey(funnel, year, input.dataset.footfallMonth)] = value;
    saveMatrixFootfall();
    renderConversionMatrix();
  }

  function dashboardAnalysisRows(type) {
    const rows = new Map();
    dashboardLeads().forEach((lead) => {
      const date = localDateKey(lead.createdAt);
      let key;
      let label;
      if (type === "doctor") {
        const doctor = String(lead.doctor || "").trim() || "Unassigned doctor";
        const department = String(lead.department || "").trim() || "Unspecified department";
        key = JSON.stringify([doctor, department]);
        label = doctor + " • " + department;
      } else if (type === "date") {
        key = date || "Unspecified date";
        label = date ? new Date(date + "T00:00:00").toLocaleDateString() : "Unspecified date";
      } else if (type === "month") {
        key = date ? date.slice(0, 7) : "Unspecified month";
        label = date ?
          new Date(date.slice(0, 7) + "-01T00:00:00").toLocaleDateString(undefined, {
            year: "numeric",
            month: "long"
          }) : "Unspecified month";
      } else {
        key = String(lead.department || "").trim() || "Unspecified department";
        label = key;
      }
      const row = rows.get(key) || { key, label, leads: 0, converted: 0, admitted: 0 };
      row.leads += 1;
      if (lead.counsellingStatus === "Counselled - converted") row.converted += 1;
      if (lead.ipdStatus === "Admitted") row.admitted += 1;
      rows.set(key, row);
    });
    return Array.from(rows.values()).sort((a, b) => {
      if (type === "date" || type === "month") return a.key.localeCompare(b.key);
      return b.leads - a.leads || a.label.localeCompare(b.label);
    });
  }

  function renderDashboardAnalysis() {
    const type = byId("dashboardAnalysis").value || "department";
    const rows = dashboardAnalysisRows(type);
    if (!rows.length) {
      byId("dashboardAnalysisChart").innerHTML = emptyTable("No leads found for the selected filters.");
      byId("dashboardAnalysisTable").innerHTML = "";
      return;
    }
    const maximum = Math.max.apply(null, rows.map((row) => row.leads));
    byId("dashboardAnalysisChart").innerHTML = rows.map((row) => {
      const width = Math.max(4, Math.round(row.leads / maximum * 100));
      return '<div class="bar-row"><span class="bar-label" title="' + escapeHtml(row.label) + '">' +
        escapeHtml(row.label) + '</span><div class="bar-track" aria-label="' + row.leads +
        ' leads"><div class="bar-fill" style="width:' + width + '%"></div></div><span class="bar-count">' +
        row.leads + "</span></div>";
    }).join("");
    byId("dashboardAnalysisTable").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      "<th>Analysis item</th><th>Leads generated</th><th>Counselling converted</th><th>Admitted</th><th>Conversion rate</th>" +
      "</tr></thead><tbody>" + rows.map((row) => {
        const rate = row.leads ? row.converted / row.leads * 100 : 0;
        return '<tr><td data-label="Analysis item">' + escapeHtml(row.label) +
          '</td><td data-label="Leads generated">' + row.leads +
          '</td><td data-label="Counselling converted">' + row.converted +
          '</td><td data-label="Admitted">' + row.admitted +
          '</td><td data-label="Conversion rate">' + rate.toFixed(1) + "%</td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  function moduleAnalysisValue(lead, type, viewName) {
    const date = localDateKey(lead.createdAt);
    if (type === "doctor") {
      return String(lead.doctor || "").trim() || "Unassigned doctor";
    }
    if (type === "funnel") {
      return leadFunnel(lead);
    }
    if (type === "age") {
      return lead.age == null ? "Unspecified age" : String(lead.age);
    }
    if (type === "sex") {
      return String(lead.sex || "").trim() || "Unspecified sex";
    }
    if (type === "billingNumber") {
      return String(lead.billingNumber || "").trim() || "Unspecified billing number";
    }
    if (type === "counsellingStatus") {
      return lead.counsellingStatus || COUNSELLING_STATUSES[0];
    }
    if (type === "payer") {
      return PAYER_TYPES.includes(lead.payerType) ? lead.payerType : "Not recorded";
    }
    if (type === "arrival") {
      return lead.arrivalStatus || ARRIVAL_STATUSES[0];
    }
    if (type === "coordinatorHandoff") {
      return lead.coordinatorHandoffStatus || COORDINATOR_HANDOFF_STATUSES[0];
    }
    if (type === "admissionStatus") {
      return lead.ipdStatus || IPD_STATUSES[0];
    }
    if (type === "followUpStatus") {
      return lead[viewName + "Status"] || FOLLOW_UP_STATUSES[0];
    }
    if (/^stage[123]$/.test(type)) {
      const stage = type.slice(-1);
      return lead["electiveIpFollowUp" + stage + "Status"] || FOLLOW_UP_STATUSES[0];
    }
    if (type === "date") {
      return date || "Unspecified date";
    }
    if (type === "month") {
      return date ? date.slice(0, 7) : "Unspecified month";
    }
    return String(lead.department || "").trim() || "Unspecified department";
  }

  function moduleAnalysisRows(viewName, type) {
    const rows = new Map();
    filteredLeads(viewName).forEach((lead) => {
      const key = moduleAnalysisValue(lead, type, viewName);
      const row = rows.get(key) || {
        key,
        label: key,
        leads: 0,
        converted: 0,
        admitted: 0,
        completed: 0
      };
      row.leads += 1;
      if (lead.counsellingStatus === "Counselled - converted") row.converted += 1;
      if (lead.ipdStatus === "Admitted") row.admitted += 1;
      if (viewName === "counselling" && /^Counselled/.test(lead.counsellingStatus || "")) {
        row.completed += 1;
      } else if (viewName === "ipd" && lead.ipdStatus && lead.ipdStatus !== "Not reviewed") {
        row.completed += 1;
      } else if ((viewName === "electiveIp" || viewName === "callCentre") &&
        lead.electiveIpFollowUp3Status === "Completed") {
        row.completed += 1;
      } else if (["radiology", "pharmacy", "lab"].includes(viewName) &&
        lead[viewName + "Status"] === "Completed") {
        row.completed += 1;
      }
      rows.set(key, row);
    });
    return Array.from(rows.values()).sort((a, b) => {
      if (type === "date" || type === "month") return a.key.localeCompare(b.key);
      return b.leads - a.leads || a.label.localeCompare(b.label);
    }).map((row) => {
      if (type === "date" && row.key !== "Unspecified date") {
        row.label = new Date(row.key + "T00:00:00").toLocaleDateString();
      } else if (type === "month" && row.key !== "Unspecified month") {
        row.label = new Date(row.key + "-01T00:00:00").toLocaleDateString(undefined, {
          year: "numeric",
          month: "long"
        });
      }
      return row;
    });
  }

  function renderModuleAnalysis(viewName) {
    const control = byId(viewName + "Analysis");
    if (!control) return;
    const type = control.value || "department";
    const rows = moduleAnalysisRows(viewName, type);
    const chart = byId(viewName + "AnalysisChart");
    const table = byId(viewName + "AnalysisTable");
    if (!rows.length) {
      chart.innerHTML = emptyTable("No leads found for the selected filters.");
      table.innerHTML = "";
      return;
    }
    const maximum = Math.max.apply(null, rows.map((row) => row.leads));
    chart.innerHTML = rows.map((row) => {
      const width = Math.max(4, Math.round(row.leads / maximum * 100));
      return '<div class="bar-row"><span class="bar-label" title="' + escapeHtml(row.label) + '">' +
        escapeHtml(row.label) + '</span><div class="bar-track" aria-label="' + row.leads +
        ' leads"><div class="bar-fill" style="width:' + width + '%"></div></div><span class="bar-count">' +
        row.leads + "</span></div>";
    }).join("");
    table.innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      "<th>Analysis item</th><th>Leads</th><th>Counselling converted</th><th>Admitted</th><th>Completed</th>" +
      "</tr></thead><tbody>" + rows.map((row) =>
        '<tr><td data-label="Analysis item">' + escapeHtml(row.label) +
        '</td><td data-label="Leads">' + row.leads +
        '</td><td data-label="Counselling converted">' + row.converted +
        '</td><td data-label="Admitted">' + row.admitted +
        '</td><td data-label="Completed">' + row.completed + "</td></tr>"
      ).join("") + "</tbody></table></div>";
  }

  function renderDashboard() {
    const summary = dashboardSummary();
    byId("dashboardLeadTotal").textContent = summary.selectedLeads.length;
    byId("dashboardConvertedTotal").textContent = summary.converted;
    renderDashboardAnalysis();

    if (!summary.daily.length) {
      byId("dailyLeadChart").innerHTML = emptyTable("No leads found for the selected date range.");
    } else {
      const maximum = Math.max.apply(null, summary.daily.map((day) => day.count));
      byId("dailyLeadChart").innerHTML = summary.daily.map((day) => {
        const labelDate = new Date(day.date + "T00:00:00").toLocaleDateString();
        const width = Math.max(4, Math.round(day.count / maximum * 100));
        return '<div class="bar-row"><span class="bar-label" title="' + escapeHtml(labelDate) + '">' +
          escapeHtml(labelDate) + '</span><div class="bar-track" aria-label="' + day.count +
          ' leads"><div class="bar-fill" style="width:' + width + '%"></div></div><span class="bar-count">' +
          day.count + "</span></div>";
      }).join("");
    }

    if (!summary.doctors.length) {
      byId("doctorLeadTable").innerHTML = emptyTable("No consultant doctor leads found for the selected date range.");
    } else {
      byId("doctorLeadTable").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
        "<th>Consultant doctor</th><th>Department</th><th>IPD leads generated</th><th>Leads converted</th><th>Conversion rate</th>" +
        "</tr></thead><tbody>" + summary.doctors.map((doctor) => {
          const rate = doctor.generated ? (doctor.converted / doctor.generated * 100) : 0;
          return '<tr><td data-label="Consultant doctor">' + escapeHtml(doctor.name) +
            '</td><td data-label="Department">' + escapeHtml(doctor.department) +
            '</td><td data-label="IPD leads generated">' + doctor.generated +
            '</td><td data-label="Leads converted">' + doctor.converted +
            '</td><td data-label="Conversion rate">' + rate.toFixed(1) + "%</td></tr>";
        }).join("") + "</tbody></table></div>";
    }

    renderPayerSummary(summary);
  }

  function renderPayerSummary(summary) {
    if (!summary.selectedLeads.length) {
      byId("payerSummaryTable").innerHTML = emptyTable("No financial estimates found for the selected date range.");
      return;
    }
    byId("payerSummaryTable").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      "<th>Payer type</th><th>Leads</th><th>Amounts recorded</th><th>Approximate amount total</th>" +
      "</tr></thead><tbody>" + summary.payerSummary.map((payer) =>
        '<tr><td data-label="Payer type">' + escapeHtml(payer.payerType) +
        '</td><td data-label="Leads">' + payer.leads +
        '</td><td data-label="Amounts recorded">' + payer.amountCount +
        '</td><td data-label="Approximate amount total">' +
        (payer.amountCount ? formatRupees(payer.amountTotal) : "—") + "</td></tr>"
      ).join("") + "</tbody></table></div>";
  }

  function exportDashboardCsv() {
    const summary = dashboardSummary();
    const headers = ["Report type", "Date", "Consultant doctor", "Department", "IPD leads generated", "Leads converted", "Conversion rate (%)", "Payer type", "Amounts recorded", "Approximate amount total (INR)"];
    const rows = [headers.map(csvCell).join(",")];
    summary.daily.forEach((day) => {
      rows.push([
        "Daily leads", day.date, "", "", day.count, "", "", "", "", ""
      ].map(csvCell).join(","));
    });
    summary.doctors.forEach((doctor) => {
      const rate = doctor.generated ? (doctor.converted / doctor.generated * 100) : 0;
      rows.push([
        "Doctor summary", "", doctor.name, doctor.department, doctor.generated, doctor.converted, rate.toFixed(1), "", "", ""
      ].map(csvCell).join(","));
    });
    summary.payerSummary.forEach((payer) => {
      rows.push([
        "Payer summary", "", "", "", payer.leads, "", "", payer.payerType,
        payer.amountCount, payer.amountCount ? payer.amountTotal.toFixed(2) : ""
      ].map(csvCell).join(","));
    });
    const blob = new Blob(["\uFEFF", rows.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "opd-ipd-dashboard-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  function demoDate(offset) {
    const date = new Date();
    date.setHours(10, 0, 0, 0);
    date.setDate(date.getDate() + offset);
    return date.toISOString();
  }

  function loadDemoData() {
    if (!storageReady) return;
    const now = new Date().toISOString();
    const samples = [
      { id: "DEMO-LEAD-001", patientId: "DEMO-UHID-001", patientName: "Demo Patient One", age: 45, sex: "Male", billingNumber: "DEMO-BILL-101", phone: "000-000-0101", doctor: "Dr. Ananya Shah", offset: -4, funnel: "IP Advised", plannedDate: "2026-12-14", counsellingStatus: "Counselled - converted", ipdStatus: "Admitted", payerType: "Cash", approximatePayAmount: 100000 },
      { id: "DEMO-LEAD-002", patientId: "DEMO-UHID-002", patientName: "Demo Patient Two", age: 38, sex: "Female", billingNumber: "DEMO-BILL-102", phone: "000-000-0102", doctor: "Dr. Ananya Shah", offset: -3, funnel: "MRI", plannedDate: "2026-12-15", counsellingStatus: "Counselled - not converted", ipdStatus: "Not admitted", payerType: "Insurance", approximatePayAmount: 250000 },
      { id: "DEMO-LEAD-003", patientId: "DEMO-UHID-003", patientName: "Demo Patient Three", age: 62, sex: "Male", billingNumber: "DEMO-BILL-103", phone: "000-000-0103", doctor: "Dr. Vikram Rao", offset: -2, funnel: "CT", plannedDate: "2026-12-16", counsellingStatus: "Counselled - converted", ipdStatus: "Admitted", payerType: "Corporate", approximatePayAmount: 180000 },
      { id: "DEMO-LEAD-004", patientId: "DEMO-UHID-004", patientName: "Demo Patient Four", age: 29, sex: "Female", billingNumber: "DEMO-BILL-104", phone: "000-000-0104", doctor: "Dr. Vikram Rao", offset: -1, funnel: "Pharmacy", plannedDate: "2026-12-17", counsellingStatus: "Arrived - counselling pending", ipdStatus: "Follow-up required", payerType: "Insurance", approximatePayAmount: null },
      { id: "DEMO-LEAD-005", patientId: "DEMO-UHID-005", patientName: "Demo Patient Five", age: 51, sex: "Other", billingNumber: "DEMO-BILL-105", phone: "000-000-0105", doctor: "Dr. Meera Iyer", offset: 0, funnel: "Lab", plannedDate: "2026-12-18", counsellingStatus: "Counselled - converted", ipdStatus: "Admitted", payerType: "Cash", approximatePayAmount: 85000 }
    ].map((sample) => {
      const createdAt = demoDate(sample.offset);
      return {
        id: sample.id,
        patientId: sample.patientId,
        patientName: sample.patientName,
        age: sample.age,
        sex: sample.sex,
        billingNumber: sample.billingNumber,
        phone: sample.phone,
        department: "General Medicine",
        doctor: sample.doctor,
        assistant: "Demo OPD Assistant",
        funnel: sample.funnel,
        plannedDate: sample.plannedDate,
        deskRemarks: "Demo record - fictional data",
        coordinatorHandoffStatus: sample.counsellingStatus === "Awaiting patient" ?
          COORDINATOR_HANDOFF_STATUSES[0] : COORDINATOR_HANDOFF_STATUSES[2],
        coordinatorName: sample.counsellingStatus === "Awaiting patient" ? "" : "Demo OP Coordinator",
        arrivalStatus: sample.counsellingStatus === "Awaiting patient" ? "Awaiting arrival" : "Arrived",
        counsellingStatus: sample.counsellingStatus,
        counsellingRemarks: "Demo counselling update",
        counsellingMember: sample.counsellingStatus.startsWith("Counselled") ? "Demo Counsellor" : "",
        payerType: sample.payerType,
        approximatePayAmount: sample.approximatePayAmount,
        ipdStatus: sample.ipdStatus,
        ipdRemarks: "Demo IPD follow-up",
        createdAt,
        updatedAt: now,
        isDemo: true
      };
    });
    const existingIds = new Set(leads.map((lead) => lead.id));
    const additions = samples.filter((sample) => !existingIds.has(sample.id));
    if (!additions.length) {
      showMessage("Demo data is already loaded.");
      return;
    }
    const previousLeads = leads;
    leads = additions.concat(leads);
    if (!saveLeads()) {
      leads = previousLeads;
      return;
    }
    render();
    showMessage(additions.length + " demo leads added. Existing leads were not changed.");
  }

  function removeDemoData() {
    if (!storageReady) return;
    const demoCount = leads.filter((lead) => lead.isDemo === true).length;
    if (!demoCount) {
      showMessage("There are no demo records to remove.");
      return;
    }
    if (!window.confirm("Remove " + demoCount + " demo lead(s)? Other leads will not be changed.")) return;
    const previousLeads = leads;
    leads = leads.filter((lead) => lead.isDemo !== true);
    if (!saveLeads()) {
      leads = previousLeads;
      return;
    }
    render();
    showMessage(demoCount + " demo lead(s) removed.");
  }

  function selectOptions(values, selected) {
    return values.map((value) =>
      '<option value="' + escapeHtml(value) + '"' + (value === selected ? " selected" : "") + ">" +
      escapeHtml(value) + "</option>"
    ).join("");
  }

  function emptyTable(message) {
    return '<div class="empty">' + escapeHtml(message) + "</div>";
  }

  function patientDetails(lead) {
    return "<br>Age: " + escapeHtml(lead.age == null ? "Not recorded" : lead.age) +
      " • Sex: " + escapeHtml(lead.sex || "Not recorded") +
      " • Billing: " + escapeHtml(lead.billingNumber || "Not recorded");
  }

  function canDeletePatient() {
    return ["business", "operations", "counselling"].includes(currentRole);
  }

  function deletePatientButton(leadId, label) {
    if (!canDeletePatient()) return "";
    return '<button class="btn danger mini" type="button" data-delete-lead-id="' +
      escapeHtml(leadId) + '" aria-label="' + escapeHtml(label || "Delete patient") +
      '">' + escapeHtml(label || "Delete patient") + "</button>";
  }

  function deletePatient(leadId) {
    if (!canDeletePatient()) {
      showMessage("Your role does not have permission to delete patient data.", true);
      return;
    }
    const lead = leads.find((item) => item.id === leadId);
    if (!lead) {
      showMessage("This patient could not be found. Refresh the page and try again.", true);
      return;
    }
    const patientLabel = lead.patientName || lead.patientId || lead.id;
    if (!window.confirm('Delete patient "' + patientLabel +
      '"? This permanently removes their lead and all updates.')) return;
    const previousLeads = leads;
    leads = leads.filter((item) => item.id !== leadId);
    if (!saveLeads()) {
      leads = previousLeads;
      return;
    }
    closeLeadEditor();
    render();
    showMessage("Patient " + patientLabel + " and all associated data were deleted.");
  }

  function editorButton(kind, leadId, label) {
    return '<button class="file-view-btn" type="button" data-open-editor="' +
      escapeHtml(kind) + '" data-lead-id="' + escapeHtml(leadId) +
      '" aria-label="' + escapeHtml(label || "View / edit remarks") +
      '" title="' + escapeHtml(label || "View / edit remarks") +
      '">&#128196;</button>';
  }

  function counsellingEditorForm(lead) {
    return '<form data-update-form="counselling" data-lead-id="' + escapeHtml(lead.id) + '">' +
      '<div class="field"><label>OP coordinator handoff status</label><select name="coordinatorHandoffStatus">' +
      selectOptions(COORDINATOR_HANDOFF_STATUSES, lead.coordinatorHandoffStatus || COORDINATOR_HANDOFF_STATUSES[0]) +
      "</select></div>" +
      '<div class="field"><label>OP coordinator name</label><input name="coordinatorName" value="' +
      escapeHtml(lead.coordinatorName || "") + '" placeholder="Coordinator name"></div>' +
      '<div class="field"><label>Patient arrival</label><select name="arrivalStatus">' +
      selectOptions(ARRIVAL_STATUSES, lead.arrivalStatus || ARRIVAL_STATUSES[0]) + "</select></div>" +
      '<div class="field"><label>Counselling status</label><select name="counsellingStatus">' +
      selectOptions(COUNSELLING_STATUSES, lead.counsellingStatus || COUNSELLING_STATUSES[0]) + "</select></div>" +
      '<div class="field"><label>Payer type</label><select name="payerType">' +
      '<option value=""' + (PAYER_TYPES.includes(lead.payerType) ? "" : " selected") + '>Not recorded</option>' +
      selectOptions(PAYER_TYPES, lead.payerType) + "</select></div>" +
      '<div class="field"><label>Approximate pay amount (₹)</label><input name="approximatePayAmount" type="number" min="0" step="0.01" value="' +
      escapeHtml(lead.approximatePayAmount == null ? "" : lead.approximatePayAmount) +
      '" placeholder="Amount in rupees"></div>' +
      '<div class="field"><label>Counselling member name</label><input name="counsellingMember" value="' +
      escapeHtml(lead.counsellingMember || "") + '" placeholder="Name of the counsellor"></div>' +
      '<div class="field"><label>Remarks</label><textarea name="counsellingRemarks" rows="4" placeholder="Outcome or follow-up notes">' +
      escapeHtml(lead.counsellingRemarks || "") + "</textarea></div>" +
      '<div class="actions"><button class="btn" type="submit">Save counselling update</button>' +
      deletePatientButton(lead.id, "Delete patient") + "</div></form>";
  }

  function ipdEditorForm(lead) {
    const wardOptions = ADMISSION_WARDS.map((ward) =>
      '<option value="' + escapeHtml(ward) + '"' +
      (ward === lead.admissionWard ? " selected" : "") + ">" + escapeHtml(ward) + "</option>"
    ).join("");
    return '<form data-update-form="ipd" data-lead-id="' + escapeHtml(lead.id) + '">' +
      '<div class="field"><label>Admission status *</label><select name="ipdStatus" required>' +
      selectOptions(IPD_STATUSES, lead.ipdStatus || IPD_STATUSES[0]) + "</select></div>" +
      '<div class="field"><label>Ward</label><select name="admissionWard">' +
      '<option value="">Select ward</option>' + wardOptions + "</select></div>" +
      '<div class="field"><label>Bed number</label><input name="admissionBedNumber" value="' +
      escapeHtml(lead.admissionBedNumber || "") + '" placeholder="Bed number"></div>' +
      '<div class="field"><label>Admission Department member *</label><input name="admissionMember" required value="' +
      escapeHtml(lead.admissionMember || "") + '" placeholder="Name of updater"></div>' +
      '<div class="field"><label>Admission remarks</label><textarea name="ipdRemarks" rows="4" placeholder="Admission details">' +
      escapeHtml(lead.ipdRemarks || "") + "</textarea></div>" +
      '<button class="btn green" type="submit">Save admission status</button></form>';
  }

  function followUpEditorForm(viewName, moduleName, lead) {
    const statusField = viewName + "Status";
    const memberField = viewName + "Member";
    const remarksField = viewName + "Remarks";
    return '<form data-update-form="' + escapeHtml(viewName) + '" data-lead-id="' +
      escapeHtml(lead.id) + '">' +
      '<div class="field"><label>Follow-up status</label><select name="followUpStatus">' +
      selectOptions(FOLLOW_UP_STATUSES, lead[statusField] || FOLLOW_UP_STATUSES[0]) + "</select></div>" +
      '<div class="field"><label>Follow-up member</label><input name="followUpMember" value="' +
      escapeHtml(lead[memberField] || "") + '" placeholder="Member name"></div>' +
      '<div class="field"><label>Follow-up remarks</label><textarea name="followUpRemarks" rows="4" placeholder="Call, scheduling or service update">' +
      escapeHtml(lead[remarksField] || "") + "</textarea></div>" +
      '<button class="btn green" type="submit">Save ' + escapeHtml(moduleName) +
      " follow-up</button></form>";
  }

  function openLeadEditor(kind, leadId) {
    const lead = leads.find((item) => item.id === leadId);
    if (!lead) {
      showMessage("This lead could not be found. Refresh the page and try again.", true);
      return;
    }
    const titles = {
      counselling: "Financial Counselling remarks",
      ipd: "Admission status",
      electiveIp: "Elective IP follow-up",
      radiology: "Radiology follow-up",
      pharmacy: "Pharmacy follow-up",
      lab: "Lab follow-up"
    };
    let content = "";
    if (kind === "counselling") content = counsellingEditorForm(lead);
    else if (kind === "ipd") content = ipdEditorForm(lead);
    else if (kind === "electiveIp") {
      content = renderElectiveIpStage(lead, 1) + renderElectiveIpStage(lead, 2) +
        renderElectiveIpStage(lead, 3) + electiveIpFinalForm(lead);
    } else if (["radiology", "pharmacy", "lab"].includes(kind)) {
      content = followUpEditorForm(kind, kind.charAt(0).toUpperCase() + kind.slice(1), lead);
    } else {
      showMessage("Unknown remarks editor.", true);
      return;
    }
    byId("leadEditorTitle").textContent = titles[kind] || "View / edit remarks";
    byId("leadEditorBody").innerHTML = content;
    translatePage(document.documentElement.lang);
    byId("leadEditorDialog").showModal();
  }

  function closeLeadEditor() {
    const dialog = byId("leadEditorDialog");
    if (dialog.open) dialog.close();
  }

  function renderRecentLeads() {
    const recent = filteredLeads("desk").slice(0, 5);
    if (!recent.length) {
      byId("recentLeads").innerHTML = emptyTable("No leads yet. Generate the first lead above.");
      return;
    }
    byId("recentLeads").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      "<th>Lead / patient</th><th>Department</th><th>Funnel / routed module</th><th>Created</th><th>Counselling</th><th>IPD</th>" +
      "</tr></thead><tbody>" + recent.map((lead) =>
        '<tr><td data-label="Lead / patient"><strong>' + escapeHtml(lead.id) + "</strong><br>" + escapeHtml(lead.patientName) +
        '<br><span class="muted">' + escapeHtml(lead.patientId) + "</span><br>" + escapeHtml(lead.phone) +
        patientDetails(lead) +
        '</td><td data-label="Department">' + escapeHtml(lead.department) +
        '</td><td data-label="Funnel / route">' + escapeHtml(leadFunnel(lead)) + '<br><span class="muted">' +
        escapeHtml(routeLabel(lead)) + '</span></td><td data-label="Created">' + formatDate(lead.createdAt) +
        '</td><td data-label="Counselling">' + badge(lead.counsellingStatus) +
        '</td><td data-label="Admission">' + badge(lead.ipdStatus) + "</td></tr>"
      ).join("") + "</tbody></table></div>";
  }

  function renderCounselling() {
    const rows = filteredLeads("counselling");
    byId("counsellingCount").textContent = rows.length + " lead" + (rows.length === 1 ? "" : "s");
    if (!rows.length) {
      byId("counsellingTable").innerHTML = emptyTable("No matching leads. Leads captured in Lead Capture will appear here.");
      return;
    }
    byId("counsellingTable").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      "<th>Patient / lead</th><th>OPD hand-off</th><th>Coordinator handoff</th><th>Arrival</th><th>Counselling outcome</th><th>Remarks / update</th>" +
      "</tr></thead><tbody>" + rows.map((lead) =>
        '<tr><td data-label="Patient / lead"><strong>' + escapeHtml(lead.patientName) + "</strong><br>" +
        escapeHtml(lead.patientId) + "<br>" + escapeHtml(lead.phone) + patientDetails(lead) +
        '<br><span class="muted">' + escapeHtml(lead.id) + "</span>" +
        '</td><td data-label="OPD hand-off">' +
        escapeHtml(lead.department) + "<br>Dr. " + escapeHtml(lead.doctor) +
        "<br>Funnel: " + escapeHtml(leadFunnel(lead)) +
        "<br>Advised For: " + escapeHtml(lead.advisedFor || "Not recorded") +
        "<br>Planned date: " + escapeHtml(lead.plannedDate || "Not recorded") + '</td><td data-label="Coordinator handoff">' +
        badge(lead.coordinatorHandoffStatus || COORDINATOR_HANDOFF_STATUSES[0]) +
        "<br>Coordinator: " + escapeHtml(lead.coordinatorName || "Not recorded") +
        '</td><td data-label="Arrival">' + badge(lead.arrivalStatus || "Awaiting arrival") +
        '</td><td data-label="Counselling outcome">' + badge(lead.counsellingStatus || "Awaiting patient") +
        '</td><td data-label="Remarks / update">' +
        editorButton("counselling", lead.id, "View / edit counselling remarks") + "</td></tr>"
      ).join("") + "</tbody></table></div>";
  }

  function renderIpd() {
    const rows = filteredLeads("ipd").filter((lead) =>
      lead.counsellingStatus === "Counselled - converted"
    );
    byId("ipdCount").textContent = rows.length + " lead" + (rows.length === 1 ? "" : "s");
    if (!rows.length) {
      byId("ipdTable").innerHTML = emptyTable("No counselling-converted leads are awaiting admission.");
      return;
    }
    byId("ipdTable").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      "<th>Patient / lead</th><th>Financial counselling</th><th>Admission status</th><th>Ward / bed</th><th>Admission update</th>" +
      "</tr></thead><tbody>" + rows.map((lead) =>
        '<tr><td data-label="Patient / lead"><strong>' + escapeHtml(lead.patientName) + "</strong><br>" +
        escapeHtml(lead.patientId) + '<br><span class="muted">' + escapeHtml(lead.id) + "</span>" +
        (lead.phone ? "<br>" + escapeHtml(lead.phone) : "") + patientDetails(lead) +
        '</td><td data-label="Financial counselling">' +
        badge(lead.counsellingStatus || "Awaiting patient") + "<br>Counselling member: " +
        escapeHtml(lead.counsellingMember || "Not recorded") + "<br>Payer: " +
        escapeHtml(PAYER_TYPES.includes(lead.payerType) ? lead.payerType : "Not recorded") +
        "<br>Approximate pay: " + escapeHtml(formatRupees(lead.approximatePayAmount)) +
        '</td><td data-label="Admission status">' + badge(lead.ipdStatus || "Not reviewed") +
        '</td><td data-label="Ward / bed">' +
        escapeHtml(lead.admissionWard || "Ward not selected") + "<br>" +
        escapeHtml(lead.admissionBedNumber || "Bed not recorded") +
        '</td><td data-label="Admission update">' +
        editorButton("ipd", lead.id, "View / edit admission status") + "</td></tr>"
      ).join("") + "</tbody></table></div>";
  }

  function electiveIpStageCompleted(lead, stage) {
    const status = lead["electiveIpFollowUp" + stage + "Status"];
    const remarks = lead["electiveIpFollowUp" + stage + "Remarks"];
    return status === "Completed" && String(remarks || "").trim() !== "";
  }

  function electiveIpStageUnlocked(lead, stage) {
    if (stage === 1) return true;
    return electiveIpStageCompleted(lead, stage - 1);
  }

  function electiveIpDeadline(lead, stage) {
    const created = new Date(lead.createdAt);
    if (Number.isNaN(created.getTime())) return null;
    const deadline = new Date(created);
    if (stage === 1) deadline.setHours(deadline.getHours() + 24);
    else deadline.setDate(deadline.getDate() + (stage === 2 ? 3 : 5));
    return deadline;
  }

  function renderElectiveIpStage(lead, stage) {
    const statusField = "electiveIpFollowUp" + stage + "Status";
    const remarksField = "electiveIpFollowUp" + stage + "Remarks";
    const unlocked = electiveIpStageUnlocked(lead, stage);
    const deadline = electiveIpDeadline(lead, stage);
    const completed = electiveIpStageCompleted(lead, stage);
    const deadlineText = deadline ? formatDate(deadline.toISOString()) : "Deadline unavailable";
    const deadlineState = completed ? "Completed" :
      (deadline && Date.now() > deadline.getTime() ? "Overdue" : "Pending");
    const stageLabels = {
      1: "1st follow-up - within 24 hours",
      2: "2nd follow-up - within 3 days",
      3: "3rd follow-up - within 5 days"
    };
    const disabled = unlocked ? "" : " disabled";
    const lockText = unlocked ? "" :
      '<p class="muted">Locked. Complete the previous follow-up with remarks first.</p>';
    return '<div class="field" style="margin-top:10px;padding:10px;border:1px solid #dce6ef;border-radius:8px">' +
      "<strong>" + stageLabels[stage] + "</strong><br>" +
      '<span class="muted">Deadline: ' + deadlineText + " • " + deadlineState + "</span>" +
      lockText +
      '<form data-update-form="electiveIpFollowUp" data-stage="' + stage +
      '" data-lead-id="' + escapeHtml(lead.id) + '">' +
      '<div class="field" style="margin-top:7px"><label>Follow-up status</label><select name="followUpStatus"' +
      disabled + ">" + selectOptions(FOLLOW_UP_STATUSES, lead[statusField] || FOLLOW_UP_STATUSES[0]) +
      "</select></div>" +
      '<div class="field" style="margin-top:7px"><label>Follow-up remarks *</label><textarea name="followUpRemarks" rows="2" required' +
      disabled + ">" + escapeHtml(lead[remarksField] || "") + "</textarea></div>" +
      '<button class="btn mini green" type="submit" style="margin-top:7px"' + disabled +
      ">Save follow-up</button></form></div>";
  }

  function electiveIpFinalForm(lead) {
    const finalUnlocked = electiveIpStageCompleted(lead, 3);
    const disabled = finalUnlocked ? "" : " disabled";
    const lockText = finalUnlocked ? "" :
      '<p class="muted">Locked. Complete the 3rd follow-up with remarks first.</p>';
    return '<div class="field" style="margin-top:10px;padding:10px;border:1px solid #dce6ef;border-radius:8px">' +
      "<strong>Final patient status</strong>" + lockText +
      '<form data-update-form="electiveIpStatus" data-lead-id="' + escapeHtml(lead.id) + '">' +
      '<div class="field" style="margin-top:7px"><label>Final patient status</label><select name="ipdStatus"' +
      disabled + ">" + selectOptions(IPD_STATUSES, lead.ipdStatus || IPD_STATUSES[0]) +
      "</select></div>" +
      '<div class="field" style="margin-top:7px"><label>Final status remarks</label><textarea name="ipdRemarks" rows="3"' +
      disabled + ">" + escapeHtml(lead.ipdRemarks || "") + "</textarea></div>" +
      '<button class="btn mini green" type="submit" style="margin-top:7px"' + disabled +
      ">Update patient status</button></form></div>";
  }

  function renderElectiveIpModule(viewName) {
    const rows = filteredLeads(viewName);
    byId(viewName + "Count").textContent = rows.length + " lead" + (rows.length === 1 ? "" : "s");
    if (!rows.length) {
      byId(viewName + "Table").innerHTML = emptyTable("No matching IP Advised leads are routed to this module.");
      return;
    }
    byId(viewName + "Table").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      "<th>Patient / lead</th><th>OPD details</th><th>Planned date</th><th>Follow-up stages</th><th>View / edit</th>" +
      "</tr></thead><tbody>" + rows.map((lead) => {
        return '<tr><td data-label="Patient / lead"><strong>' + escapeHtml(lead.patientName) + "</strong><br>" +
          escapeHtml(lead.patientId) + '<br><span class="muted">' + escapeHtml(lead.id) + "</span>" +
          (lead.phone ? "<br>" + escapeHtml(lead.phone) : "") + patientDetails(lead) +
          '</td><td data-label="OPD details">' +
          escapeHtml(lead.department) + "<br>Dr. " + escapeHtml(lead.doctor) +
          "<br>OPD assistant: " + escapeHtml(lead.assistant) + '</td><td data-label="Planned date">' +
          escapeHtml(lead.plannedDate || "Not recorded") + '</td><td data-label="Follow-up stages">' +
          badge(lead.electiveIpFollowUp1Status || FOLLOW_UP_STATUSES[0]) + "<br>" +
          badge(lead.electiveIpFollowUp2Status || FOLLOW_UP_STATUSES[0]) + "<br>" +
          badge(lead.electiveIpFollowUp3Status || FOLLOW_UP_STATUSES[0]) +
          '</td><td data-label="View / edit">' +
          badge(lead.ipdStatus || "Not reviewed") + "<br>" +
          editorButton("electiveIp", lead.id, "View / edit Elective IP follow-up") +
          "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  function renderElectiveIp() {
    renderElectiveIpModule("electiveIp");
  }

  function renderCallCentre() {
    renderElectiveIpModule("callCentre");
  }

  function renderFollowUpModule(viewName, moduleName) {
    const rows = filteredLeads(viewName);
    const statusField = viewName + "Status";
    const memberField = viewName + "Member";
    const remarksField = viewName + "Remarks";
    byId(viewName + "Count").textContent = rows.length + " lead" + (rows.length === 1 ? "" : "s");
    if (!rows.length) {
      byId(viewName + "Table").innerHTML = emptyTable("No matching leads are routed to " + moduleName + ".");
      return;
    }
    byId(viewName + "Table").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      "<th>Patient / lead</th><th>Funnel</th><th>OPD hand-off</th><th>Follow-up outcome</th><th>Follow-up update</th>" +
      "</tr></thead><tbody>" + rows.map((lead) =>
        '<tr><td data-label="Patient / lead"><strong>' + escapeHtml(lead.patientName) + "</strong><br>" +
        escapeHtml(lead.patientId) + '<br><span class="muted">' + escapeHtml(lead.id) + "</span>" +
        (lead.phone ? "<br>" + escapeHtml(lead.phone) : "") + patientDetails(lead) +
        '</td><td data-label="Funnel">' +
        escapeHtml(leadFunnel(lead)) + '</td><td data-label="OPD hand-off">' + escapeHtml(lead.department) +
        "<br>Dr. " + escapeHtml(lead.doctor) + "<br>OPD assistant: " + escapeHtml(lead.assistant) +
        '</td><td data-label="Follow-up outcome">' + badge(lead[statusField] || FOLLOW_UP_STATUSES[0]) + "<br>" +
        escapeHtml(lead[memberField] || "No follow-up member") + "<br>" +
        escapeHtml(lead[remarksField] || "No follow-up remarks") +         '</td><td data-label="Follow-up update">' +
        editorButton(viewName, lead.id, "View / edit " + moduleName + " follow-up") +
        "</td></tr>"
      ).join("") + "</tbody></table></div>";
  }

  function renderRadiology() {
    renderFollowUpModule("radiology", "Radiology");
  }

  function renderPharmacy() {
    renderFollowUpModule("pharmacy", "Pharmacy");
  }

  function renderLab() {
    renderFollowUpModule("lab", "Lab");
  }

  function leadRegisterColumns() {
    return [
      ["SL No", "slNo"], ["MONTH", "month"], ["UHID", "uhid"], ["NAME", "name"],
      ["Unnamed: 4", "unnamed4"], ["OP VISITED DATE", "opVisitedDate"],
      ["DOCTOR", "doctor"], ["DEPARTMENT", "department"], ["ADVISED FOR", "advisedFor"],
      ["Unnamed: 9", "unnamed9"], ["CASE", "caseType"], ["PAY", "pay"],
      ["FINANCIAL COUNSELLING", "financialCounselling"],
      ["COUNSELLED AMOUNT", "counselledAmount"], ["ADVANCE AMNT", "advanceAmount"],
      ["COUNSELLING DONE BY", "counsellingDoneBy"],
      ["NEXT FOLLOW UP DATE", "nextFollowUpDate"],
      ["FOLLOW UP CALLS REMARKS", "followUpCallsRemarks"],
      ["ADMITTED DATE", "admittedDate"], ["CONVERSION STATUS", "conversionStatus"],
      ["MOB NO", "mobNo"]
    ].map(([label, key]) => ({ label, key }));
  }

  function formatRegisterDate(value) {
    if (!value) return "";
    const dateKey = localDateKey(value);
    return dateKey || String(value);
  }

  function formatRegisterMonth(value) {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    return date.toLocaleString("en-US", { month: "short" }).toUpperCase();
  }

  function followUpCallsRemarks(lead) {
    if (lead.followUpCallsRemarks) return lead.followUpCallsRemarks;
    return [
      lead.counsellingRemarks,
      lead.electiveIpFollowUp1Remarks,
      lead.electiveIpFollowUp2Remarks,
      lead.electiveIpFollowUp3Remarks,
      lead.radiologyRemarks,
      lead.pharmacyRemarks,
      lead.labRemarks,
      lead.ipdRemarks
    ].filter((remark) => String(remark || "").trim()).join(" | ");
  }

  function leadRegisterData(lead, slNo) {
    const counsellingStatus = lead.counsellingStatus || COUNSELLING_STATUSES[0];
    const financialCounselling = lead.financialCounsellingStatus ||
      (/^Counselled/.test(counsellingStatus) ? "Done" : "Pending");
    const admitted = lead.ipdStatus === "Admitted";
    return {
      slNo,
      month: formatRegisterMonth(lead.createdAt),
      uhid: lead.patientId || "",
      name: lead.patientName || "",
      unnamed4: "",
      opVisitedDate: formatRegisterDate(lead.opVisitedDate || lead.plannedDate),
      doctor: lead.doctor || "",
      department: lead.department || "",
      advisedFor: lead.advisedFor || leadFunnel(lead),
      unnamed9: "",
      caseType: lead.caseType || "",
      pay: PAYER_TYPES.includes(lead.payerType) ? lead.payerType : "Not recorded",
      financialCounselling,
      counselledAmount: parseAmount(lead.approximatePayAmount) === null ?
        "" : formatRupees(lead.approximatePayAmount),
      advanceAmount: lead.advanceAmount || "",
      counsellingDoneBy: lead.counsellingMember || "",
      nextFollowUpDate: formatRegisterDate(lead.nextFollowUpDate || lead.plannedDate),
      followUpCallsRemarks: followUpCallsRemarks(lead),
      admittedDate: admitted ?
        formatRegisterDate(lead.admittedDate || lead.admissionUpdatedAt) : "",
      conversionStatus: lead.conversionStatus || lead.ipdStatus || IPD_STATUSES[0],
      mobNo: lead.phone || ""
    };
  }

  function renderReport() {
    const rows = filteredLeads("report");
    if (!rows.length) {
      byId("reportTable").innerHTML = emptyTable("No matching leads in the register.");
      return;
    }
    const columns = leadRegisterColumns();
    byId("reportTable").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
      columns.map((column) => "<th>" + escapeHtml(column.label) + "</th>").join("") +
      "</tr></thead><tbody>" + rows.map((lead, index) => {
        const data = leadRegisterData(lead, index + 1);
        return "<tr>" + columns.map((column) => {
          const deleteControl = column.key === "mobNo" ?
            "<br>" + deletePatientButton(lead.id, "Delete patient") : "";
          return '<td data-label="' + escapeHtml(column.label) + '">' +
            escapeHtml(data[column.key]) + deleteControl + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody></table></div>";
  }

  function render() {
    refreshConsultantFilters();
    renderDashboard();
    renderConversionMatrix();
    byId("loadDemoData").disabled = !storageReady;
    byId("removeDemoData").disabled = !storageReady || !leads.some((lead) => lead.isDemo === true);
    byId("totalLeads").textContent = leads.length;
    byId("pipelineLeads").textContent = leads.filter((lead) =>
      lead.counsellingStatus !== "Counselled - converted"
    ).length;
    byId("awaitCounselling").textContent = leads.filter((lead) =>
      !lead.counsellingStatus || lead.counsellingStatus === "Awaiting patient"
    ).length;
    byId("counselled").textContent = leads.filter((lead) =>
      lead.counsellingStatus === "Counselled - converted" || lead.counsellingStatus === "Counselled - not converted"
    ).length;
    byId("admitted").textContent = leads.filter((lead) => lead.ipdStatus === "Admitted").length;
    renderRecentLeads();
    renderCounselling();
    renderIpd();
    renderElectiveIp();
    renderCallCentre();
    renderRadiology();
    renderPharmacy();
    renderLab();
    renderReport();
    ["desk", "counselling", "ipd", "electiveIp", "callCentre", "radiology", "pharmacy", "lab", "report"]
      .forEach(renderModuleAnalysis);
    translatePage(document.documentElement.lang);
  }

  function renderView(viewName) {
    if (viewName === "dashboard") renderDashboard();
    else if (viewName === "conversionMatrix") renderConversionMatrix();
    else if (viewName === "desk") renderRecentLeads();
    else if (viewName === "counselling") renderCounselling();
    else if (viewName === "ipd") renderIpd();
    else if (viewName === "electiveIp") renderElectiveIp();
    else if (viewName === "callCentre") renderCallCentre();
    else if (viewName === "radiology") renderRadiology();
    else if (viewName === "pharmacy") renderPharmacy();
    else if (viewName === "lab") renderLab();
    else renderReport();
    if (viewName !== "dashboard") renderModuleAnalysis(viewName);
    translatePage(document.documentElement.lang);
  }

  function clearFilters(viewName) {
    ["Search", "DateFrom", "DateTo", "PlannedDateFrom", "PlannedDateTo", "Department", "Consultant", "Payer",
      "Funnel", "CounsellingStatus", "IpdStatus", "FollowUpStatus", "Analysis"]
      .forEach((suffix) => {
        const control = byId(viewName + suffix);
        if (control) {
          control.value = suffix === "Analysis" ? "department" : "";
        }
      });
    renderView(viewName);
  }

  function setActiveView(viewName) {
    const followUpViews = ["ipd", "electiveIp", "radiology", "pharmacy", "lab"];
    document.querySelectorAll(".tab").forEach((tab) => {
      const active = tab.dataset.view === viewName ||
        (tab.dataset.followUpMenu !== undefined && followUpViews.includes(viewName));
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".view").forEach((view) =>
      view.classList.toggle("hidden", view.id !== "view-" + viewName)
    );
  }

  async function createLead(event) {
    event.preventDefault();
    if (!storageReady) return;
    if (!leadForm.reportValidity()) return;
    const patientId = byId("patientId").value.trim();
    if (!/^0000[0-9]{6}$/.test(patientId)) {
      showMessage("UHID must be 10 digits in the format 0000XXXXXX.", true);
      byId("patientId").focus();
      return;
    }
    let evidence = null;
    try {
      evidence = await readEvidenceFile(byId("prescriptionPhoto").files[0]);
    } catch (error) {
      showMessage(error.message, true);
      return;
    }
    const lead = {
      id: makeId(),
      patientId,
      patientName: byId("patientName").value.trim(),
      age: Number(byId("age").value),
      sex: byId("sex").value,
      billingNumber: byId("billingNumber").value.trim(),
      phone: byId("phone").value.trim(),
      department: byId("department").value,
      doctor: byId("doctor").value.trim(),
      assistant: byId("assistant").value.trim(),
      funnel: byId("funnel").value,
      advisedFor: byId("advisedFor").value.trim(),
      plannedDate: byId("plannedDate").value,
      deskRemarks: byId("deskRemarks").value.trim(),
      evidenceFileName: evidence ? evidence.evidenceFileName : "",
      evidenceMimeType: evidence ? evidence.evidenceMimeType : "",
      evidenceDataUrl: evidence ? evidence.evidenceDataUrl : "",
      coordinatorHandoffStatus: COORDINATOR_HANDOFF_STATUSES[0],
      coordinatorName: "",
      arrivalStatus: ARRIVAL_STATUSES[0],
      counsellingStatus: COUNSELLING_STATUSES[0],
      counsellingRemarks: "",
      counsellingMember: "",
      ipdStatus: IPD_STATUSES[0],
      ipdRemarks: "",
      admissionMember: "",
      admissionWard: "",
      admissionBedNumber: "",
      admissionUpdatedAt: "",
      electiveIpFollowUp1Status: FOLLOW_UP_STATUSES[0],
      electiveIpFollowUp1Remarks: "",
      electiveIpFollowUp1CompletedAt: "",
      electiveIpFollowUp2Status: FOLLOW_UP_STATUSES[0],
      electiveIpFollowUp2Remarks: "",
      electiveIpFollowUp2CompletedAt: "",
      electiveIpFollowUp3Status: FOLLOW_UP_STATUSES[0],
      electiveIpFollowUp3Remarks: "",
      electiveIpFollowUp3CompletedAt: "",
      radiologyStatus: FOLLOW_UP_STATUSES[0],
      radiologyMember: "",
      radiologyRemarks: "",
      pharmacyStatus: FOLLOW_UP_STATUSES[0],
      pharmacyMember: "",
      pharmacyRemarks: "",
      labStatus: FOLLOW_UP_STATUSES[0],
      labMember: "",
      labRemarks: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    leads.unshift(lead);
    if (!saveLeads()) {
      leads.shift();
      return;
    }
    createLeadNotification(lead);
    leadForm.reset();
    setActiveView("desk");
    render();
    showMessage("Lead " + lead.id + " created and routed to " + routeLabel(lead) + ".");
  }

  function updateLead(event) {
    event.preventDefault();
    if (!storageReady) return;
    const form = event.target;
    const kind = form.dataset.updateForm;
    const lead = leads.find((item) => item.id === form.dataset.leadId);
    if (!lead) {
      showMessage("This lead could not be found. Refresh the page and try again.", true);
      return;
    }
    const values = new FormData(form);
    if (kind === "counselling") {
      const coordinatorHandoffStatus = values.get("coordinatorHandoffStatus");
      const arrivalStatus = values.get("arrivalStatus");
      const counsellingStatus = values.get("counsellingStatus");
      const payerType = String(values.get("payerType") || "");
      const amountText = String(values.get("approximatePayAmount") || "").trim();
      const approximatePayAmount = amountText ? parseAmount(amountText) : null;
      if (!COORDINATOR_HANDOFF_STATUSES.includes(coordinatorHandoffStatus) ||
        !ARRIVAL_STATUSES.includes(arrivalStatus) || !COUNSELLING_STATUSES.includes(counsellingStatus)) {
        showMessage("Choose valid coordinator handoff, arrival and counselling statuses.", true);
        return;
      }
      if (payerType && !PAYER_TYPES.includes(payerType)) {
        showMessage("Choose Cash, Insurance, or Corporate as the payer type.", true);
        return;
      }
      if (amountText && approximatePayAmount === null) {
        showMessage("Approximate pay amount must be a valid amount of zero or more rupees.", true);
        return;
      }
      const previous = {
        coordinatorHandoffStatus: lead.coordinatorHandoffStatus,
        coordinatorName: lead.coordinatorName,
        arrivalStatus: lead.arrivalStatus,
        counsellingStatus: lead.counsellingStatus,
        counsellingRemarks: lead.counsellingRemarks,
        counsellingMember: lead.counsellingMember,
        payerType: lead.payerType,
        approximatePayAmount: lead.approximatePayAmount,
        updatedAt: lead.updatedAt
      };
      lead.coordinatorHandoffStatus = coordinatorHandoffStatus;
      lead.coordinatorName = String(values.get("coordinatorName") || "").trim();
      lead.arrivalStatus = arrivalStatus;
      lead.counsellingStatus = counsellingStatus;
      lead.counsellingRemarks = String(values.get("counsellingRemarks") || "").trim();
      lead.counsellingMember = String(values.get("counsellingMember") || "").trim();
      lead.payerType = payerType || "";
      lead.approximatePayAmount = approximatePayAmount;
      lead.updatedAt = new Date().toISOString();
      if (!saveLeads()) {
        Object.assign(lead, previous);
        return;
      }
    } else if (kind === "ipd" || kind === "electiveIpStatus") {
      const ipdStatus = values.get("ipdStatus");
      if (!IPD_STATUSES.includes(ipdStatus)) {
        showMessage("Choose a valid final patient status.", true);
        return;
      }
      if (kind === "electiveIpStatus" && !electiveIpStageCompleted(lead, 3)) {
        showMessage("Complete the 3rd follow-up with remarks before updating the final patient status.", true);
        return;
      }
      const admissionMember = kind === "ipd" ? String(values.get("admissionMember") || "").trim() : "";
      const admissionWard = kind === "ipd" ? String(values.get("admissionWard") || "") : "";
      const admissionBedNumber = kind === "ipd" ?
        String(values.get("admissionBedNumber") || "").trim() : "";
      if (kind === "ipd" && !admissionMember) {
        showMessage("Enter the Admission Department member who updated the status.", true);
        return;
      }
      if (kind === "ipd" && admissionWard && !ADMISSION_WARDS.includes(admissionWard)) {
        showMessage("Choose a valid ward.", true);
        return;
      }
      if (kind === "ipd" && ipdStatus === "Admitted" && (!admissionWard || !admissionBedNumber)) {
        showMessage("Select a ward and enter a bed number when the patient is admitted.", true);
        return;
      }
      const previous = {
        ipdStatus: lead.ipdStatus,
        ipdRemarks: lead.ipdRemarks,
        admissionMember: lead.admissionMember,
        admissionWard: lead.admissionWard,
        admissionBedNumber: lead.admissionBedNumber,
        admissionUpdatedAt: lead.admissionUpdatedAt,
        updatedAt: lead.updatedAt
      };
      lead.ipdStatus = ipdStatus;
      lead.ipdRemarks = String(values.get("ipdRemarks") || "").trim();
      if (kind === "ipd") {
        lead.admissionMember = admissionMember;
        lead.admissionWard = admissionWard;
        lead.admissionBedNumber = admissionBedNumber;
        lead.admissionUpdatedAt = new Date().toISOString();
      }
      lead.updatedAt = new Date().toISOString();
      if (!saveLeads()) {
        Object.assign(lead, previous);
        return;
      }
    } else if (kind === "electiveIpFollowUp") {
      const stage = Number(form.dataset.stage);
      if (![1, 2, 3].includes(stage)) {
        showMessage("Unknown elective IP follow-up stage.", true);
        return;
      }
      if (!electiveIpStageUnlocked(lead, stage)) {
        showMessage("Complete the previous follow-up with remarks before unlocking this stage.", true);
        return;
      }
      const followUpStatus = values.get("followUpStatus");
      const followUpRemarks = String(values.get("followUpRemarks") || "").trim();
      if (!FOLLOW_UP_STATUSES.includes(followUpStatus)) {
        showMessage("Choose a valid follow-up status.", true);
        return;
      }
      if (!followUpRemarks) {
        showMessage("Follow-up remarks are required.", true);
        return;
      }
      const statusField = "electiveIpFollowUp" + stage + "Status";
      const remarksField = "electiveIpFollowUp" + stage + "Remarks";
      const completedAtField = "electiveIpFollowUp" + stage + "CompletedAt";
      const previous = {
        [statusField]: lead[statusField],
        [remarksField]: lead[remarksField],
        [completedAtField]: lead[completedAtField],
        updatedAt: lead.updatedAt
      };
      lead[statusField] = followUpStatus;
      lead[remarksField] = followUpRemarks;
      lead[completedAtField] = followUpStatus === "Completed" ?
        (lead[completedAtField] || new Date().toISOString()) : "";
      lead.updatedAt = new Date().toISOString();
      if (!saveLeads()) {
        Object.assign(lead, previous);
        return;
      }
    } else if (["radiology", "pharmacy", "lab"].includes(kind)) {
      const followUpStatus = values.get("followUpStatus");
      if (!FOLLOW_UP_STATUSES.includes(followUpStatus)) {
        showMessage("Choose a valid follow-up status.", true);
        return;
      }
      const statusField = kind + "Status";
      const memberField = kind + "Member";
      const remarksField = kind + "Remarks";
      const previous = {
        [statusField]: lead[statusField],
        [memberField]: lead[memberField],
        [remarksField]: lead[remarksField],
        updatedAt: lead.updatedAt
      };
      lead[statusField] = followUpStatus;
      lead[memberField] = String(values.get("followUpMember") || "").trim();
      lead[remarksField] = String(values.get("followUpRemarks") || "").trim();
      lead.updatedAt = new Date().toISOString();
      if (!saveLeads()) {
        Object.assign(lead, previous);
        return;
      }
    } else {
      showMessage("Unknown update type.", true);
      return;
    }
    closeLeadEditor();
    render();
    const messages = {
      counselling: "Financial counselling update saved.",
      ipd: "Admission status saved.",
      electiveIpFollowUp: "Elective IP follow-up saved.",
      electiveIpStatus: "Final patient status saved.",
      radiology: "Radiology follow-up saved.",
      pharmacy: "Pharmacy follow-up saved.",
      lab: "Lab follow-up saved."
    };
    showMessage(messages[kind] || "Lead update saved.");
  }

  function csvCell(value) {
    let text = String(value == null ? "" : value);
    if (/^[\s]*[=+\-@]/.test(text)) text = "'" + text;
    return '"' + text.replace(/"/g, '""') + '"';
  }

  function exportCsv() {
    const columns = leadRegisterColumns();
    const content = [columns.map((column) => csvCell(column.label)).join(",")]
      .concat(filteredLeads("report").map((lead, index) => {
        const data = leadRegisterData(lead, index + 1);
        return columns.map((column) => csvCell(data[column.key])).join(",");
      }))
      .join("\r\n");
    const blob = new Blob(["\uFEFF", content], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "opd-ipd-lead-register-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  document.querySelector(".tabs").addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-follow-up-menu]");
    if (trigger) {
      const options = document.querySelector("[data-follow-up-options]");
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      trigger.setAttribute("aria-expanded", String(!expanded));
      options.classList.toggle("hidden", expanded);
      return;
    }
    const tab = event.target.closest("[data-view]");
    if (tab) {
      setActiveView(tab.dataset.view);
      document.querySelector("[data-follow-up-options]").classList.add("hidden");
      document.querySelector("[data-follow-up-menu]").setAttribute("aria-expanded", "false");
    }
  });
  document.querySelectorAll("[data-language-select]").forEach((control) => {
    control.addEventListener("change", (event) => setLanguage(event.target.value));
  });
  loginForm.addEventListener("submit", signIn);
  byId("logoutButton").addEventListener("click", signOut);
  leadForm.addEventListener("submit", createLead);
  byId("department").addEventListener("change", (event) => {
    populateLeadDoctors(event.target.value);
  });
  leadForm.addEventListener("reset", () => {
    window.setTimeout(() => populateLeadDoctors(""), 0);
  });
  document.addEventListener("submit", (event) => {
    if (event.target.matches("[data-update-form]")) updateLead(event);
  });
  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-footfall-month]")) {
      updateMatrixFootfall(event.target);
    }
  });
  document.addEventListener("click", (event) => {
    const editorButtonControl = event.target.closest("[data-open-editor]");
    if (editorButtonControl) {
      openLeadEditor(editorButtonControl.dataset.openEditor, editorButtonControl.dataset.leadId);
    }
    const deleteButton = event.target.closest("[data-delete-lead-id]");
    if (deleteButton) deletePatient(deleteButton.dataset.deleteLeadId);
  });
  byId("leadEditorClose").addEventListener("click", closeLeadEditor);
  byId("leadEditorDialog").addEventListener("click", (event) => {
    if (event.target === byId("leadEditorDialog")) closeLeadEditor();
  });
  byId("notificationButton").addEventListener("click", openLatestNotification);
  byId("notificationClose").addEventListener("click", closeNotificationDialog);
  byId("notificationDialog").addEventListener("close", () => {
    const notificationId = byId("notificationDialog").dataset.notificationId;
    if (notificationId) markNotificationSeen(notificationId);
    showNextNotification();
  });
  byId("notificationDialog").addEventListener("click", (event) => {
    if (event.target === byId("notificationDialog")) closeNotificationDialog();
  });
  const moduleViews = [
    "dashboard", "conversionMatrix", "desk", "counselling", "ipd", "electiveIp",
    "callCentre", "radiology", "pharmacy", "lab", "report"
  ];
  const filterSuffixes = [
    "Search", "DateFrom", "DateTo", "PlannedDateFrom", "PlannedDateTo", "Department", "Consultant", "Payer",
    "Funnel", "Year", "CounsellingStatus", "IpdStatus", "FollowUpStatus", "Analysis"
  ];
  moduleViews.forEach((viewName) => {
    filterSuffixes.forEach((suffix) => {
      const control = byId(viewName + suffix);
      if (!control) return;
      const eventName = control.tagName === "SELECT" ? "change" : "input";
      control.addEventListener(eventName, () => renderView(viewName));
    });
  });
  byId("clearDashboardFilters").addEventListener("click", () => clearFilters("dashboard"));
  document.querySelectorAll("[data-clear-filters]").forEach((button) => {
    button.addEventListener("click", () => clearFilters(button.dataset.clearFilters));
  });
  byId("exportDashboardCsv").addEventListener("click", exportDashboardCsv);
  byId("loadDemoData").addEventListener("click", loadDemoData);
  byId("removeDemoData").addEventListener("click", removeDemoData);
  byId("exportCsv").addEventListener("click", exportCsv);
  byId("printReport").addEventListener("click", () => window.print());
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      try {
        leads = loadLeads();
        render();
        showMessage("Lead register refreshed from another tab.");
      } catch (error) {
        showMessage("Could not refresh lead data: " + error.message, true);
      }
    } else if (event.key === NOTIFICATION_KEY) {
      try {
        const previousIds = new Set(notifications.map((notification) => notification.id));
        notifications = loadNotifications();
        notifications.filter((notification) =>
          !previousIds.has(notification.id)
        ).forEach(showNotificationPopup);
        refreshNotificationCount();
      } catch (error) {
        showMessage("Could not refresh notifications: " + error.message, true);
      }
    } else if (event.key === MATRIX_FOOTFALL_KEY) {
      try {
        matrixFootfall = loadMatrixFootfall();
        renderConversionMatrix();
      } catch (error) {
        showMessage("Could not refresh OP footfall: " + error.message, true);
      }
    }
  });

  try {
    leads = loadLeads();
    notifications = loadNotifications();
    matrixFootfall = loadMatrixFootfall();
  } catch (error) {
    storageReady = false;
    leadForm.querySelectorAll("button").forEach((button) => { button.disabled = true; });
    showMessage("Unable to load saved lead data: " + error.message + " No changes can be saved.", true);
  }
  populateLeadDepartments();
  populateLeadDoctors("");
  matrixYearOptions();
  restoreLanguage();
  restoreSession();
  render();
}());
