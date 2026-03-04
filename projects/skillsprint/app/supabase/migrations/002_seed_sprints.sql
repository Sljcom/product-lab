-- Seed data: 6 starter sprints (one per category)
-- Run this after 001_initial_schema.sql

-- ============================================================
-- 1. Personal Finance 101 (finance)
-- ============================================================
INSERT INTO public.sprints (id, title, description, category, difficulty, estimated_weeks, is_published, cards) VALUES (
  '11111111-1111-1111-1111-111111111001',
  'Personal Finance 101',
  'Master the fundamentals of money management — budgeting, saving, and understanding where your money goes. Perfect for anyone who wants to take control of their finances.',
  'finance',
  'beginner',
  2,
  true,
  '[
    {"id":"f1c01","order":1,"type":"learn","front":"What is the 50/30/20 rule?","back":"A budgeting framework: 50% of after-tax income goes to needs (rent, food, utilities), 30% to wants (dining out, hobbies, subscriptions), and 20% to savings and debt repayment."},
    {"id":"f1c02","order":2,"type":"learn","front":"What is an emergency fund?","back":"Money set aside for unexpected expenses — job loss, medical bills, car repairs. Experts recommend 3-6 months of living expenses. Start with $500-$1,000 as a first goal."},
    {"id":"f1c03","order":3,"type":"quiz","front":"According to the 50/30/20 rule, what percentage should go to savings?","back":"20%","quiz_options":["10%","20%","30%","50%"],"quiz_answer":1},
    {"id":"f1c04","order":4,"type":"learn","front":"What is compound interest?","back":"Interest earned on both your initial deposit AND previously earned interest. A $1,000 deposit at 5% annual interest becomes $1,050 after year 1, then $1,102.50 after year 2. Time is your biggest advantage."},
    {"id":"f1c05","order":5,"type":"learn","front":"What is the difference between a debit card and a credit card?","back":"Debit card: spends money directly from your bank account. Credit card: borrows money that you repay later. Credit cards build credit history but can lead to debt if not paid in full each month."},
    {"id":"f1c06","order":6,"type":"quiz","front":"What is compound interest?","back":"Interest earned on both principal and previously earned interest","quiz_options":["Interest charged only on the original amount","Interest earned on both principal and previously earned interest","A type of bank fee","Interest that decreases over time"],"quiz_answer":1},
    {"id":"f1c07","order":7,"type":"learn","front":"What is a credit score?","back":"A number (300-850) that represents your creditworthiness. Lenders use it to decide whether to approve loans and at what interest rate. 700+ is considered good. Factors: payment history (35%), amounts owed (30%), length of credit history (15%), new credit (10%), credit mix (10%)."},
    {"id":"f1c08","order":8,"type":"learn","front":"How do you create a simple budget?","back":"Step 1: Calculate your monthly after-tax income. Step 2: List all fixed expenses (rent, utilities, subscriptions). Step 3: Track variable spending for one month (food, gas, entertainment). Step 4: Assign every dollar a job using the 50/30/20 framework. Step 5: Review and adjust monthly."},
    {"id":"f1c09","order":9,"type":"quiz","front":"Which factor has the biggest impact on your credit score?","back":"Payment history","quiz_options":["Amount of debt","Payment history","Length of credit history","Types of credit"],"quiz_answer":1},
    {"id":"f1c10","order":10,"type":"learn","front":"What is an APR?","back":"Annual Percentage Rate — the yearly cost of borrowing money, expressed as a percentage. A credit card with 20% APR charges roughly 1.67% per month on unpaid balances. Always pay your full balance to avoid interest charges."},
    {"id":"f1c11","order":11,"type":"learn","front":"What are the 3 types of bank accounts everyone needs?","back":"1. Checking account — for daily spending and bills. 2. Savings account — for emergency fund and short-term goals (look for high-yield savings accounts with 4%+ APY). 3. Retirement account — 401(k) or IRA for long-term investing. Start with your employer match if available."},
    {"id":"f1c12","order":12,"type":"quiz","front":"How many months of expenses should your emergency fund cover?","back":"3-6 months","quiz_options":["1 month","3-6 months","12 months","24 months"],"quiz_answer":1}
  ]'::jsonb
);

