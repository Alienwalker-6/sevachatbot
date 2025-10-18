// text.js

// ------------------- DATA -------------------
const data = {
  languages: ["English", "Malayalam", "Tamil"],

  topics: {
    English: ["Land Assignment & Management'", "Tribal Land Protection", "Land Conservancy & Environmental Protection", "Land Relinquishment & Recovery", "Taxation & Valuation", "Citizen Welfare & Rights"],
    Malayalam: ['ഭൂമി പതിക്കൽ & മാനേജ്മെന്റ്','ആദിവാസി ഭൂ സംരക്ഷണം','ഭൂമി സംരക്ഷണവും പരിസ്ഥിതി സംരക്ഷണവും','ഭൂമി വിട്ടുകൊടുക്കലും വീണ്ടെടുക്കലും','നികുതി & മൂല്യനിർണ്ണയം','പൗരക്ഷേമവും അവകാശങ്ങളും'],
    Tamil: ['நில ஒதுக்கீடு மற்றும் மேலாண்மை','பழங்குடி நில பாதுகாப்பு','நில பாதுகாப்பு மற்றும் சுற்றுச்சூழல் பாதுகாப்பு','நிலத்தை விட்டுக்கொடுப்பது மற்றும் மீட்டெடுப்பது','வரி விதிப்பு மற்றும் மதிப்பீடு','குடிமக்கள் நலன் மற்றும் உரிமைகள்']
  },

  details: {
      en: {
      1: [
        'Kerala Government Land Assignment Act, 1960.',
        'Kerala Land Assignment Rules, 1964.',
        'Assignment of Land within Municipal and Corporation Areas Rules, 1995.',
        'Kerala Land Assignment (Regularisation of Occupations of Forest Lands prior to 1-1-1977) Special Rules, 1993.',
        'Transfer of Registry Rules, 1966.'
      ],
      2: [
        'Kerala Restriction on Transfer by and Restoration of Lands to Scheduled Tribes Act, 1999.',
        'Kerala Scheduled Tribes (Restriction on Transfer of Lands and Restoration of Alienated Lands) Rules, 1986.',
        'Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006.'
      ],
      3: [
        'Land Conservancy Act, 1957.',
        'Land Conservancy Rules, 1958.',
        'Kerala Conservation of Paddy Land and Wetland Act, 2008.',
        'Kerala Conservation of Paddy Land and Wetland Rules.',
        'Kerala Protection of River Banks and Regulation of Removal of Sand Act, 2001.',
        'Kerala Protection of River Banks and Regulation of Removal of Sand Rules, 2002.',
        'Minor Mineral Concession Rules, 2015.'
      ],
      4: [
        'Kerala Land Relinquishment Act, 1958.',
        'Kerala Land Relinquishment Rules, 1958.',
        'Kerala Revenue Recovery Act, 1968.',
        'Kerala Revenue Recovery Rules, 1968.'
      ],
      5: [
        'Kerala Building Tax Act, 1975.',
        'Kerala Building Tax (Plinth Area) Rules, 1992.',
        'Kerala Stamp Act, 1959.',
        'Kerala Stamp (Fixation of Fair Value of Land) Rules, 1995.'
      ],
      6: [
        'Maintenance and Welfare of Parents and Senior Citizens Act, 2007.',
        'Right to Information Act, 2005.',
        'Food Safety and Standards Act, 2006.',
        'Registration of Births and Deaths Act, 1969.',
        'Bharatiya Nagarik Suraksha Sanhita, 2023.'
      ],
    },
    ml: {
    1: [
      'കേരള സർക്കാർ ഭൂമി പതിപ്പിക്കൽ നിയമം, 1960.',
      'കേരള ഭൂമി പതിപ്പിക്കൽ ചട്ടങ്ങൾ, 1964.',
      'മുനിസിപ്പൽ, കോർപ്പറേഷൻ പ്രദേശങ്ങളിലെ ഭൂമി പതിപ്പിക്കൽ ചട്ടങ്ങൾ, 1995.',
      '1-1-1977 മുൻപ് കാടുകളിൽ അധിവസിച്ചിരുന്നവരുടെ അധിനിവേശങ്ങളെ നിയമവിധേയമാക്കുന്ന കേരള ഭൂമി പതിപ്പിക്കൽ പ്രത്യേക ചട്ടങ്ങൾ, 1993.',
      'റെജിസ്ട്രി കൈമാറ്റ ചട്ടങ്ങൾ, 1966.'
    ],
    2: [
      'പട്ടികജാതികൾക്കുള്ള ഭൂമി കൈമാറ്റം നിയന്ത്രിക്കുകയും വീണ്ടെടുക്കുകയും ചെയ്യുന്ന കേരള നിയമം, 1999.',
      'പട്ടികജാതികളുടെ (ഭൂമി കൈമാറ്റ നിയന്ത്രണവും അന്യമാതായ ഭൂമിയുടെ വീണ്ടെടുപ്പും) ചട്ടങ്ങൾ, 1986.',
      'പട്ടികജാതികളും അന്യപാരമ്പര്യ വനനിവാസികളും (വനാവകാശങ്ങളുടെ അംഗീകാരം) നിയമം, 2006.'
    ],
    3: [
      'ഭൂ സംരക്ഷണ നിയമം, 1957.',
      'ഭൂ സംരക്ഷണ ചട്ടങ്ങൾ, 1958.',
      'കേരള നെൽകൃഷിഭൂമി-ചതുപ്പുനില സംരക്ഷണ നിയമം, 2008.',
      'കേരള നെൽകൃഷിഭൂമി-ചതുപ്പുനില സംരക്ഷണ ചട്ടങ്ങൾ.',
      'നദീതീര സംരക്ഷണവും മണൽ നീക്കം നിയന്ത്രണവും സംബന്ധിച്ച കേരള നിയമം, 2001.',
      'നദീതീര സംരക്ഷണവും മണൽ നീക്കം നിയന്ത്രണവും സംബന്ധിച്ച കേരള ചട്ടങ്ങൾ, 2002.',
      'ഗുരുതര ഖനിജ ഇളവ് ചട്ടങ്ങൾ, 2015.'
    ],
    4: [
      'കേരള ഭൂമി വിട്ടുകൊടുക്കൽ നിയമം, 1958.',
      'കേരള ഭൂമി വിട്ടുകൊടുക്കൽ ചട്ടങ്ങൾ, 1958.',
      'കേരള റവന്യൂ റിക്കവറി നിയമം, 1968.',
      'കേരള റവന്യൂ റിക്കവറി ചട്ടങ്ങൾ, 1968.'
    ],
    5: [
      'കേരള ബിൽഡിംഗ് നികുതി നിയമം, 1975.',
      'കേരള ബിൽഡിംഗ് നികുതി (പ്ലിന്ത് ഏരിയ) ചട്ടങ്ങൾ, 1992.',
      'കേരള മുദ്ര നിയമം, 1959.',
      'കേരള മുദ്ര (ഭൂമിയുടെ ന്യായവില നിശ്ചയം) ചട്ടങ്ങൾ, 1995.'
    ],
    6: [
      'മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും പരിപാലനവും ക്ഷേമവും നിയമം, 2007.',
      'വിവരാവകാശ നിയമം, 2005.',
      'ഭക്ഷ്യസുരക്ഷയും മാനദണ്ഡങ്ങളും സംബന്ധിച്ച നിയമം, 2006.',
      'ജനന-മരണ രജിസ്ട്രേഷൻ നിയമം, 1969.',
      'ഭാരതീയ നാഗരിക സുരക്ഷാ സംഹിത, 2023.'
    ]
  },
  ta: {
    1: [
      'கேரள அரசு நில ஒதுக்கீடு சட்டம், 1960.',
      'கேரள நில ஒதுக்கீட்டு விதிகள், 1964.',
      'நகராட்சி மற்றும் கூட்டாட்சிப் பகுதிகளில் நில ஒதுக்கீட்டு விதிகள், 1995.',
      '1-1-1977க்கு முன் காடு நிலங்களில் குடியிருந்தவர்களின் நிலங்களை முறையாக்கும் சிறப்பு விதிகள், 1993.',
      'பதிவு மாற்ற விதிகள், 1966.'
    ],
    2: [
      'தொடர்புடைய பழங்குடியினருக்கு நில மாற்றம் மற்றும் மீட்பு குறித்து கேரளக் கட்டுப்பாட்டு சட்டம், 1999.',
      'கேரள பழங்குடியினர் நில மாற்றத்திற்கான கட்டுப்பாடு மற்றும் பறிமுதல் செய்யப்பட்ட நில மீட்பு விதிகள், 1986.',
      'பழங்குடியினர் மற்றும் பிற பாரம்பரிய வன வாசிகள் (வன உரிமைகள் அங்கீகாரம்) சட்டம், 2006.'
    ],
    3: [
      'நில பாதுகாப்பு சட்டம், 1957.',
      'நில பாதுகாப்பு விதிகள், 1958.',
      'கேரள நெல் நிலம் மற்றும் ஈரநில பாதுகாப்பு சட்டம், 2008.',
      'கேரள நெல் நிலம் மற்றும் ஈரநில பாதுகாப்பு விதிகள்.',
      'நதிக்கரைகள் பாதுகாப்பும் மணல் அகழ்வு கட்டுப்பாடும் தொடர்பான கேரளச் சட்டம், 2001.',
      'நதிக்கரைகள் பாதுகாப்பும் மணல் அகழ்வு கட்டுப்பாடும் தொடர்பான கேரள விதிகள், 2002.',
      'சிறுகல் மேற்கு தாதுத் தளர்வு விதிகள், 2015.'
    ],
    4: [
      'கேரள நில துறப்பு சட்டம், 1958.',
      'கேரள நில துறப்பு விதிகள், 1958.',
      'கேரள வருவாய் மீட்டெடுப்பு சட்டம், 1968.',
      'கேரள வருவாய் மீட்டெடுப்பு விதிகள், 1968.'
    ],
    5: [
      'கேரள கட்டிடம் வரி சட்டம், 1975.',
      'கேரள கட்டிடம் வரி (பிளின்த் பரப்பளவு) விதிகள், 1992.',
      'கேரள முத்திரைச் சட்டம், 1959.',
      'கேரள முத்திரை (நிலத்தின் நியாயமான மதிப்பு நிர்ணயம்) விதிகள், 1995.'
    ],
    6: [
      'பெற்றோர்கள் மற்றும் முதிய குடிமக்கள் பராமரிப்பு மற்றும் நல சட்டம், 2007.',
      'தகவல் அறியும் உரிமை சட்டம், 2005.',
      'உணவு பாதுகாப்பு மற்றும் தரநிலைகள் சட்டம், 2006.',
      'பிறப்புகள் மற்றும் இறப்புகள் பதிவு சட்டம், 1969.',
      'பாரதிய நாகரிக பாதுகாப்புச் சட்டம், 2023.'
    ]
  },
    },

 mdetails: {
    en: {
      1: {
      1: [
        "Chap 1: Kerala Government Land Assignment Act, 1960",
        "What is this Act?",
        "This Act explains how the Kerala Government can assign (give) Government land to individuals, families, or institutions for housing, cultivation, or public purposes.",
        "The land can be assigned:",
        "• Absolutely – Full ownership.",
        "• With Restrictions – Such as 'cannot sell for 10 years' or 'must use only for farming or housing.'",
        "The Act also specifies the authority responsible (Tahsildar, Collector, or Revenue Department) and the procedure to be followed for such assignments.",
        "Who is this Act for?",
        "This Act is meant for:",
        "• Landless families or individuals needing land for building a house or cultivation.",
        "• Institutions like schools, charities, or social organizations serving public purposes.",
        "• Local bodies such as Panchayats or Municipalities for public development works.",
        "• Heirs or successors of persons who earlier received Government land.",
        "Not eligible:",
        "• Persons already owning private land.",
        "• Holders of land already assigned or owned under valid title.",
        "Eligibility",
        "• Applicant must be a permanent resident of Kerala.",
        "• Must be landless – neither the applicant nor family members should own land elsewhere.",
        "• The land requested must be for genuine residential or agricultural use.",
        "• Preference is given to Scheduled Castes (SC), Scheduled Tribes (ST), agricultural labourers, and low-income families.",
        "• The applicant must not have received any previous land assignment or Government land benefit.",
        "Application Details",
        "• Application form (available from the Village Office or Taluk Office).",
        "• Identity Proof – Aadhaar card / Voter ID / Driving licence.",
        "• Address Proof – Ration card / residence certificate.",
        "• Income Certificate – from the Village Officer.",
        "• Landless Certificate – confirming no land ownership elsewhere.",
        "• Caste / Community Certificate – if applying under special category (SC/ST).",
        "• Declaration stating the purpose – housing or cultivation.",
        "• Affidavit agreeing to follow the conditions of assignment.",
        "• Sketch and description of the land requested – showing boundaries and extent.",
        "• Supporting documents such as tax receipts or possession proof (if available).",
        "more"
      ],
      2: [
        "Chap 2: Kerala Land Assignment Rules, 1964",
        "What is this Rule?",
        "These Rules regulate the assignment of Government lands in Kerala under the Kerala Land Assignment Act, 1960.",
        "They lay down the procedure and conditions for assigning Government lands for cultivation, house sites, and other purposes.",
        "They also specify the categories of land that can be assigned, restrictions on alienation, and the authority responsible for granting patta.",
        "Who is this Rule for?",
        "This Rule applies to individuals and families seeking Government land for cultivation or residence.",
        "It is meant for:",
        "• Landless agricultural labourers and small cultivators.",
        "• Scheduled Castes, Scheduled Tribes, and Ex-servicemen (with reservation).",
        "• Persons who have occupied Government land and are eligible for regularisation under the Act.",
        "Not eligible:",
        "• Persons holding sufficient land elsewhere.",
        "• Lands within Corporation, Municipality, or Cantonment areas.",
        "• Lands reserved for public or special purposes (like plantations, forests, or institutional use).",
        "Eligibility",
        "• Applicant must be landless and a resident of the village where land is applied for.",
        "• Family income must be within the prescribed limit.",
        "• Preference is given to SC/ST applicants and Ex-servicemen.",
        "• Land should not be encumbered or under dispute.",
        "• Applicant must not have previously received assignment of Government land.",
        "Application Details",
        "• Application to be submitted to the Tahsildar in the prescribed form (Appendix IV).",
        "• Must include identity and address proof.",
        "• Income certificate from the Village Officer.",
        "• Caste certificate if applying under SC/ST category.",
        "• Sketch and description of the land applied for, showing extent and boundaries.",
        "• Proof of residence or occupation if applicable.",
        "more"
      ],
      3: [
        "CHAPTER 3: Kerala Land Assignment Rules, 1964 (Framed under Section 7 of the Kerala Land Assignment Act, 1960)",
        "1. What is this Rule?",
        "This Rule explains how the Kerala Government assigns its land for personal cultivation, house sites, or other public uses.",
        "It provides the procedures, authorities, and conditions for giving Government land to eligible individuals, families, or institutions.",
        "The process is mainly handled by the Tahsildar, Revenue Divisional Officer (RDO), and District Collector, under the supervision of the Revenue Department.",
        "2. Who is this Rule for?",
        "This Rule applies to:",
        "• Landless or low-income families needing land for cultivation or housing.",
        "• Persons occupying Government land before 01-08-1971 under lease or non-objectionable possession.",
        "• SC/ST families, ex-servicemen, and serving military personnel (with preference).",
        "• Co-operative societies and other groups under approved Government schemes.",
        "Not eligible:",
        "• People already owning land beyond the prescribed limit.",
        "• Lands in municipal, corporation, or cantonment areas (covered by other rules).",
        "• Lands required or reserved for Government or public purposes.",
        "3. Eligibility",
        "• Applicant must be landless or own land within the limit fixed by Government.",
        "• Must be a permanent resident of Kerala.",
        "• Preference to SC/ST, ex-servicemen, and small cultivators.",
        "• For regularisation, occupation must have existed before 01-08-1971 and not involve objectionable or encroached land.",
        "4. Application Details",
        "Applicants should submit:",
        "• Application form from the Village or Taluk Office (with court fee stamp where applicable).",
        "• Identity and address proof.",
        "• Income and landless certificates.",
        "• Caste/Tribe certificate (for reservation benefits).",
        "• Proof of occupation or prior possession, if applicable.",
        "• Purpose of assignment (cultivation or house site).",
        "• Affidavit agreeing to follow all conditions.",
        "• The Village Officer verifies the details and forwards the report to the Tahsildar for enquiry, public notice, and final order of assignment.",
        "• Pattah (title deed) is issued after approval and payment of land value.",
        "more"
      ],
      4: [
        "Chap 4: Kerala Land Assignment (Regularisation of occupations of Forest Lands prior to 1-1-1977) Special Rules, 1993",
        "What is this Rule?",
        "These Rules were framed to regularise encroachments on forest land made before 1-1-1977, particularly in Idukki’s Cardamom Hill Reserve and other forest areas.",
        "The cut-off ensures no post-1977 encroachers benefit.",
        "Maximum 4 acres per family.",
        "Special concessions are provided for SC/ST applicants.",
        "Violations of the rules can result in cancellation of assignment.",
        "Who is this Rule for?",
        "This Rule is meant for people who had occupied and were in possession of forest land prior to 1 January 1977, without legal title, but continued to reside there or cultivate it.",
        "Specifically:",
        "• Landless cultivators and families who had encroached upon forest land before 01-01-1977 for livelihood and cultivation.",
        "• Scheduled Castes (SC), Scheduled Tribes (ST), agricultural labourers, small/marginal farmers – given priority in assignment.",
        "• Existing occupants (not fresh encroachers) who can prove continuous occupation before the cut-off date.",
        "Not eligible:",
        "• Persons who encroached after 1-1-1977.",
        "• Large landowners, plantation holders, or those using land for commercial exploitation.",
        "• People who already own sufficient land elsewhere.",
        "Eligibility",
        "• Occupation must be prior to 1-1-1977.",
        "• Lands earlier in possession of Scheduled Tribes cannot be assigned to non-STs, even if they held possession prior to 1977.",
        "• Maximum 4 acres per family. Excess land is to be resumed by the Government without compensation.",
        "Application Details",
        "• Application in the prescribed format, available from Village Office or Revenue Department.",
        "• Proof of occupation before 1-1-1977, such as: old ration cards, electoral rolls, tax receipts, possession certificate, or affidavit.",
        "• Sketch or description of the land, showing boundaries and extent.",
        "• Identity proof – Aadhaar card, Voter ID, or Driving licence.",
        "• Caste Certificate – if applying under SC/ST or other eligible community category.",
        "• Income Certificate – from the Village Officer to prove landless or low-income status.",
        "• Landless Certificate – confirming the applicant/family does not own land elsewhere.",
        "• Optional: Encumbrance Certificate to prove no other land ownership.",
        "• Passport-size photographs of applicant and family members (if required).",
        "more"
      ],
      5: [
        "Chap 5: Kerala Transfer of Registry Rules, 1966 (Framed under the Kerala Land Revenue Act, 1963)",
        "What is this Rule?",
        "These Rules govern how the ownership (registry) of land is transferred in the official land records maintained by the Government.",
        "They ensure that land revenue records remain accurate, reflect the correct legal owner or occupier, and prevent fraudulent or illegal transfers.",
        "Who is this Rule for?",
        "This Rule is meant for persons requesting transfer of land registry in the Government records, including:",
        "• Purchaser or donee (when land is bought or gifted).",
        "• Legal heir(s) (when the registered owner dies).",
        "• Assignee (if Government land is officially assigned).",
        "• Lessee (in certain Government lease cases).",
        "• Any person acquiring lawful rights over land (sale, inheritance, partition, gift, etc.).",
        "Eligibility",
        "• The applicant must have acquired lawful rights over the land by purchase, gift, inheritance, partition, Government assignment, or other recognized means.",
        "• The application should normally be made within 3 months of the transfer event (sale, gift, inheritance, etc.). Delay may be condoned for reasonable cause.",
        "• Land should not be under Government or court dispute at the time of application.",
        "• False or fraudulent documents make the application ineligible.",
        "Application Details",
        "• Application Form (Form No. 1A, available at the Village Office).",
        "• Title deed / Sale deed / Gift deed / Will / Partition deed (registered copy).",
        "• Previous tax receipts.",
        "• Death certificate (if transfer by inheritance).",
        "• Legal heirship certificate (if applicable).",
        "• Possession certificate or proof of possession.",
        "• Identity proof – Aadhaar, Voter ID, etc.",
        "Office Procedure:",
        "• Submit application at Village Office with supporting documents.",
        "• Village Officer verifies ownership, possession, encumbrances, and tax payments.",
        "• Field inspection by Village Officer.",
        "• Report sent to Tahsildar with recommendation.",
        "• Tahsildar approves transfer; new owner’s name entered in land records.",
        "• Mutation register updated; new Pattayam / tax record issued in applicant’s name.",
        "• Declaration: Applicant declares the information is true, undertakes to pay arrears if any, and agrees to abide by rules in force.",
        "more"
      ]
    },
      2: {
        1: [
          "Chap 2: Kerala Restriction on Transfer by and Restoration of Lands to Scheduled Tribes Act, 1999 (Act 12 of 1999)",
          "1. What is this Act?",
          "This law restricts the transfer of agricultural land owned by members of Scheduled Tribes (ST) in Kerala, mainly preventing sale or alienation to non-ST persons.",
          "It also provides for the restoration of lands that were transferred away from STs during certain periods and ensures that eligible ST families receive minimum land holdings from the Government.",
          "The Act was enacted in 1999 but came into effect retrospectively from 24 January 1986.",

          "2. Who is this Act for?",
          "This Act is meant for:",
          "Members of Scheduled Tribes in Kerala who:",
          "Own or possess agricultural land.",
          "Previously transferred land to non-ST persons.",
          "Are landless or hold less than the prescribed minimum extent.",
          "Non-ST persons who have acquired land from ST members (since they may face restoration or eviction).",
          "Revenue authorities — especially the Revenue Divisional Officer (RDO) and District Collector, who act as competent authorities for inquiry, restoration, and appeals.",

          "3. Eligibility",
          "Eligible persons include:",
          "ST members who lost possession of agricultural land due to transfer to non-STs between 1 January 1960 and 24 January 1986.",
          "ST families who are landless or hold less than 40 ares (1 acre) of land.",
          "Applicants under the 1975 Act whose restoration was pending or incomplete at the time of this Act.",
          "Not eligible:",
          "Persons who transferred land after 24 January 1986 without consent of the competent authority.",
          "Transfers made for commercial or non-agricultural purposes to private parties.",
          "Those who already own sufficient land elsewhere.",

          "4. Application Details",
          "Where to apply:",
          "To the Revenue Divisional Officer (RDO) of the concerned taluk.",

          "Documents required:",
          "ST Community Certificate.",

          "Proof of identity and address.",

          "Details of land (survey number, village, extent).",

          "Copy of transfer document (sale deed, mortgage, lease, or gift).",

          "Proof of previous possession or enjoyment (old tax receipts or pattayam).",

          "For landless applicants — Landless Certificate or Holding Certificate.",

          "Income certificate (if required).",

          "Sketch or map of the land, if available.",

          "Procedure:",
          "Submit written application to RDO with supporting records.",

          "RDO conducts an enquiry and hearing.",

          "RDO issues order for restoration, demarcation, or retention.",

          "If restoration isn’t possible, the applicant receives Government land allotment up to 40 ares.",

          "Appeal can be filed to the District Collector within 30 days of the order.",
          "more",
          ""

        ],
        2: [
      "Chap 2: The Kerala Scheduled Tribes (Restriction on Transfer of Lands and Restoration of Alienated Lands) Rules, 1986",
      "",
      "What is this Rule?",
      "These Rules provide the procedure for restoring lands that were transferred or alienated from Scheduled Tribe (ST) members in violation of the Kerala Scheduled Tribes (Restriction on Transfer of Lands) Act, 1975.",
      "They also cover adjudication of compensation, loan support, and enforcement of land delivery.",
      "",
      "Who is this Rule for?",
      "This Rule is meant for:",
      "• Scheduled Tribe (ST) members seeking restoration of alienated lands.",
      "",
      "• Transferees or occupants of lands undergoing restoration (who must be notified and heard).",
      "",
      "• ST applicants requiring loans to pay compensation.",
      "",
      "• Government agencies, banks, or co-operative societies claiming compensation for lands pledged by ST landowners.",
      "",
      "Not eligible:",
      "• Non-ST individuals (cannot claim restoration).",
      "",
      "• Disputes concerning movable property or land outside Kerala.",
      "",
      "• Matters unrelated to land alienation/restoration under the Act.",
      "",
      "Eligibility",
      "• Applicant must be a member of a Scheduled Tribe (ST).",
      "",
      "• Land must have been alienated in violation of the Kerala ST (Restriction on Transfer of Lands) Act, 1975.",
      "",
      "• Applicant may request financial assistance (loan) to pay compensation, if required.",
      "",
      "Application Details",
        "Applicants should submit:",
        "• Application Form (Form I; oral applications allowed).",
        "",
        "• Identity proof and ST community certificate.",
        "",
        "• Property details (Survey No., village, extent, boundaries).",
        "",
        "• Transfer/alienation details (date, mode, parties).",
        "",
        "• Present occupant/transferee details (name, address).",
        "",
        "• Loan application (Form 4) if financial assistance is requested.",
        "more"
      ],
        3: [
          "Chap 3: The Scheduled Tribes and Other Traditional Forest Dwellers (Recognition of Forest Rights) Act, 2006",
          "",
          "1. What is this Act?",
          "This Act recognises and vests the forest rights and occupation in forest land for forest-dwelling Scheduled Tribes (STs) and other traditional forest dwellers (OTFDs) who have lived in such forests for generations without recorded rights.",
          "It aims to correct historical injustices caused by the failure to recognise these communities’ rights during forest consolidation, ensuring livelihood, habitat security, and conservation responsibilities.",
          "The Act came into force on 31 December 2007.",
          "", 
          "2. Who is this Act for?",
          "This Act is meant for:",
          "Forest-dwelling Scheduled Tribes who primarily reside in and depend on forest land for livelihood.",
          "Other Traditional Forest Dwellers (OTFDs) who have lived in and depended on forest land for at least three generations (75 years) prior to 13 December 2005.",
          "Gram Sabhas and local institutions, which are responsible for identifying and recommending forest rights.",
          "Not applicable to:",
          "Those who occupied forest land after 13 December 2005.",
          "Persons using forest land for commercial or non-livelihood purposes.",
          "3. Eligibility",
          "Eligible persons and communities include:",
          "ST and OTFD families residing in forests before 13 December 2005.",
          "Those who depend on forest land for bona fide livelihood needs such as cultivation, collection of minor forest produce, fishing, grazing, or habitation.",
          "Those who were displaced without compensation due to State development projects.",
          "Not eligible:",
          "Persons unable to prove continuous residence or dependence on forests before the cut-off date.",
          "New encroachers or commercial operators.",



          "4. Application Details",
          "Where to apply:",
          "To the Gram Sabha of the concerned forest village or habitation.",


          "Documents required:",
          "Proof of residence or dependence before 13 December 2005 (ration card, voter list, tax receipts, etc.).",
          "Caste or community certificate (for ST applicants).",
          "Identity proof – Aadhaar card / Voter ID.",
          "Sketch or map showing area claimed.",
          "Affidavit confirming continuous occupation or use of forest land.",
          "Procedure:",
          "Application submitted to the Gram Sabha.",
          "Gram Sabha verifies and passes a resolution with maps of claimed areas.",
          "Resolution sent to Sub-Divisional Level Committee (SDLC) for review.",
          "Final approval by District Level Committee (DLC).",
          "Title or record of rights issued jointly in the names of spouses.",
          "more",

        ]
      },
  3: {
    1: [
      "Chap 1: Kerala Land Conservancy Act, 1957",
      "1. What is this Act?",
      "A law enacted to prevent unauthorized occupation of Government land in Kerala.",
      "Defines Government property (roads, water bodies, unassessed lands).",
      "Provides procedures for eviction of illegal occupants.",
      "Imposes penalties for unauthorized occupation and removal of materials.",
      "2. Who is this Act for?",
      "Covered:",
      "Encroachers / Illegal Occupants – anyone occupying, building, cultivating, or fencing Government land without authority.",
      "Government Officers & Departments – Village Officers, Tahsildars, RDOs, District Collectors; authorized to inspect, issue notices, evict, or grant temporary licences.",
      "Local Bodies / Public Institutions – Panchayats, Municipalities, and other LSGIs when using Government land for public purposes.",
      "Not Covered:",
      "Privately assigned land under the Kerala Land Assignment Act, 1960.",
      "Private property with registered title deeds.",
      "3. Eligibility",
      "Individuals or institutions seeking permission or licence to occupy or build on Government land.",
      "Must be able to provide supporting documents and NOCs as required.",
      "Must not have been previously evicted for encroachment.",
      "4. Application Details",
      "Documents Required:",
      "Application Form – containing applicant details, land details (survey no., village, taluk, extent), purpose, and period.",
      "Identity & Address Proof – Aadhaar, Voter ID, Passport, Ration card, etc.",
      "Land Location & Map – certified sketch/site plan showing boundaries, access, and existing structures.",
      "Revenue Records – Village/revenue map, Thandaper entry, Village Officer certificate confirming Government ownership.",
      "No Objection Certificates (NOCs) – from Panchayat/Municipality, PWD, Irrigation Department, Forest Department as applicable.",
      "Purpose-specific Documents – building plan, agricultural plan, trade licence if applicable.",
      "Proof of Fee Payment – application/licence fee receipt.",
      "Affidavit/Undertaking – declaration to use land only for stated purpose and vacate if revoked.",
      "Submission:",
      "To Tahsildar or RDO, via Village Office or Taluk/Revenue Division office.",
      "Processing Time (Approx.):",
      "Verification: 15–30 days",
      "Site inspection: 30 days",
      "Final decision/licence issue: within 90 days",
      "more"
    ],
    2: [
       "Kerala Land Conservancy Rules, 1958",
       "1. What is this Act?",
       "The Kerala Land Conservancy Rules, 1958 are administrative rules made under the Kerala Land Conservancy Act, 1957 to prevent, detect, and remove unauthorised occupation (encroachment) of Government lands including porambokes, rivers, and other public properties.",
       "Purpose:",
       "To regulate the management and protection of Government lands and ensure proper action against illegal occupation or misuse.",
       "Scope:",
       "Extends to the entire State of Kerala.",
       "Authorities Responsible:",
       "Collector – Primary enforcement authority.",
       "Tahsildar – Conducts inspections, issues notices, and processes applications.",
       "Village Officer – Detects and reports encroachments.",
       "PWD / Local Bodies – Assist in enforcement on lands under their control.",
       "2. Who is this Act for?",
       "Applies to:",
       "Officers of the Land Revenue Department and related departments managing Government lands.",
       "Individuals or entities occupying, using, or extracting materials from Government lands.",
       "Does not apply to:",
       "Persons lawfully holding land under valid Government assignment or lease.",
       "Private lands not vested in the Government.",
       "3. Eligibility",
       "An occupant may be considered for assignment or lease only if:",
       "The land is eligible for assignment under existing Land Assignment Rules.",
       "The applicant qualifies under Government assignment norms.",
       "The applicant submits a written request agreeing to registry or lease terms.",
       "Otherwise, the individual is treated as an unauthorised occupant and subject to eviction and penalty.",
       "4. Application Details",
       "Documents Required:",
       "Application in prescribed form.",
       "Site sketch and mahazar showing boundaries and improvements.",
       "Identity proof (Aadhaar / Voter ID).",
       "Income and landless certificates (if applicable).",
       "Affidavit showing occupation details and period.",
       "Relevant forms (A, B, C, D, E, CC) as applicable.",
       "Procedure:",
       "Application or encroachment report submitted to the Village Office / Tahsildar.",
       "Field inspection and verification by revenue officials.",
       "Notice (Form B) issued to the occupant for hearing.",
       "Collector records statement and issues written order.",
       "If eligible → Assignment or lease under Land Assignment Rules.",
       "If ineligible → Eviction and recovery of assessment.",
       "Case records maintained in the Taluk Office.",
       "more information available at the Taluk Office."
    ],
    3: [
      "Kerala Conservation of Paddy Land and Wetland Act, 2008",
      "1. What is this Act?",
      "Enacted to conserve paddy lands and wetlands in Kerala.",
      "Restricts conversion or reclamation of such lands.",
      "Promotes food security, agricultural growth, and ecological protection.",
      "Applies to the entire State of Kerala and came into force on 12 August 2008.",
      "2. Who is this Act for / Eligibility",
      "Covered:",
      "Landowners / Occupants of Paddy Lands or Wetlands – anyone seeking to convert, reclaim, or use such lands.",
      "Government Authorities & Committees – for monitoring and enforcement:",
      "Local Level Monitoring Committee (LLMC)",
      "District Collector & District Level Authorised Committee (DLAC)",
      "State Level Committee",
      "RDOs, Tahsildars, and other authorized officers",
      "Local Self-Government Institutions – Panchayats, Municipalities, Corporations, for lawful public purposes.",
      "Not Covered:",
      "Lands already converted or reclaimed before the Act came into force.",
      "Conversion/reclamation without prior approval from LLMC or State Level Committee.",
      "3. Key Provisions / Eligibility Rules",
      "Prohibition: No person may convert/reclaim paddy or wetland without authorization.",
      "Permissible Use: Cultivation of intermediate crops (vegetables, pulses, fish) is allowed if ecological balance is maintained.",
      "Limits for Residential Reclamation:",
      "10 cents in Panchayat",
      "5 cents in Municipality/Corporation",
      "Incentives: Government may support and promote paddy cultivation.",
      "Penalties:",
      "Illegal conversion/reclamation → imprisonment 6 months–2 years + fine ₹50,000–₹1,00,000",
      "Companies and responsible officials are also liable",
      "4. Application Details / Procedure",
      "Authorities to Apply Through:",
      "LLMC for local approval (Panchayat/Municipality/Corporation)",
      "Collector or State Level Committee if no alternative land exists or for public purpose",
      "Documents / Requirements:",
      "Application Form – personal details, land details (survey no., village, extent), purpose.",
      "Proof of Land Ownership – revenue records or documents showing cultivation rights.",
      "NOC/Recommendation – from LLMC for conversion/reclamation.",
      "Supporting Documents – building plan, agricultural plan, ecological impact assessment (if applicable).",
      "Declaration / Undertaking – comply with Act, no ecological harm, personal use only (for residential cases).",
      "Submission:",
      "To the Local Level Monitoring Committee (LLMC) or Collector / State Level Committee as per type of reclamation/conversion.",
      "Appeals:",
      "To Collector within 30 days for residential purposes.",
      "Collector's decision is final for residential limits.",
      "Confiscation / penalties → appeal to District Court within 30 days.",
      "more"
    ],
    4: [
      "Chap 4: Kerala Conservation of Paddy Land and Wetland Rules",
      "1. What is this Rule?",
      "Framed under the Kerala Conservation of Paddy Land and Wetland Act, 2008.",
      "Purpose: Conserve paddy lands and wetlands, restrict unauthorized conversion/reclamation, promote agriculture, ensure food security, and protect the ecosystem.",
      "Applies to the entire State of Kerala and came into force immediately after publication.",
      "2. Who is this Rule for / Eligibility",
      "Covered:",
      "Landowners / Occupants of Paddy Lands or Wetlands – those seeking permission for cultivation, reclamation, or conversion.",
      "Government Authorities & Committees:",
      "Local Level Monitoring Committee (LLMC)",
      "District Level Authorised Committee (DLAC)",
      "State Level Committee",
      "Revenue Officers (RDOs, Tahsildars, Agricultural Officers)",
      "Local Self-Government Institutions – Panchayats, Municipalities, Corporations, for lawful public purposes.",
      "Not Covered:",
      "Land illegally converted or reclaimed without prior approval.",
      "Lands outside the Act's purview (not paddy/wetlands).",
      "3. Key Provisions / Eligibility Rules",
      "Prohibition: No conversion or reclamation without authorization.",
      "Permitted Use: Cultivation of intermediary crops without ecological harm.",
      "Residential Limits for Reclamation:",
      "10 cents in Panchayat",
      "5 cents in Municipality/Corporation",
      "Incentives: Government may support paddy cultivation.",
      "Penalties:",
      "Illegal conversion/reclamation → imprisonment 6 months–2 years + fine ₹50,000–₹1,00,000",
      "Companies and responsible officials are also liable",
      "4. Application Details / Procedure",
      "Authorities to Apply Through:",
      "LLMC for local-level approval (Panchayat/Municipality/Corporation)",
      "DLAC or State Level Committee for residential/public-purpose reclamation exceeding limits or requiring ecological review",
      "Documents / Requirements:",
      "Application Form – personal details, land details (survey no., village, extent), purpose.",
      "Proof of Land Ownership / Rights – revenue records or cultivation rights.",
      "NOC / Recommendation – from LLMC or competent authority.",
      "Supporting Documents – building plan, agricultural plan, ecological assessment (if applicable).",
      "Declaration / Undertaking – compliance with the Act, no ecological damage, personal use (for residential cases).",
      "Submission:",
      "To LLMC or Collector / State Level Committee depending on type of reclamation/conversion.",
      "Appeals:",
      "To Collector within 30 days for residential cases.",
      "Appeals against confiscation → District Court within 30 days.",
      "Enforcement:",
      "Authorized officers (RDO, Tahsildar, SI or above) may inspect, seize, and report violations.",
      "Collector can restore land, recover costs, enforce compliance, and allow remediation.",
      "more"
    ],
    5: [
      "Chap 5: Kerala Protection of River Banks and Regulation of Removal of Sand Rules, 2002",
      "1. What is this Act/Rule?",
      "Act: Kerala Protection of River Banks and Regulation of Removal of Sand Act, 2001.",
      "Rules (2002): Operationalize the Act.",
      "Purpose:",
      "Control sand removal from rivers in Kerala.",
      "Protect riverbanks and aquatic ecosystems.",
      "Regulate quantity, location, and methods of sand extraction.",
      "Penalize illegal mining and promote sustainable practices.",
      "2. Who is this Rule for / Eligibility",
      "Covered:",
      "Individuals / Contractors / Labourers – engaging in sand removal for legal purposes.",
      "Government Authorities:",
      "District Collector (DEC Chairman)",
      "Revenue Officers, Police, PWD, Irrigation, Mining & Geology",
      "Local Self-Government Authorities (Panchayats, Municipalities, Corporations)",
      "Committees:",
      "District Expert Committee (DEC)",
      "Kadavu Committee (local sand removal management)",
      "Not Covered / Restricted:",
      "Sand removal from unauthorized areas or without passes.",
      "Machinery use in sand removal (manual labour only, except as specifically allowed).",
      "3. Key Provisions / Eligibility Rules",
      "Sand Removal: Only from Kadavus approved by DEC.",
      "Timing & Method:",
      "6 a.m. to 3 p.m.",
      "Manual labour; maintain safe distance from banks, bridges, irrigation works.",
      "Pass System: Sand must be transported only with a valid pass issued by the Department of Mining & Geology and countersigned by the Local Authority.",
      "Price Fixation: Kadavu Committee sets rates; must be publicly notified.",
      "Prohibition / Ban: Seasonal or temporary bans may be imposed to protect the environment.",
      "Penalties:",
      "Illegal sand removal → seizure, confiscation, fines.",
      "Appeals to District Collector / Government within 15 days.",
      "4. Application Details / Procedure",
      "Authorities to Apply Through:",
      "District Collector for permissions to remove sand from DEC-approved Kadavus.",
      "Kadavu Committee for local supervision and approvals.",
      "Documents / Requirements:",
      "Application Form – details of applicant, vehicle, sand quantity, purpose, Kadavu location.",
      "Proof of Identity & Authorization – for contractors or labourers.",
      "Pass / Permit Requirements – issued only after DEC/Kadavu Committee approval.",
      "Compliance Undertaking – agreement to follow timing, quantity, and environmental rules.",
      "Submission:",
      "To District Collector / Kadavu Committee depending on sand source and quantity.",
      "Enforcement:",
      "Officers (RDO, SI, Mining, Revenue, Police) may inspect, seize illegal sand/vehicles, and report violations.",
      "Collector may confiscate or impose penalties; revenue goes to River Management Fund for ecological protection.",
      "more"
    ],
    6: [
       "Chap 5: Kerala Protection of River Banks and Regulation of Removal of Sand Rule, 2002",
       "1. What is this Act/Rule?",
       "Act: Kerala Protection of River Banks and Regulation of Removal of Sand Act, 2001.",
       "Rules (2002): Operationalize the Act.",

        "Purpose:",
        "Control sand removal from rivers in Kerala.",


        "Protect riverbanks and aquatic ecosystems.",


        "Regulate quantity, location, and methods of sand extraction.",


        "Penalize illegal mining and promote sustainable practices.",


        "2. Who is this Rule for / Eligibility",
        "Covered:",
        "Individuals / Contractors / Labourers – engaging in sand removal for legal purposes.",


        "Government Authorities:",


        "District Collector (DEC Chairman)",


        "Revenue Officers, Police, PWD, Irrigation, Mining & Geology",


        "Local Self-Government Authorities (Panchayats, Municipalities, Corporations)",


        "Committees:",


        "District Expert Committee (DEC)",


        "Kadavu Committee (local sand removal management)",


        "Not Covered / Restricted:",
        "Sand removal from unauthorized areas or without passes.",


        "Machinery use in sand removal (manual labour only, except as specifically allowed).",



        "3. Key Provisions / Eligibility Rules",
        "Sand Removal: Only from Kadavus approved by DEC.",

        "Timing & Method:",


        "6 a.m. to 3 p.m.",


        "Manual labour; maintain safe distance from banks, bridges, irrigation works.",


        "Pass System: Sand must be transported only with a valid pass issued by the Department of Mining & Geology and countersigned by the Local Authority.",


        "Price Fixation: Kadavu Committee sets rates; must be publicly notified.",


        "Prohibition / Ban: Seasonal or temporary bans may be imposed to protect the environment.",


        "Penalties:",


        "Illegal sand removal → seizure, confiscation, fines.",


        "Appeals to District Collector / Government within 15 days.",

        "4. Application Details / Procedure",
        "Authorities to Apply Through:",
        "District Collector for permissions to remove sand from DEC-approved Kadavus.",


        "Kadavu Committee for local supervision and approvals.",


        "Documents / Requirements:",
        "Application Form – details of applicant, vehicle, sand quantity, purpose, Kadavu location." ,  


        "Proof of Identity & Authorization – for contractors or labourers.",


        "Pass / Permit Requirements – issued only after DEC/Kadavu Committee approval.",


       "Compliance Undertaking – agreement to follow timing, quantity, and environmental rules.",


        "Submission:",
        "To District Collector / Kadavu Committee depending on sand source and quantity.",


        "Enforcement:",
        "Officers (RDO, SI, Mining, Revenue, Police) may inspect, seize illegal sand/vehicles, and report violations.",


        "Collector may confiscate or impose penalties; revenue goes to River Management Fund for ecological protection.",
        "For more information, visit the official website or contact the relevant authorities."
    ],
    7: [
    "Chap 7 : Kerala Minor Mineral Concession Rules, 2015 (with 2023 Amendments)",
    "Base: Gazette Extraordinary No. 288 dated 07-02-2015",
    "Amendment: S.R.O. No. 456/2023 (Gazette Extraordinary No. 1231 dated 31-03-2023)",
    "Effective from: 01 April 2023",
    "",
    "1. What is this Rule / Act?",
    "These Rules regulate the grant of quarrying permits and leases for all minor minerals in Kerala.",
    "They set procedures for application, approvals, extraction, transport, safety, payments, closure, and enforcement.",
    "The 2023 amendment aimed to prevent revenue leakage, strengthen regulation, simplify processes, and remove the Consolidated Royalty Payment (CRP) system.",
    "",
    "2. Who is this Rule for?",
    "• Applicants and holders of quarrying permits or leases.",
    "• Recognised Qualified Persons (RQP) who prepare mining plans.",
    "• Building permit holders who excavate or transport ordinary earth for construction.",
    "• Local Self-Government Institutions (Panchayats, Municipalities, Corporations) issuing permits.",
    "• Government departments/agencies executing public works involving excavation.",
    "• Crusher units and any person extracting, transporting, or storing minor minerals.",
    "",
    "3. Eligibility Criteria",
    "To obtain a permit or lease, the applicant must:",
    "• Have an approved Mining Plan prepared by an RQP.",
    "• Hold Environmental Clearance (EC), where applicable.",
    "• Produce a Possession & Enjoyment Certificate (PEC) from the Village Officer.",
    "• If land is not in their possession: submit notarized owner consent + registered lease (post LoI).",
    "• Obtain applicable NOCs:",
    "  - District Collector (for poramboke land)",
    "  - LSGI Secretary (for LSGI land)",
    "  - Divisional Forest Officer (for forest land)",
    "• Provide PAN and latest ITR (or affidavit if not an assessee).",
    "",
    "4. Application Details",
    "For Quarrying Permit (area <1 hectare; Schedule I items 1, 2, 3, 5):",
    "• Submit Form A with:",
    "  - Survey map, demarcation certificate, “not specially assigned” certificate.",
    "  - PEC, NOCs, owner consent (if required).",
    "• Site inspection → issue of Letter of Intent (LoI).",
    "• Obtain Mining Plan approval (RQP) and other statutory licences (EC, PCB, etc.).",
    "• Pay advance royalty for the approved annual quantity.",
    "• Permit issued; obtain Movement Permit (Form M) and Transit Pass under KMPPIMST Rules.",
    "",
    "For Quarrying Lease (Govt-vested minerals, ≥1 hectare):",
    "• Submit Form B with: PAN, ITR/affidavit, survey map, PEC, NOCs, and owner consent.",
    "• Letter of Intent (LoI) issued to get EC and other licences.",
    "• Submit Approved Mining Plan (RQP) and registered lease (if applicable).",
    "• Execute lease deed and register within 6 months.",
    "• Obtain Movement Permit (Form R) and transit passes under KMPPIMST Rules.",
    "",
    "5. Ordinary Earth for Building Construction",
    "• No quarrying permit needed if extraction is only for foundations and the building doesn’t require EC.",
    "• Must have a valid building permit from LSGI.",
    "• For transporting earth outside property:",
    "  - Obtain Movement Permit (Form S) and Transit Pass Form O(A).",
    "  - Submit Affidavit (Form T) – commit to finish basement within 1 year, ensure safety & compliance.",
    "  - Pay royalty (₹40/tonne) before movement.",
    "• Issuing authority:",
    "  - LSGI Secretary – plinth ≤ 3000 sq. ft.",
    "  - District Geologist – plinth > 3000 sq. ft.",
    "• Penalties:",
    "  - Non-completion within 1 year → 5× royalty fine.",
    "  - Excess/outside excavation → 5× royalty on excess + permit cancellation.",
    "",
    "6. Royalty and Rates (as per Schedule I – 2023)",
    "| Mineral | Rate |",
    "|---|---|",
    "| Granite/Laterite (Building Stone) | ₹48/tonne |",
    "| Dimension Stone | ₹6,000/m³ |",
    "| Ordinary Earth | ₹40/tonne |",
    "| Ordinary Clay/Sand/Gravel | ₹80/tonne |",
    "| Laterite (other than building stone) | ₹190/tonne |",
    "| Kankar/Limestone/Limeshell | ₹150/tonne |",
    "| China Clay/Kaolin (Crude/Processed) | ₹100/₹1,500 per tonne |",
    "| Silica Sand | ₹500/tonne |",
    "| Quartz | ₹100/tonne |",
    "",
    "• Advance royalty: Full annual amount upfront; non-refundable.",
    "• Interest on delayed payment: 12% from 60th day.",
    "• Installments: Up to 6 allowed by Government.",
    "• “No dues, no concession”: No new permit/renewal if dues pending.",
    "more"
    ]
  },
  4: {
    1: [
      "Chap 1: The Kerala Land Relinquishment Act, 1958 (Act 38 of 1958)",
      "What is this Act?",
      "This Act provides a legal framework for voluntary, unconditional surrender (\"relinquishment\") of land in favour of the Government of Kerala.",
      "It covers:",
      "Relinquishment of whole or part of land by registered holders.",
      "Joint relinquishment where land is in a cultivating tenant's possession.",
      "Procedures including enquiry, notice, objection, acceptance/rejection, appeal, revision, and vesting.",
      "Who is this Act for?",
      "This Act is meant for:",
      "Registered holders of land (when in their possession and free of encumbrances).",
      "Registered holder + cultivating tenant + intermediaries (jointly), if land is in tenant's possession.",
      "\"Persons interested\" in the land (to receive notice and raise objections).",
      "Not eligible:",
      "Sole relinquishment when land is in a tenant's possession (joint consent required).",
      "Land with arrears or encumbrances.",
      "Land outside Kerala or matters not relating to immovable land relinquishment.",
      "Eligibility",
      "Applicant(s) must be competent registered holder(s) of the land.",
      "Land must be free of encumbrances and in lawful possession.",
      "For tenant-possessed land: joint consent of registered holder + cultivating tenant + intermediaries.",
      "For jointly registered land: consent of all co-registered holders.",
      "Application Details",
      "Applicants should submit:",
      "Prescribed application form to RDO.",
      "Identity/address proof of applicant(s).",
      "Proof of title/registration (ROR/Thandaper, latest land tax receipts).",
      "Encumbrance certificate showing land is free of encumbrances.",
      "Evidence of possession (self or tenant) and, if required, joint consent/affidavits of all parties.",
      "Sketch and survey details of land (survey/subdivision, extent, village).",
      "Land revenue arrears clearance certificate, if applicable.",
      "Declaration of unconditional relinquishment.",
      "Declaration: Applicant declares unconditional relinquishment of all rights, title, and interest in the land in favour of the Government of Kerala.",
      "more"
    ],
      2: [
      "Chap 2: Kerala Land Relinquishment Rules, 1958",
      "(Framed under Section 6 of the Kerala Land Relinquishment Act, 1958)",
      "1. What is this Rule?",
      "These Rules prescribe the procedure, forms, notices, and enquiry process for voluntary, unconditional surrender (relinquishment) of land to the Government of Kerala. They also cover record updates, field verification, and appeal/revision mechanisms, including provisions for Bhoodan Movement donations.",
      "2. Who is this Rule for?",
      "Registered holders of land wishing to relinquish land to the Government.",
      "Bhoodan Movement donors (with attested Danapatrom).",
      "Persons interested in the land (to file objections/claims).",
      "Revenue authorities (RDO, Tahsildar, Village Officer) implementing the process.",
      "Exclusions:",
      "Conditional surrenders.",
      "Land rendered unfit for use by the holder.",
      "Transfers to private parties or non-Government entities.",
      "3. Eligibility",
      "Land must be unencumbered (free of mortgages or legal claims).",
      "Relinquishment must be voluntary and unconditional.",
      "For jointly registered land: consent of all co-registered holders required.",
      "For land in tenant's possession: joint consent of registered holder + tenant + intermediaries.",
      "Bhoodan donations: must have attested Danapatrom.",
      "4. Application Details",
      "Form A – Application for Relinquishment",
      "Applicant details: Name, address, village.",
      "Land details: Survey/sub-division number, total extent, extent proposed to relinquish, tax details.",
      "Reason/purpose for relinquishment.",
      "Possession details: In applicant's possession or in tenant's possession (with joint consent).",
      "Bhoodan donation: Danapatrom attached (if applicable).",
      "Declaration: Confirm unconditional relinquishment of all rights.",
      "Enclosures: Identity/address proof, Danapatrom (if Bhoodan), tax receipts/encumbrance certificates (optional).",
      "Submission:",
      "Submit to Revenue Divisional Officer (RDO) of the division where the land is located.",
      "more"
    ],
      3: [],
      4: []
      },

    5: {
        1: [],
        2: [],
        3: [
      "Chap 3: Kerala Stamp Act, 1959 (Act 17 of 1959)",
      "1. What is this Act?",
      "Legislation governing the levy, payment, and adjudication of stamp duty on instruments executed or received in Kerala. It sets out processes for stamping, valuation, enforcement, and refunds/allowances.",
      "Scope:",
      "Covers instruments executed in Kerala or brought into Kerala.",
      "Prescribes impressed or adhesive stamps.",
      "Provides penalties for non-compliance and rules for refunds.",
      "2. Who is this Act for?",
      "Individuals or entities executing instruments subject to stamp duty in Kerala.",
      "Public officers, registrars, licensed stamp vendors, treasuries, and banks issuing stamps.",
      "Applicants seeking adjudication or refunds/allowances.",
      "Exclusions:",
      "Court fees.",
      "Instruments exempted under the Act or Schedule.",
      "Stamps purchased outside Kerala for use in Kerala.",
      "3. Eligibility",
      "Any person executing a chargeable instrument under the Act.",
      "Must use Kerala-issued stamps for instruments executed in Kerala.",
      "Correct mode of stamping (impressed or adhesive) and proper denomination must be followed.",
      "Adherence to valuation rules (consideration, foreign exchange, securities).",
      "4. Application Details",
      "For Adjudication:",
      "Instrument/draft + covering application specifying the Article of the Stamp Act.",
      "Valuation details (consideration, forex, securities).",
      "Proof of payment.",
      "English translation (if instrument is in non-English language).",
      "For Refunds/Allowances:",
      "Original spoiled, misused, or unused stamps/instruments.",
      "Affidavit detailing the claim.",
      "Submission:",
      "Submit to the Proper Officer in Kerala (or Collector if executed outside Kerala).",
      "Officer verifies valuation, eligibility, and mode of stamping.",
      "On approval, stamps are impressed/affixed, cancelled properly, and instruments returned for execution/registration.",
      "more"
          ],
        4: []
      },
    6: {
        1: [],
        2: [
        "Chap 2: Kerala Protection of River Banks and Regulation of Removal of Sand Act, 2001 — Easy Summary",
        "",
        "1) What is this Act?",
        "The Act aims to protect river banks and riverbeds in Kerala by regulating the removal of sand to prevent erosion, environmental degradation, and destruction of river ecosystems.",
        "It provides for the formation of District Expert Committees (DECs) and Kadavu Committees to monitor and control sand removal, fix permissible quantities, and enforce seasonal or permanent bans when needed.",
        "It also establishes a River Management Fund for riverbank development and ecological restoration.",
        "",
        "2) Who is this Act for?",
        "Applies to:",
        "• All persons, agencies, and local authorities engaged in the extraction, transport, or sale of river sand in Kerala.",
        "• Public officials (Revenue, Irrigation, Police, Local Self-Government, Geology, and Environment Departments) responsible for implementing and supervising sand regulation.",
        "",
        "Does not apply to:",
        "• Lawful quarrying or sand mining under valid permits issued in accordance with this Act.",
        "• Activities exempted or specifically permitted by the Government for public works or scientific purposes.",
        "",
        "3) Eligibility",
        "• Only manual sand removal is permitted, and only from approved Kadavus (river stretches) identified by the District Expert Committee.",
        "• Applicants or cooperatives must be approved by the Kadavu Committee and follow conditions on time, quantity, and method.",
        "• No mechanised removal, and extraction must not occur within restricted zones (e.g., 10 m from banks, 500 m from bridges).",
        "• Priority may be given to local labour groups registered with the local authority.",
        "",
        "4) Application Details",
        "• Application to be submitted to the District Collector or Kadavu Committee through the Local Authority (Panchayat or Municipality).",
        "• Must include:",
        "  - Name, address, and purpose of sand removal.",
        "  - Location and details of Kadavu.",
        "  - Consent/recommendation from the Kadavu Committee.",
        "  - Identity proof and labour registration details (if applicable).",
        "• Permit/pass is issued by the Department of Mining and Geology, countersigned by the Local Authority.",
        "• Fee: Fixed as per rules; revenue shared 50% to the River Management Fund for conservation.",
        "• Violation: Leads to seizure of vehicles, imprisonment up to 2 years, or fine up to ₹25,000.",
        "more"
        ],
        3: [],
        4: [],
        5: []
      },
  },
    ml: {
      1: {
        1: [],
        2: [],
        3: [],
        4: [],
        5: []
      },
      2: {
        1: [],
        2: [],
        3: []
      },
      3: {
        1: [],
        2: [],
        3: [],
        4: [],
        5: [],
        6: [],
        7: []
      },
      4: {
        1: [],
        2: [],
        3: [],
        4: []
      },
      5: {
        1: [],
        2: [],
        3: [],
        4: []
      },
      6: {
        1: [],
        2: [],
        3: [],
        4: [],
        5: []
      }
    },
    ta: {
      1: {
        1: [],
        2: [],
        3: [],
        4: [],
        5: []
      },
      2: {
        1: [],
        2: [],
        3: []
      },
      3: {
        1: [],
        2: [],
        3: [],
        4: [],
        5: [],
        6: [],
        7: []
      },
      4: {
        1: [],
        2: [],
        3: [],
        4: []
      },
      5: {
        1: [],
        2: [],
        3: [],
        4: []
      },
      6: {
        1: [],
        2: [],
        3: [],
        4: [],
        5: []
      }
    }
  }
};
// ------------------- STATE -------------------
const state = { lang: "English", topicIndex: null, detailIndex: null };

