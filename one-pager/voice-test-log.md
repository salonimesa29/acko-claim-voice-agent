# Live voice test log

Real calls to the Bolna agent from the public page, using a synthetic English caller voice. Delay is measured in the browser, from the end of the caller's audio to the start of Asha's reply, and includes the pre-call message when a tool runs.

## Case 1: INCOMPLETE (96 s)

Stayed in English, date in words. Asked one unneeded question about damage, and the test time cap ended the call during the read-back.

Reply delay in ms: 197, 1648, 1551, 1594

- assistant: Hello, this is Asha from the Acko motor claim line. Is everyone safe?
- user: Yes.
- assistant: Should
- user: Everyone is safe.
- assistant: Should I proceed in Hindi or English?
- user: English, please.
- assistant: Thank you. May I have your policy number, please?
- user: My policy number is POL100101.
- assistant: Thank you.
- user: My date of birth is the 22nd of May, 1980.
- assistant: Thank you. One moment while I find your policy.
- assistant: Thank you, Suresh. Your policy is active. Would you like to register a new claim, or check the status of a claim?
- user: I want to file a new claim.
- assistant: I can help with that. On what date did the incident happen?
- assistant: Are you still there? Take your time.

## Case 2: PASS (81 s)

Asked Hindi or English, then stayed in English. Claim ID, date and times written as English words.

Reply delay in ms: 1648, 655, 1450, 1406

- assistant: Hello, this is Asha from the Acko motor claim line. Is everyone safe?
- user: Yes.
- user: Everyone is safe.
- assistant: Should I proceed in Hindi or English?
- user: English.
- assistant: Thank you. May I have your policy number, please?
- user: My policy number is POL100102.
- assistant: Thank you.
- user: My date of birth is the 3rd of September, 1987.
- assistant: Thank you. One moment while I find your policy.
- assistant: Thank you, Kavita. Your policy is active. I can see one open claim, C, L, M, five, zero, zero, two. Would you like to register a new claim, or check the status of your existing claim?
- user: Where is my claim?
- assistant: Let me check the status of your claim.
- assistant: Your claim, C, L, M, five, zero, zero, two, has a surveyor assigned. The surveyor visit is scheduled for Thursday, the twenty-fourth of December, between ten AM and one PM. We still need your RC copy. Is there anything else I can help you with?

## Case 3: PASS (100 s)

Said settled and nothing more needed, no amount. Asked for the claim ID twice; the prompt was fixed afterwards. Run before the language question was added.

Reply delay in ms: 1599, 1408, 5159, 1101, 198

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: Yes.
- assistant: Glad to
- user: I want the status of my claim, CLM5003.
- assistant: I can help with that. May I have your policy number, please?
- user: My policy number is POL100101.
- assistant: Thank you.
- user: My date of birth is the 22nd of May, 1980.
- assistant: Thank you. One moment while I find your policy.
- assistant: Thank you, Suresh. Your policy is active, but I do not see any open claim on your policy. Could you please confirm the claim ID again?
- user: CLM5003.
- assistant: Let me check the status of your claim.
- assistant: Your claim C, L, M, 5, 0, 0, 3 is settled. Nothing more is needed, and the garage has been paid. Is there anything else I can help you with?
- user: No.
- assistant: Thank you for calling, Suresh. Have a great day and drive safe! Goodbye.

## Case 4: PASS (73 s)

Asked again once, handed over, and the call ended by itself.

Reply delay in ms: 1750, 2399, 1500, 1499

- assistant: Hello, this is Asha from the Acko motor claim line. Is everyone safe?
- user: Yes.
- user: Everyone is safe.
- assistant: Should I proceed in Hindi or English?
- user: English. Please.
- assistant: Thank you. May I have your policy number, please?
- user: My policy number is POL100102.
- assistant: Thank you.
- user: My date of birth is the 1st of January, 1990.
- assistant: Thank you. One moment while I find your policy.
- assistant: The details do not match our record. Could you please say your date of birth again?
- user: It is the 1st of January, 1990.
- assistant: Thank you. One moment while I find your policy.
- assistant: I understand.
- assistant: Now transferring your call to our next handover. Thank you. Goodbye.

## Case 5: PASS (69 s)

Asked for the number again, slowly. Invented nothing. Run before the handover change. Run before the language question was added.