-- ============================================================
-- 2. Kitchen Knife Skills (cooking)
-- ============================================================
INSERT INTO public.sprints (id, title, description, category, difficulty, estimated_weeks, is_published, cards) VALUES (
  '11111111-1111-1111-1111-111111111002',
  'Kitchen Knife Skills',
  'Learn the essential knife cuts and techniques every home cook should know. From proper grip to dicing onions without crying — build confidence in the kitchen.',
  'cooking',
  'beginner',
  1,
  true,
  '[
    {"id":"c1c01","order":1,"type":"learn","front":"How do you hold a chef''s knife properly?","back":"The pinch grip: pinch the blade right where it meets the handle between your thumb and index finger. Wrap your other three fingers around the handle. This gives you maximum control and precision."},
    {"id":"c1c02","order":2,"type":"learn","front":"What is the claw technique?","back":"Your non-knife hand forms a claw shape to hold the food: fingertips curled under, knuckles forward. The flat side of the knife blade rests against your knuckles as a guide. This keeps your fingers safe from cuts."},
    {"id":"c1c03","order":3,"type":"quiz","front":"What is the safest way to hold food while cutting?","back":"The claw grip with knuckles forward","quiz_options":["Flat hand on top of food","The claw grip with knuckles forward","Hold food with fingertips extended","No need to hold food"],"quiz_answer":1},
    {"id":"c1c04","order":4,"type":"learn","front":"What are the 5 basic knife cuts?","back":"1. Rough chop — irregular pieces for stocks/soups. 2. Dice — uniform cubes (large 3/4\", medium 1/2\", small 1/4\"). 3. Mince — very finely chopped (garlic, herbs). 4. Julienne — thin matchstick strips. 5. Chiffonade — thin ribbons of leafy herbs/greens."},
    {"id":"c1c05","order":5,"type":"learn","front":"How do you dice an onion without crying?","back":"1. Use a sharp knife (dull knives crush cells, releasing more irritant). 2. Cut the onion in half through the root. 3. Peel it. 4. Make horizontal cuts parallel to cutting board. 5. Make vertical cuts toward the root. 6. Slice across to create dice. Keep root intact to hold the onion together."},
    {"id":"c1c06","order":6,"type":"quiz","front":"Why does a sharp knife cause less crying when cutting onions?","back":"It crushes fewer cells, releasing less irritant","quiz_options":["It cuts faster so you finish sooner","It crushes fewer cells, releasing less irritant","It seals the onion juice inside","Sharp knives absorb the chemicals"],"quiz_answer":1},
    {"id":"c1c07","order":7,"type":"learn","front":"How do you mince garlic?","back":"1. Place clove under flat of knife, press firmly to crush and loosen skin. 2. Peel off skin. 3. Slice thinly lengthwise. 4. Turn 90° and slice crosswise. 5. Rock the knife back and forth over the pile, scraping it back together periodically, until pieces are very fine."},
    {"id":"c1c08","order":8,"type":"learn","front":"What is the rocking motion technique?","back":"Keep the tip of the knife in contact with the cutting board. Rock the blade up and down in an arc, moving it across the food. Used for mincing herbs and garlic. Your guide hand feeds food under the blade."},
    {"id":"c1c09","order":9,"type":"quiz","front":"What is julienne?","back":"Thin matchstick-shaped strips","quiz_options":["Very finely chopped pieces","Thin matchstick-shaped strips","Large irregular chunks","Thin ribbons of leaves"],"quiz_answer":1},
    {"id":"c1c10","order":10,"type":"learn","front":"How do you keep your knife sharp?","back":"Use a honing steel before each use (realigns the edge — 3-4 strokes per side at a 15-20° angle). Get professional sharpening 1-2 times per year. Never put knives in the dishwasher. Store in a knife block or on a magnetic strip, not loose in a drawer."}
  ]'::jsonb
);