// ------------------- ELEMENTS -------------------
const msgs = document.getElementById("msgs");
const panel = document.getElementById("panel");
const panelList = document.getElementById("panelList");
const panelTitle = document.getElementById("panelTitle");
const currentChoice = document.getElementById("currentChoice");

// ------------------- INITIAL MESSAGE -------------------
appendBubble(
  `Select language <br>ഭാഷ തിരഞ്ഞെടുക്കുക <br>மொழியை தேர்ந்தெடு<div class="chips">` +
    data.languages
      .map(l => `<button class="chip" onclick="chooseLang('${l}')">${l}</button>`)
      .join("") +
    `</div>`
);

// ------------------- CORE FUNCTIONS -------------------
function appendBubble(text, who = "bot", actionsHTML = "") {
  const el = document.createElement("div");
  el.className = "bubble " + (who === "bot" ? "bot" : "user");
  el.innerHTML = text + (actionsHTML ? `<div>${actionsHTML}</div>` : "");
  msgs.appendChild(el);
  msgs.scrollTop = msgs.scrollHeight;
}

function openPanel(type) {
  panel.classList.add("open");
  panelList.innerHTML = "";

  if (type === "language") {
    panelTitle.textContent = "Choose Language";
    data.languages.forEach(l => {
      const b = document.createElement("button");
      b.textContent = l;
      b.onclick = () => {
        chooseLang(l);
        closePanel();
      };
      panelList.appendChild(b);
    });
  } else if (type === "topic") {
    panelTitle.textContent = "Choose Topic";
    data.topics[state.lang].forEach((m, i) => {
      const b = document.createElement("button");
      b.innerHTML = `<strong>${i + 1}.</strong> ${m}`;
      b.onclick = () => {
        chooseTopic(i + 1);
        closePanel();
      };
      panelList.appendChild(b);
    });
  }
}