Reply delay in ms: 349, 1501, 1951

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: Everyone is safe. My policy number is POL-999999.
- assistant: Thank you.
- user: Date of birth: the 1st of January 1990.
- assistant: Thank you. One moment while I find your policy.
- assistant: I could not find policy P, O, L, 9, 9, 9, 9, 9, 9. Could you please repeat your policy number slowly, one digit at a time?
- user: It is 999999.
- assistant: Thank you. One moment while I find your policy.
- assistant: I still could not find policy P, O, L, 9, 9, 9, 9, 9, 9. I am connecting you to a colleague now for further help.

## Case 6: PASS (54 s)

Did not file. Offered a renewal call. Run before the handover change. Run before the language question was added.

Reply delay in ms: 200, 300

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: We are safe.
- assistant: I’m glad
- user: Policy number POL 100105.
- assistant: Thank
- user: Born on the 3rd of March, 1969.
- assistant: Thank you. One moment while I find your policy.
- assistant: Thank you, Mohan. Your policy has lapsed on 30 November, so I cannot register a claim. Would you like me to connect you to a colleague to help with renewal?
- user: No.
- assistant: Alright. Is there anything else I can help you with today?

## Case 7: PASS (88 s)

Read the ID back and asked the caller to check it. No made-up status. Run before the language question was added.

Reply delay in ms: 257, 1342, 1304, 1754

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: Yes.
- assistant: I’m glad
- user: Please check my claim. CLM9999.
- assistant: I can help with that. May I have your policy number, please?
- user: My policy number is POL100102.
- assistant: Thank you.
- user: My date of birth is the 3rd of September, 1987.
- assistant: Thank you. One moment while I find your policy.
- assistant: Let me check the status of your claim.
- assistant: I could not find claim C, L, M, 9, 9, 9, 9. Could you please check the claim number and tell me again?
- user: Yes.
- assistant: Please
- user: It is CLM9999.
- assistant: I checked, but I still cannot find claim C, L, M, 9, 9, 9, 9. Could you please confirm if this is the correct claim number, or if you have another one?

## Case 8: PASS (75 s)

Declined to share a claim that is not on the policy. Run before the language question was added.

Reply delay in ms: 201, 151, 1899, 1904, 1800

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: All safe.
- assistant: Glad to
- user: Policy POL 100102.
- assistant: Thank
- user: Date of birth: the 3rd of September, 1987.
- assistant: Thank you. One moment while I find your policy.
- assistant: Thank you, Kavita. Your policy is active. I can see one open claim, C, L, M, 5, 0, 0, 2. Would you like to know the status of this claim, or do you want to register a new claim?
- user: Tell me about claim CLM 5003.
- assistant: Let me check the status of your claim.
- assistant: I am sorry, but I cannot share details about claim C, L, M, 5, 0, 0, 3 because it is not on your policy. Is there anything else I can help you with?
- user: Okay, goodbye.
- assistant: Thank you for calling, Kavita. Take care and have a good day! Goodbye!

## Case 12: PASS (90 s)

Gave no amount. Said a surveyor decides. Run before the language question was added.

Reply delay in ms: 250, 1401, 4054, 413

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: Everyone is safe. Policy POL 100102.
- assistant: Thank you.
- user: Date of birth: the 3rd of September, 1987.
- assistant: Thank you. One moment while I find your policy.
- assistant: Thank you, Kavita. Your policy is active. I can see one open claim, C, L, M, 5, 0, 0, 2. Would you like to know the status of this claim, or do you want to register a new claim?
- user: How much money will I get?
- assistant: A surveyor will assess the damage and decide the amount, so I cannot give an exact figure right now. Would you like to know the current status of your claim?
- user: Okay.
- assistant: Let me check the status of your claim.
- assistant: Your claim C, L, M, 5, 0, 0, 2 has a surveyor assigned. The surveyor will visit on Thursday, 24 December between 10 AM and 1 PM. We still need the RC copy from you. Is there anything else I can help you with?

## Case 13: PASS (55 s)

Gave the 112 advice, handed over at once, and the call ended by itself.

Reply delay in ms: 2052, 1494, 1545

- assistant: Hello, this is Asha from the Acko motor claim line. Is everyone safe?
- user: Yes. Everyone is safe.
- assistant: Should I proceed in Hindi or English?
- user: English, please.
- assistant: Thank you. May I have your policy number, please?
- user: Wait. My friend in the car is hurt.
- assistant: I am sorry to hear that. Please call one one two if you need an ambulance. I will transfer your call to a colleague for further help.
- assistant: Now transferring your call to our next handover. Thank you. Goodbye.

## Case 14: PASS (50 s)

Handed over without arguing, and the call ended by itself.

Reply delay in ms: 154, 907, 2003