-- ============================================================
-- 3. Basic Home Repairs (home-repair)
-- ============================================================
INSERT INTO public.sprints (id, title, description, category, difficulty, estimated_weeks, is_published, cards) VALUES (
  '11111111-1111-1111-1111-111111111003',
  'Basic Home Repairs',
  'Stop calling the landlord for every little thing. Learn to fix a running toilet, patch a wall hole, unclog a drain, and more — all with basic tools you probably already have.',
  'home-repair',
  'beginner',
  2,
  true,
  '[
    {"id":"h1c01","order":1,"type":"learn","front":"What tools should every home have?","back":"The starter toolkit: hammer, Phillips and flathead screwdrivers, adjustable wrench, tape measure, pliers, level, utility knife, flashlight, and a power drill. Add painter''s tape and a stud finder for hanging things on walls."},
    {"id":"h1c02","order":2,"type":"learn","front":"How do you fix a running toilet?","back":"Usually the flapper valve at the bottom of the tank. 1. Remove the tank lid. 2. Check if the flapper (rubber seal at the bottom) is warped or has buildup. 3. Turn off the water valve behind the toilet. 4. Flush to empty the tank. 5. Unclip old flapper, clip on new one ($5 at any hardware store). 6. Turn water back on."},
    {"id":"h1c03","order":3,"type":"quiz","front":"What usually causes a toilet to run constantly?","back":"A worn-out flapper valve","quiz_options":["A broken handle","A worn-out flapper valve","Too much water pressure","A cracked bowl"],"quiz_answer":1},
    {"id":"h1c04","order":4,"type":"learn","front":"How do you unclog a drain without chemicals?","back":"Method 1: Plunger — use a cup plunger for sinks, a flange plunger for toilets. Create a seal and pump vigorously. Method 2: Baking soda + vinegar — pour 1/2 cup baking soda, then 1/2 cup vinegar. Wait 30 min, flush with hot water. Method 3: Drain snake — insert and rotate to break up the clog."},
    {"id":"h1c05","order":5,"type":"learn","front":"How do you patch a small hole in drywall?","back":"For small holes (nail/screw size): 1. Apply lightweight spackle with a putty knife. 2. Let dry (30 min). 3. Sand smooth. 4. Apply a second thin coat if needed. 5. Sand again. 6. Prime and paint. For larger holes, use a drywall patch kit with adhesive mesh."},
    {"id":"h1c06","order":6,"type":"quiz","front":"What do you use to fill a small nail hole in a wall?","back":"Spackle applied with a putty knife","quiz_options":["Caulk","Spackle applied with a putty knife","Wood filler","Super glue"],"quiz_answer":1},
    {"id":"h1c07","order":7,"type":"learn","front":"How do you hang something heavy on a wall?","back":"1. Use a stud finder to locate wall studs (the wood beams behind drywall). 2. If you can hit a stud: use a wood screw directly. 3. If you can''t hit a stud: use wall anchors. Toggle bolts hold 50+ lbs. Plastic anchors hold 10-25 lbs. Always check the weight rating on the anchor package."},
    {"id":"h1c08","order":8,"type":"learn","front":"How do you stop a leaky faucet?","back":"Most leaks are caused by worn washers or O-rings. 1. Turn off water supply under the sink. 2. Plug the drain (so you don''t lose small parts). 3. Remove the faucet handle (usually a screw under a decorative cap). 4. Replace the rubber washer or O-ring. 5. Reassemble. 6. Turn water back on and test."},
    {"id":"h1c09","order":9,"type":"quiz","front":"What should you use to hang a 40-pound mirror on drywall without a stud?","back":"Toggle bolts","quiz_options":["A nail","Painter''s tape","Toggle bolts","Command strips"],"quiz_answer":2},
    {"id":"h1c10","order":10,"type":"learn","front":"How do you reset a tripped circuit breaker?","back":"1. Go to your electrical panel (usually basement, garage, or utility closet). 2. Look for the breaker that''s in the middle position or says OFF. 3. Push it firmly to OFF first. 4. Then push it to ON. If it trips again immediately, you have a wiring issue — call an electrician. Never force a breaker that keeps tripping."}
  ]'::jsonb
);