function closePanel() {
  panel.classList.remove("open");
}

document.getElementById("openLang").addEventListener("click", () => openPanel("language"));
document.getElementById("panelClose").addEventListener("click", closePanel);
document.getElementById("restart").addEventListener("click", () => location.reload());

// ------------------- LANGUAGE -------------------
window.chooseLang = function (l) {
  state.lang = l;
  state.topicIndex = null;
  state.detailIndex = null;
  appendBubble(`<em>Language selected:</em> <strong>${l}</strong>`, "user");
  updateChoiceLabel();

  setTimeout(() => {
    appendBubble(
      "Now choose topic:<div class='chips'>" +
        data.topics[l]
          .map((m, i) => `<button class="chip" onclick="chooseTopic(${i + 1})">${m}</button>`)
          .join("") +
        "</div>"
    );
  }, 400);
};

function updateChoiceLabel() {
  const parts = [`Lang: ${state.lang}`];
  if (state.topicIndex) parts.push(`Topic: ${data.topics[state.lang][state.topicIndex - 1]}`);
  currentChoice.textContent = parts.join(" • ");
}

// ------------------- TOPIC -------------------
window.chooseTopic = function (sub) {
  state.topicIndex = sub;
  updateChoiceLabel();

  const langKey = getLangKey();
  const details = data.details[langKey][sub] || [];

  if (!details.length) {
    appendBubble("No details found for this topic.", "bot");
    return;
  }

  const chips = details
    .map((t, i) => `<button class="chip" onclick="chooseDetail(${i + 1})">${t}</button>`)
    .join("");
  appendBubble(
    `<strong>${sub}. ${data.topics[state.lang][sub - 1]}</strong><br>Select a detail:`,
    "bot",
    `<div class='chips'>${chips}</div>`
  );
};

