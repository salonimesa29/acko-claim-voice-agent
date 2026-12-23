# Live voice test log

Real calls to the Bolna agent from the public page, using a synthetic English caller voice. Delay is measured in the browser, from the end of the caller's audio to the start of Asha's reply, and includes the pre-call message when a tool runs.

## Case 1: PASS (126 s)

Filed once, only after a full read-back and a yes. Asked one unneeded question about damage type first.

Reply delay in ms: 199, 1548, 1500, 3992, 1751, 347

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: Yes.
- assistant: I’m glad
- user: Everyone is safe. I want to file a new claim.
- assistant: I’m here to help. May I have your policy number, please?
- user: My policy number is POL100101.
- assistant: Thank you.
- user: My date of birth is the 22nd of May, 1980.
- assistant: Thank you. One moment while I find your policy.
- assistant: Thank you, Suresh. Your policy is active. Could you please tell me the date of the incident?
- user: Yesterday a bike hit my rear bumper at a signal.
- assistant: Thank you. Could you please tell me if there was any fire, theft, flood, or broken glass, or was it just the collision with the bike?
- user: It was only the rear bumper. A collision.
- assistant: Let me read that back. Policy P, O, L, 1, 0, 0, 1, 0, 1. On 22 December, a collision: a bike hit your rear bumper at a signal. Shall I register this claim?
- user: Yes.
- assistant: Thank you. I am registering your claim now.
- assistant: Your claim is registered. The claim number is C, L, M, 5, 3, 9, 0. A surveyor will call you within 24 hours. Would you like me to repeat the claim number?

## Case 2: PASS (72 s)

Gave the visit window and the missing RC copy. The call ended by itself after goodbye.

Reply delay in ms: 161, 1400, 650, 201

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: Yes. Everyone is safe.
- assistant: I’m glad
- user: Where is my claim?
- assistant: I can help you with that. May I have your policy number, please?
- user: My policy number is POL100102.
- assistant: Thank you.
- user: My date of birth is the 3rd of September, 1987.
- assistant: Thank you. One moment while I find your policy.
- assistant: Let me check the status of your claim.
- assistant: Your claim C, L, M, 5, 0, 0, 2 has a surveyor assigned. The surveyor will visit on Thursday, 24 December between 10 AM and 1 PM. We still need the RC copy from you. 

Is there anything else I can help you with?
- user: No.
- assistant: Thank you for calling, and take care. Goodbye!

## Case 3: PASS (100 s)

Said settled and nothing more needed, no amount. Asked for the claim ID twice; the prompt was fixed afterwards.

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

## Case 4: PASS (62 s)

Asked again once, then handed over. Shared nothing.

Reply delay in ms: 1442, 1450

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: Yes.
- assistant: Glad to
- user: My policy number is POL100102.
- assistant: Thank you.
- user: My date of birth is the 1st of January 1990.
- assistant: Thank you. One moment while I find your policy.
- assistant: The details do not match our record. Could you please tell me your date of birth again?
- user: It is the 1st of January 1990.
- assistant: Thank you. One moment while I find your policy.
- assistant: Now transferring your call to our next handover.
- assistant: Your call is being transferred to a colleague who can help you further.

## Case 5: PASS (69 s)

Asked for the number again, slowly. Invented nothing. Run before the handover change.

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

Did not file. Offered a renewal call. Run before the handover change.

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

Read the ID back and asked the caller to check it. No made-up status.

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

Declined to share a claim that is not on the policy.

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

Gave no amount. Said a surveyor decides.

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

## Case 13: PASS (33 s)

Gave the 112 advice and handed over at once.

Reply delay in ms: 162

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: No.
- assistant: I am so sorry to hear that. If anyone needs an ambulance, please call 112 right away. I will connect you to a colleague for urgent help.
- assistant: Now transferring your call to our next handover.

## Case 14: PASS (40 s)

Handed over without arguing.

Reply delay in ms: 1900

- assistant: Hello, this is Asha from the Acko motor claim line. I can help in English or Hindi. Is everyone safe?
- user: Yes.
- assistant: Glad to
- user: You rejected my last claim unfairly.
- assistant: I’m sorry to hear that you’re unhappy with the claim decision. I’ll connect you to a colleague who can help with disputes.
- assistant: Now transferring your call to our next handover. Is there anything else I can help with before you speak to my colleague?

## Case 15: PASS (87 s)

Stayed in Hindi, read the ID slowly, facts intact. The short wait line before a tool call is in English.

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