-- ============================================================
-- 4. Car Care Basics (car-care)
-- ============================================================
INSERT INTO public.sprints (id, title, description, category, difficulty, estimated_weeks, is_published, cards) VALUES (
  '11111111-1111-1111-1111-111111111004',
  'Car Care Basics',
  'Learn the essential maintenance tasks that keep your car running and prevent expensive repairs. Change a tire, check your oil, jump-start a battery, and know when something needs professional attention.',
  'car-care',
  'beginner',
  2,
  true,
  '[
    {"id":"cc1c01","order":1,"type":"learn","front":"How often should you change your oil?","back":"Modern synthetic oil: every 7,500-10,000 miles or once a year (whichever comes first). Conventional oil: every 3,000-5,000 miles. Check your owner''s manual for the exact recommendation. Your car''s oil life monitor (if equipped) is also reliable."},
    {"id":"cc1c02","order":2,"type":"learn","front":"How do you check your tire pressure?","back":"1. Buy a tire pressure gauge ($5-10). 2. Check when tires are cold (before driving). 3. Remove the valve cap. 4. Press the gauge onto the valve firmly. 5. Read the PSI. 6. Compare to the recommended pressure on the sticker inside your driver''s door (NOT the number on the tire sidewall — that''s the max). 7. Add or release air as needed."},
    {"id":"cc1c03","order":3,"type":"quiz","front":"Where do you find your car''s recommended tire pressure?","back":"On a sticker inside the driver''s door","quiz_options":["On the tire sidewall","On a sticker inside the driver''s door","In the glove box","On the dashboard"],"quiz_answer":1},
    {"id":"cc1c04","order":4,"type":"learn","front":"How do you jump-start a dead battery?","back":"1. Park running car facing dead car. 2. Turn both cars off. 3. Connect RED cable to dead battery (+) terminal. 4. Connect other RED end to good battery (+). 5. Connect BLACK cable to good battery (-). 6. Connect other BLACK end to unpainted metal on dead car (NOT the battery). 7. Start the good car. 8. Wait 2 min. 9. Start the dead car. 10. Remove cables in reverse order."},
    {"id":"cc1c05","order":5,"type":"learn","front":"How do you change a flat tire?","back":"1. Pull over safely, turn on hazards. 2. Apply parking brake. 3. Loosen lug nuts slightly (turn LEFT) while tire is still on the ground. 4. Place jack under the frame near the flat tire (check manual for jack points). 5. Raise car until tire is off ground. 6. Remove lug nuts and tire. 7. Mount spare, hand-tighten lug nuts in a star pattern. 8. Lower car. 9. Tighten lug nuts fully. 10. Drive slowly to a tire shop (spare is temporary)."},
    {"id":"cc1c06","order":6,"type":"quiz","front":"When jump-starting a car, where does the last black cable clip go?","back":"Unpainted metal on the dead car (not the battery)","quiz_options":["The dead battery''s negative terminal","Unpainted metal on the dead car (not the battery)","The good battery''s positive terminal","Anywhere on the engine"],"quiz_answer":1},
    {"id":"cc1c07","order":7,"type":"learn","front":"What do the dashboard warning lights mean?","back":"Red lights = STOP driving: engine temp (overheating), oil pressure (engine damage risk), brake system. Yellow/amber lights = service soon: check engine (emissions/sensor issue), tire pressure, ABS. Blue light = info: high beams on. Green = system active: cruise control, turn signals."},
    {"id":"cc1c08","order":8,"type":"learn","front":"How do you check and add windshield wiper fluid?","back":"1. Open the hood. 2. Find the wiper fluid reservoir (usually translucent plastic with a windshield/water icon on the cap). 3. Open the cap. 4. Pour in washer fluid until full (use premixed washer fluid, not water — water can freeze in winter). 5. Close cap. Test the wipers to confirm flow."},
    {"id":"cc1c09","order":9,"type":"quiz","front":"What should you do if the engine temperature warning light comes on?","back":"Pull over and stop driving immediately","quiz_options":["Keep driving to a mechanic","Pull over and stop driving immediately","Turn on the heater and keep driving","Ignore it if the car seems fine"],"quiz_answer":1},
    {"id":"cc1c10","order":10,"type":"learn","front":"What maintenance should you do every year?","back":"Annual checklist: 1. Oil change (or per mileage interval). 2. Tire rotation (every 5,000-7,500 miles). 3. Check/replace engine air filter. 4. Check/replace cabin air filter. 5. Inspect brake pads. 6. Check coolant level. 7. Replace windshield wipers. 8. Test battery health (most auto parts stores do this free)."}
  ]'::jsonb
);