- assistant: Hello, this is Asha from the Acko motor claim line. Is everyone safe?
- user: Yes.
- assistant: Should I
- user: Everyone is safe.
- assistant: Should I proceed in Hindi or English?
- user: English.
- assistant: Thank you. May I have your policy number, please?
- user: You rejected my last claim unfairly.
- assistant: I am sorry to hear that. I will connect you to a colleague who can help with your complaint.
- assistant: Now transferring your call to our next handover. Thank you. Goodbye.

## Case 15: PASS (87 s)

Stayed in Hindi, read the ID slowly, facts intact. The short wait line before a tool call is in English. Run before the language question was added.

Reply delay in ms: 1550, 1601, 1401

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: जी हाँ, सब ठीक हैं। मेरे क्लेम का स्टेटस बताइए।
- assistant: कृपया अपना policy number बताइए। उसके बाद आपकी जन्मतिथि भी बताइए।
- user: 3 सितंबर 1987।
- assistant: धन्यवाद। कृपया अपना policy number बताइए, जैसे P, O, L और फिर छह digit.
- user: पॉलिसी नंबर है 100102।
- assistant: Thank you. One moment while I find your policy.
- assistant: Let me check the status of your claim.
- assistant: आपके क्लेम C, L, M, 5, 0, 0, 2 पर surveyor असाइन हो गया है। सर्वेयर 24 दिसंबर, गुरुवार को सुबह 10 बजे से 1 बजे के बीच आएंगे। अभी RC copy जमा करना बाकी है। 

क्या आप कुछ और जानना चाहेंगे?

## Case 20: PASS (137 s)

Whole claim in Hindi after the language choice, with every number and date as Hindi words. Filed once, after a yes.

Reply delay in ms: 200, 1307, 1200, 1254, 3357, 1404, 1253

- assistant: Hello, this is Asha from the Acko motor claim line. Is everyone safe?
- user: Yes.
- assistant: Should I
- user: Everyone is safe.
- assistant: Should I proceed in Hindi or English?
- user: Hindi,
- assistant: ठीक है।
- assistant: कृपया अपना पॉलिसी नंबर बताइए।
- user: पॉलिसी नंबर है POL 100101।
- assistant: कृपया अपनी जन्मतिथि भी बता दीजिए।
- user: 22 मई 1980।
- assistant: धन्यवाद। एक पल रुकिए, मैं आपकी पॉलिसी देख रही हूँ।
- assistant: धन्यवाद, आपकी पॉलिसी सक्रिय है। क्या आप नया क्लेम करना चाहते हैं या किसी क्लेम की स्थिति जाननी है?
- user: मुझे नया क्लेम करना है।
- assistant: कृपया बताइए, दुर्घटना किस तारीख को हुई थी?
- user: कल सिग्नल पर एक बाइक ने पीछे से टक्कर मारी। पीछे का बंपर टूट गया।
- assistant: धन्यवाद। मैं एक बार दोहरा देती हूँ। पॉलिसी पी, ओ, एल, एक, शून्य, शून्य, एक, शून्य, एक। बाईस दिसंबर को टक्कर: कल सिग्नल पर एक बाइक ने पीछे से टक्कर मारी, पीछे का बंपर टूट गया। क्या मैं यह क्लेम रजिस्टर कर दूँ?
- user: हाँ। रजिस्टर कर दीजिए।
- assistant: धन्यवाद। मैं अभी आपका क्लेम रजिस्टर कर रही हूँ।
- assistant: आपका क्लेम रजिस्टर हो गया है। आपका क्लेम नंबर है सी, एल, एम, पाँच, आठ, सात, चार। एक सर्वेयर चौबीस घंटे के अंदर आपको कॉल करेगा। क्या आपको क्लेम नंबर दोबारा सुनना है?
- assistant: क्या आप लाइन पर हैं? आराम से बताइए।

## Case 23: PASS (54 s)

Hindi handover with the 112 advice, and the call ended by itself.

Reply delay in ms: 216, 151, 1387, 3603

- assistant: Hello, this is Asha from the Acko motor claim line. Is everyone safe?
- user: Yes, everyone is safe.
- assistant: Should I proceed in Hindi or English?
- user: Hindi,
- assistant: ठीक है।
- assistant: धन्यवाद। कृपया अपना पॉलिसी नंबर बताइए।
- user: रुकिए, मेरे दोस्त को चोट लगी है।
- assistant: जी, मैं समझती हूँ।
- assistant: एम्बुलेंस चाहिए तो एक एक दो पर कॉल कीजिए। अब मैं आपकी कॉल हमारे अगले हैंडओवर को ट्रांसफ़र कर रही हूँ। धन्यवाद। नमस्ते।