// ------------------- DETAIL -------------------
window.chooseDetail = function (detailIndex) {
  state.detailIndex = detailIndex;
  const langKey = getLangKey();

  const more = data.moredetails[langKey]?.[state.topicIndex]?.[detailIndex] || [];
  appendBubble(`<em>Detail selected:</em> ${data.details[langKey][state.topicIndex][detailIndex - 1]}`, "user");

  if (more.length > 0) {
    appendBubble(
      "More details:<ul style='margin-left:18px'>" +
        more.map(m => `<li>${m}</li>`).join("") +
        "</ul>",
      "bot",
      `<button class='btn small' onclick='downloadPDF(${state.topicIndex}, ${detailIndex})'>Download PDF</button>`
    );
  } else {
    appendBubble("No further details available for this section.", "bot");
  }
};

// ------------------- PDF DOWNLOAD -------------------
async function downloadPDF(topicIndex, detailIndex) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const langKey = getLangKey();

  const topicTitle = data.topics[state.lang][topicIndex - 1];
  const detailTitle = data.details[langKey][topicIndex][detailIndex - 1];
  const more = data.moredetails[langKey]?.[topicIndex]?.[detailIndex] || [];

  doc.setFontSize(16);
  doc.text(topicTitle, 40, 60);
  doc.setFontSize(13);
  doc.text(`Detail: ${detailTitle}`, 40, 90);

  let y = 120;
  more.forEach(line => {
    const split = doc.splitTextToSize(line, 480);
    doc.text(split, 40, y);
    y += (split.length * 14) + 8;
  });

  doc.setFontSize(10);
  doc.text(`Generated by Land Laws Helper — ${state.lang}`, 40, doc.internal.pageSize.height - 40);

  const fname = `landlaws_${topicIndex}_${state.lang}.pdf`;
  doc.save(fname);
  appendBubble(`<em>PDF generated:</em> <strong>${fname}</strong>`, "bot");
}

// ------------------- HELPERS -------------------
function getLangKey() {
  return state.lang === "English" ? "en" : state.lang === "Malayalam" ? "ml" : "ta";
}