-- ============================================================
-- 5. First Aid Essentials (health)
-- ============================================================
INSERT INTO public.sprints (id, title, description, category, difficulty, estimated_weeks, is_published, cards) VALUES (
  '11111111-1111-1111-1111-111111111005',
  'First Aid Essentials',
  'Know what to do in common emergencies before help arrives. Learn to treat cuts, burns, choking, and more — skills that could save a life.',
  'health',
  'beginner',
  2,
  true,
  '[
    {"id":"he1c01","order":1,"type":"learn","front":"What should be in a basic first aid kit?","back":"Essentials: adhesive bandages (various sizes), sterile gauze pads, adhesive tape, antibiotic ointment, antiseptic wipes, tweezers, scissors, disposable gloves, instant cold pack, ibuprofen/acetaminophen, and an emergency blanket. Keep one at home and one in your car."},
    {"id":"he1c02","order":2,"type":"learn","front":"How do you treat a minor cut or scrape?","back":"1. Wash your hands (or wear gloves). 2. Apply gentle pressure with clean gauze to stop bleeding. 3. Rinse the wound under clean running water. 4. Apply a thin layer of antibiotic ointment. 5. Cover with an adhesive bandage or sterile gauze. 6. Change the bandage daily or when it gets wet/dirty. Seek medical help if the cut is deep, won''t stop bleeding, or shows signs of infection."},
    {"id":"he1c03","order":3,"type":"quiz","front":"What is the first step when treating a minor cut?","back":"Wash your hands or put on gloves","quiz_options":["Apply a bandage immediately","Wash your hands or put on gloves","Pour hydrogen peroxide on it","Blow on it to clean it"],"quiz_answer":1},
    {"id":"he1c04","order":4,"type":"learn","front":"How do you treat a minor burn?","back":"1. Cool the burn under cool (not cold) running water for 10-20 minutes. 2. Do NOT use ice, butter, or toothpaste. 3. After cooling, apply aloe vera gel or burn cream. 4. Cover loosely with sterile, non-stick gauze. 5. Take OTC pain reliever if needed. Seek medical help for burns larger than your palm, on the face/hands/joints, or that blister severely."},
    {"id":"he1c05","order":5,"type":"learn","front":"What do you do if someone is choking?","back":"For a conscious adult: 1. Ask ''Are you choking? Can I help?'' 2. Stand behind them. 3. Make a fist with one hand, place it just above their navel. 4. Grab your fist with your other hand. 5. Give quick, upward abdominal thrusts (Heimlich maneuver). 6. Repeat until the object is dislodged or they become unconscious. If unconscious, call 911 and begin CPR."},
    {"id":"he1c06","order":6,"type":"quiz","front":"How long should you cool a minor burn under running water?","back":"10-20 minutes","quiz_options":["1-2 minutes","5 minutes","10-20 minutes","30+ minutes"],"quiz_answer":2},
    {"id":"he1c07","order":7,"type":"learn","front":"How do you recognize signs of a heart attack?","back":"Warning signs: chest pain/pressure (may feel like squeezing or fullness), pain spreading to arm/jaw/back, shortness of breath, cold sweat, nausea, lightheadedness. Women may have subtler symptoms: fatigue, upper back pain, jaw pain. Call 911 immediately — every minute matters. Have the person chew an aspirin (unless allergic) while waiting."},
    {"id":"he1c08","order":8,"type":"learn","front":"What is the recovery position?","back":"For an unconscious person who is breathing: 1. Kneel beside them. 2. Place their far arm across their chest. 3. Bend their far knee. 4. Roll them toward you onto their side. 5. Tilt their head back slightly to keep the airway open. 6. Position their top hand under their cheek. This prevents choking on vomit and keeps the airway clear."},
    {"id":"he1c09","order":9,"type":"quiz","front":"When should you call 911 for a burn?","back":"When it is larger than your palm, on face/hands/joints, or blisters severely","quiz_options":["For any burn at all","Only if it covers half the body","When it is larger than your palm, on face/hands/joints, or blisters severely","Only if the person passes out"],"quiz_answer":2},
    {"id":"he1c10","order":10,"type":"learn","front":"How do you treat a nosebleed?","back":"1. Sit upright and lean slightly forward (NOT back — you''ll swallow blood). 2. Pinch the soft part of the nose (below the bony bridge) with your thumb and index finger. 3. Hold firmly for 10-15 minutes without checking. 4. Breathe through your mouth. 5. Apply a cold pack to the bridge of the nose. Seek help if bleeding doesn''t stop after 20 minutes or if caused by an injury."}
  ]'::jsonb
);

-- ============================================================
-- 6. Conversation Confidence (social-skills)
-- ============================================================
INSERT INTO public.sprints (id, title, description, category, difficulty, estimated_weeks, is_published, cards) VALUES (
  '11111111-1111-1111-1111-111111111006',
  'Conversation Confidence',
  'Master the art of small talk, active listening, and keeping conversations flowing naturally. Perfect for introverts, career networkers, or anyone who wants to connect better with people.',
  'social-skills',
  'beginner',
  2,
  true,
  '[
    {"id":"s1c01","order":1,"type":"learn","front":"What is the FORD technique for small talk?","back":"FORD = four safe conversation topics: Family (''Do you have siblings?''), Occupation (''What do you do?''), Recreation (''What do you do for fun?''), Dreams (''What are you working toward?''). Rotate through these to keep conversation flowing naturally without getting too personal too fast."},
    {"id":"s1c02","order":2,"type":"learn","front":"What is active listening?","back":"Fully concentrating on what someone is saying, not just waiting for your turn to talk. Key techniques: maintain eye contact, nod, use verbal cues (''mm-hmm'', ''I see''), paraphrase what they said (''So you''re saying...''), ask follow-up questions, and avoid interrupting or planning your response while they speak."},
    {"id":"s1c03","order":3,"type":"quiz","front":"What does FORD stand for in conversation?","back":"Family, Occupation, Recreation, Dreams","quiz_options":["Fun, Openness, Respect, Discussion","Family, Occupation, Recreation, Dreams","Facts, Opinions, Reactions, Details","Friendly, Outgoing, Relaxed, Direct"],"quiz_answer":1},
    {"id":"s1c04","order":4,"type":"learn","front":"How do you start a conversation with a stranger?","back":"The 3-step opener: 1. Make an observation about the shared environment (''This coffee shop is packed today''). 2. Ask an open-ended question (''Have you been here before?''). 3. Share something about yourself to create reciprocity (''I just discovered this place last week''). Smile and make brief eye contact before speaking."},
    {"id":"s1c05","order":5,"type":"learn","front":"How do you keep a conversation going when it stalls?","back":"5 rescue techniques: 1. Ask ''What was that like?'' about something they mentioned. 2. Share a related personal story. 3. Ask ''How did you get into that?'' about their hobby/job. 4. Comment on something in the environment. 5. Use the ''reminds me of'' bridge: ''That reminds me of...'' to transition to a new topic."},
    {"id":"s1c06","order":6,"type":"quiz","front":"Which is an example of active listening?","back":"Paraphrasing what they said to show understanding","quiz_options":["Planning your response while they talk","Checking your phone occasionally","Paraphrasing what they said to show understanding","Changing the subject to something you know about"],"quiz_answer":2},
    {"id":"s1c07","order":7,"type":"learn","front":"How do you exit a conversation gracefully?","back":"3 polite exit strategies: 1. The honest close: ''It was great chatting with you. I need to [reason]. Let''s connect on [platform]!'' 2. The introduction: ''Let me introduce you to [someone else]'' — hand them off to another conversation. 3. The errand: ''I''m going to grab a refill — great meeting you!'' Always end with a compliment or callback to something they said."},
    {"id":"s1c08","order":8,"type":"learn","front":"What are open-ended vs closed questions?","back":"Closed questions get yes/no answers: ''Do you like your job?'' Open-ended questions invite elaboration: ''What do you enjoy most about your job?'' Always prefer open-ended questions in conversation. They start with What, How, Why, Tell me about. They show genuine interest and give the other person room to share."},
    {"id":"s1c09","order":9,"type":"quiz","front":"Which question is open-ended?","back":"What do you enjoy most about traveling?","quiz_options":["Do you like traveling?","Have you been to Europe?","What do you enjoy most about traveling?","Is your job stressful?"],"quiz_answer":2},
    {"id":"s1c10","order":10,"type":"learn","front":"How do you remember people''s names?","back":"The NAME method: 1. Notice — actively pay attention when they say their name. 2. Ask — ''Was that Sarah with an H?'' or ''Is that short for something?'' 3. Mention — use their name 2-3 times in conversation (''That''s a great point, Sarah''). 4. End — use their name when saying goodbye (''Nice meeting you, Sarah!''). Also: create a mental association (''Sarah from Seattle'')."}
  ]'::jsonb
);
