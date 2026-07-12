/* ==========================================================================
   Voice Assistant — Project Swasthya  v2.0
   Bilingual: English (en-IN) + Telugu (te-IN)
   Fixes: Telugu TTS, async voices, navigation commands, page tasks
   ========================================================================== */

(function () {
    'use strict';

    /* =====================================================
       SECTION MAP — all page sections for navigation
    ===================================================== */
    const SECTIONS = {
        home:         { id: 'hero',        label: { en: 'Home',            te: 'హోమ్ పేజీ' } },
        about:        { id: 'about',       label: { en: 'About SDG 3',     te: 'SDG 3 గురించి' } },
        hygiene:      { id: 'hygiene',     label: { en: 'Hygiene',         te: 'పరిశుభ్రత' } },
        prevention:   { id: 'prevention',  label: { en: 'Disease Prevention', te: 'వ్యాధి నివారణ' } },
        handwash:     { id: 'handwash',    label: { en: 'Handwashing',     te: 'చేతులు కడగడం' } },
        calculators:  { id: 'calculators', label: { en: 'Calculators',     te: 'కాలిక్యులేటర్' } },
        tracker:      { id: 'tracker',     label: { en: 'Habit Tracker',   te: 'అలవాటు ట్రాకర్' } },
        quiz:         { id: 'quiz',        label: { en: 'Health Quiz',     te: 'క్విజ్' } },
        gallery:      { id: 'gallery',     label: { en: 'Gallery',         te: 'గ్యాలరీ' } },
        contact:      { id: 'contact',     label: { en: 'Contact',         te: 'సంప్రదించు' } },
    };

    /* =====================================================
       KNOWLEDGE BASE — Health topics
       NOTE: No emoji in TTS text (stripped before speaking)
    ===================================================== */
    const KB = [
        {
            id: 'greeting',
            triggers: {
                en: ['hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening', 'help', 'start', 'what can you do', 'commands'],
                te: ['హలో', 'నమస్కారం', 'నమస్తే', 'హాయ్', 'సహాయం', 'ఏమి చేయగలవు', 'ఆదేశాలు']
            },
            response: {
                en: 'Hello! I am Swasthya, your health assistant. You can ask me step by step guidance on handwashing, hygiene, disease prevention, drinking water, nutrition, first aid, or vaccines. You can also say go to home, open quiz, open calculator, scroll down, or dark mode.',
                te: 'నమస్కారం! నేను స్వాస్థ్య, మీ ఆరోగ్య సహాయకుడిని. మీరు చేతులు ఎలా కడగాలి, పరిశుభ్రత, వ్యాధి నివారణ, తాగు నీరు, పోషకాహారం, ప్రథమ చికిత్స గురించి అడగవచ్చు. లేదా హోమ్ పేజీకి వెళ్ళు, క్విజ్ తెరవు, కాలిక్యులేటర్ తెరవు అని కూడా చెప్పవచ్చు.'
            }
        },
        {
            id: 'handwash',
            navTo: 'handwash',
            triggers: {
                en: ['how to wash hands', 'hand washing steps', 'handwash steps', 'how do i wash', 'handwash', 'hand wash', 'wash hands', 'soap', 'washing hands', 'germs', 'clean hands', 'steps to wash'],
                te: ['చేతులు ఎలా కడగాలి', 'చేతులు కడగడం దశలు', 'చేతులు', 'చేతులు కడగడం', 'సబ్బు', 'కడగాలి', 'హ్యాండ్వాష్']
            },
            response: {
                en: 'Here are the 6 steps to wash your hands properly. Step 1: Wet your hands completely with clean running water. Step 2: Apply enough soap to cover both hands. Step 3: Rub your palms together in a circular motion. Step 4: Clean between your fingers, the back of hands, and under your nails. Step 5: Scrub for at least 20 seconds, that is the time to sing Happy Birthday twice. Step 6: Rinse thoroughly under running water and dry with a clean cloth. Always wash hands before eating, after using the toilet, after touching animals, and after coughing or sneezing. This simple habit reduces infections by 95 percent!',
                te: 'చేతులు సరిగ్గా కడగడానికి 6 దశలు ఉన్నాయి. దశ 1: శుభ్రమైన ప్రవహించే నీటితో చేతులు పూర్తిగా తడపాలి. దశ 2: రెండు చేతులు కప్పేంత సబ్బు వేసుకోవాలి. దశ 3: అరచేతులు గుండ్రంగా రుద్దాలి. దశ 4: వేళ్ళ మధ్య, చేతుల వెనుక భాగం, గోళ్ళ కింద శుభ్రం చేయాలి. దశ 5: కనీసం 20 సెకన్లు రుద్దాలి. దశ 6: ప్రవహించే నీటిలో బాగా కడిగి శుభ్రమైన గుడ్డతో తుడవాలి. భోజనానికి ముందు, మరుగుదొడ్డి తర్వాత, జంతువులను తాకిన తర్వాత, దగ్గిన తర్వాత చేతులు కడగాలి. ఈ అలవాటు 95 శాతం వరకు సంక్రమణలను తగ్గిస్తుంది.'
            }
        },
        {
            id: 'water',
            navTo: 'about',
            triggers: {
                en: ['how to purify water', 'safe water steps', 'water purification', 'how to make water safe', 'water', 'drink water', 'hydration', 'drinking water', 'safe water', 'clean water', 'thirst', 'dehydration', 'boil water'],
                te: ['నీటిని ఎలా శుద్ధి చేయాలి', 'నీటిని సురక్షితం చేయడం', 'నీరు', 'నీళ్ళు', 'తాగు నీరు', 'తాగునీరు', 'నీరు తాగడం', 'దాహం', 'నీరు మరిగించడం']
            },
            response: {
                en: 'Drinking safe water is vital. Here is how to make water safe at home. Step 1: Collect water from the cleanest source available. Step 2: Filter it through a clean cloth to remove visible dirt. Step 3: Boil the water on high flame for at least 5 minutes. Step 4: Let it cool and store in a covered clean vessel. Step 5: Never touch the inside of the container with dirty hands. You should drink at least 8 glasses, which is 2 litres, of clean water every day. Warning signs of dehydration are dark yellow urine, headache, dizziness, and dry mouth. Children and elderly people need extra water especially in summer.',
                te: 'సురక్షితమైన తాగు నీరు తాగడం చాలా ముఖ్యం. ఇంట్లో నీటిని సురక్షితంగా మార్చడం ఎలా. దశ 1: అందుబాటులో ఉన్న అత్యంత శుభ్రమైన వనరు నుండి నీరు సేకరించండి. దశ 2: కనిపించే మురుగు తొలగించడానికి శుభ్రమైన గుడ్డ ద్వారా వడపోయాలి. దశ 3: నీటిని కనీసం 5 నిమిషాలు గట్టి మంట మీద మరిగించాలి. దశ 4: చల్లబడనిచ్చి మూత కప్పిన పాత్రలో నిల్వ చేయాలి. దశ 5: మురికి చేతులతో పాత్ర లోపల తాకకూడదు. ప్రతిరోజూ కనీసం 8 గ్లాసులు, అంటే 2 లీటర్లు, శుభ్రమైన నీరు తాగాలి.'
            }
        },
        {
            id: 'hygiene',
            navTo: 'hygiene',
            triggers: {
                en: ['how to maintain hygiene', 'personal hygiene steps', 'how to stay clean', 'hygiene tips', 'hygiene', 'cleanliness', 'bath', 'shower', 'personal care', 'oral', 'teeth', 'brush', 'dental', 'nails', 'body wash'],
                te: ['పరిశుభ్రత ఎలా పాటించాలి', 'వ్యక్తిగత పరిశుభ్రత దశలు', 'పరిశుభ్రత', 'స్వచ్ఛత', 'స్నానం', 'పళ్ళు తోమడం', 'దంత శుభ్రత', 'గోళ్ళు']
            },
            response: {
                en: 'Good personal hygiene protects you and your family. Here are the daily hygiene habits you must follow. First, brush your teeth twice every day, once in the morning and once before sleeping. Second, take a bath every day with soap and clean water. Third, trim your fingernails and toenails short and keep them clean. Fourth, change into clean clothes every day, especially undergarments. Fifth, wash your hair at least twice a week. Sixth, keep your toilet and bathroom clean. Seventh, do not spit or cough without covering your mouth. Good hygiene prevents skin infections, dental diseases, and the spread of germs to your family.',
                te: 'మంచి వ్యక్తిగత పరిశుభ్రత మిమ్మల్ని మరియు మీ కుటుంబాన్ని రక్షిస్తుంది. ప్రతిరోజూ పాటించాల్సిన పరిశుభ్రత అలవాట్లు ఇవి. మొదటి, ప్రతిరోజూ రెండుసార్లు పళ్ళు తోమాలి, ఉదయం మరియు పడుకోవడానికి ముందు. రెండవది, ప్రతిరోజూ సబ్బుతో మరియు శుభ్రమైన నీటితో స్నానం చేయాలి. మూడవది, వేళ్ళు మరియు కాలి గోళ్ళు చిన్నగా కత్తిరించి శుభ్రంగా ఉంచాలి. నాల్గవది, ప్రతిరోజూ శుభ్రమైన బట్టలు మార్చుకోవాలి. ఐదవది, వారానికి కనీసం రెండుసార్లు జుట్టు కడగాలి. మంచి పరిశుభ్రత చర్మ సంక్రమణలు, దంత వ్యాధులు, మరియు మీ కుటుంబంలో జీవాణువుల వ్యాప్తిని నివారిస్తుంది.'
            }
        },
        {
            id: 'disease',
            navTo: 'prevention',
            triggers: {
                en: ['how to prevent disease', 'disease prevention steps', 'how to stay healthy', 'prevent malaria', 'prevent dengue', 'disease', 'illness', 'sick', 'fever', 'malaria', 'dengue', 'infection', 'cold', 'flu', 'virus', 'prevention', 'how to avoid disease'],
                te: ['వ్యాధులను ఎలా నివారించాలి', 'జ్వరం వస్తే ఏం చేయాలి', 'మలేరియా నివారణ', 'వ్యాధి', 'అనారోగ్యం', 'జ్వరం', 'జబ్బు', 'మలేరియా', 'డెంగ్యూ', 'నివారణ', 'జలుబు']
            },
            response: {
                en: 'Preventing disease is always better than treating it. Here are the key steps to protect yourself and your family. Step 1: Vaccinate your children on the correct schedule. All vaccines are free at government health centers. Step 2: Wash your hands with soap regularly, especially before eating and after using the toilet. Step 3: Remove stagnant water near your home every week. Standing water breeds mosquitoes that cause malaria and dengue. Step 4: Always eat freshly cooked hot food. Avoid leftover food kept outside for many hours. Step 5: Use a toilet always and practice open defecation free habits. Step 6: If anyone in your family has fever for more than 3 days, go to the nearest health center immediately. Do not delay!',
                te: 'వ్యాధిని నివారించడం చికిత్స చేయడం కంటే ఎల్లప్పుడూ మేలు. మిమ్మల్ని మరియు మీ కుటుంబాన్ని రక్షించుకోవడానికి కీలకమైన దశలు ఇవి. దశ 1: సరైన షెడ్యూల్ ప్రకారం పిల్లలకు టీకాలు వేయించుకోండి. అన్ని టీకాలు ప్రభుత్వ ఆరోగ్య కేంద్రాలలో ఉచితంగా అందుబాటులో ఉన్నాయి. దశ 2: ముఖ్యంగా భోజనానికి ముందు మరియు మరుగుదొడ్డి తర్వాత సబ్బుతో చేతులు కడగాలి. దశ 3: ప్రతి వారం మీ ఇంటి దగ్గర నిల్వ నీటిని తొలగించాలి. నిల్వ నీటిలో మలేరియా మరియు డెంగ్యూ కలిగించే దోమలు పుడతాయి. దశ 4: ఎల్లప్పుడూ తాజాగా వేడిగా వండిన ఆహారం తినాలి. దశ 5: ఎల్లప్పుడూ మరుగుదొడ్డి ఉపయోగించాలి. దశ 6: 3 రోజులకు మించి జ్వరం ఉంటే వెంటనే సమీపంలోని ఆరోగ్య కేంద్రానికి వెళ్ళండి.'
            }
        },
        {
            id: 'bmi',
            navTo: 'calculators',
            triggers: {
                en: ['how to calculate bmi', 'bmi steps', 'bmi calculation', 'bmi', 'body mass', 'weight', 'overweight', 'obese', 'underweight', 'healthy weight', 'body weight', 'check my weight'],
                te: ['BMI ఎలా లెక్కించాలి', 'బీఎంఐ', 'బిఎంఐ', 'బరువు', 'అధిక బరువు', 'లెక్కించు', 'బరువు తనిఖీ']
            },
            response: {
                en: 'BMI stands for Body Mass Index and it tells you if your weight is healthy. Here is how to calculate it. Step 1: Measure your body weight in kilograms. Step 2: Measure your height in metres. Step 3: Multiply your height by itself. For example if you are 1.6 metres tall, multiply 1.6 by 1.6 which equals 2.56. Step 4: Divide your weight by that number. For example, if you weigh 60 kilograms, divide 60 by 2.56 which gives 23.4. Step 5: Check the result. Below 18.5 means you are underweight and need more nutritious food. Between 18.5 and 24.9 means you are at a healthy weight. Between 25 and 29.9 means overweight, and 30 or above means obese. You can also use the BMI calculator on this website. I am scrolling you there now!',
                te: 'BMI అంటే శరీర ద్రవ్యరాశి సూచిక. మీ బరువు ఆరోగ్యకరమైనదో కాదో ఇది చెప్తుంది. ఇలా లెక్కించాలి. దశ 1: మీ శరీర బరువు కిలోల్లో కొలవాలి. దశ 2: మీ ఎత్తు మీటర్లలో కొలవాలి. దశ 3: మీ ఎత్తును దానితో గుణించాలి. ఉదాహరణకు మీ ఎత్తు 1.6 మీటర్లు అయితే, 1.6 గుణించగా 2.56 వస్తుంది. దశ 4: మీ బరువును ఆ సంఖ్యతో భాగించాలి. ఉదాహరణకు బరువు 60 కిలోలు అయితే, 60 భాగించగా 23.4 వస్తుంది. దశ 5: ఫలితం చూడాలి. 18.5 కంటే తక్కువ అంటే తక్కువ బరువు. 18.5 నుండి 24.9 ఆరోగ్యకరం. 25 నుండి 29.9 అధిక బరువు. మా వెబ్ సైట్ లో BMI కాలిక్యులేటర్ కూడా ఉంది.'
            }
        },
        {
            id: 'nutrition',
            navTo: 'hygiene',
            triggers: {
                en: ['how to eat healthy', 'healthy diet steps', 'nutrition tips', 'what to eat', 'balanced meal', 'food', 'nutrition', 'diet', 'eat', 'vegetables', 'fruits', 'balanced diet', 'healthy food', 'meal', 'protein', 'vitamins'],
                te: ['ఆరోగ్యంగా ఎలా తినాలి', 'ఆహారం ఎంపిక', 'పోషకాహారం చిట్కాలు', 'ఏమి తినాలి', 'ఆహారం', 'పోషకాహారం', 'తినడం', 'కూరగాయలు', 'పండ్లు', 'సమతుల్య ఆహారం', 'భోజనం', 'ప్రోటీన్']
            },
            response: {
                en: 'Good nutrition gives your body strength to fight disease and grow well. Here are the daily eating guidelines. Breakfast: Eat something nutritious in the morning like ragi porridge, rice with lentil soup, or boiled eggs. Do not skip breakfast. Lunch: Include rice or roti with vegetables, lentils, and a glass of buttermilk or curd. Dinner: Keep it lighter, rice with vegetables or soup. Every day you must include colourful vegetables like tomato, spinach, carrot, and beans. Eat fresh fruits like banana, papaya, and guava. Give children milk or eggs daily for strong bones and growth. Avoid too much oil, salt, chilli, and packaged processed foods. Drink water before and after every meal, not during.',
                te: 'మంచి పోషకాహారం మీ శరీరానికి వ్యాధులతో పోరాడే బలాన్ని ఇస్తుంది. రోజువారీ ఆహార మార్గదర్శకాలు ఇవి. అల్పాహారం: ఉదయం రాగి జావ, అన్నం పప్పుతో లేదా వేయించిన గుడ్లు వంటి పోషకమైనది తినాలి. అల్పాహారం మానుకోకూడదు. మధ్యాహ్న భోజనం: అన్నం లేదా రొట్టె కూరగాయలు, పప్పు, మజ్జిగ లేదా పెరుగుతో తినాలి. రాత్రి భోజనం: తేలికగా ఉండాలి. ప్రతిరోజూ టమాటా, పాలకూర, క్యారెట్, బీన్స్ వంటి రంగుల కూరగాయలు తినాలి. అరటి పండు, బొప్పాయి, జామ వంటి తాజా పండ్లు తినాలి. పిల్లలకు బలమైన ఎముకలు మరియు పెరుగుదలకు ప్రతిరోజూ పాలు లేదా గుడ్లు ఇవ్వాలి.'
            }
        },
        {
            id: 'vaccine',
            navTo: 'prevention',
            triggers: {
                en: ['how to vaccinate', 'vaccination schedule', 'which vaccines', 'vaccine', 'vaccination', 'immunization', 'injection', 'shot', 'child vaccination', 'immunise'],
                te: ['టీకాలు ఎప్పుడు వేయించాలి', 'టీకా షెడ్యూల్', 'ఏ టీకాలు', 'టీకా', 'వ్యాక్సిన్', 'రోగనిరోధకత', 'ఇంజెక్షన్', 'పిల్లల టీకాలు']
            },
            response: {
                en: 'Vaccines are one of the greatest tools to protect your child from deadly diseases. Here is the important vaccination schedule. At birth, your baby must receive the BCG vaccine for tuberculosis and the Polio zero dose. At 6 weeks, give the DTP vaccine for diphtheria, tetanus and whooping cough, plus Hepatitis B. At 9 months, give the Measles vaccine. At 16 to 18 months, give the booster doses. For girls between 10 and 14 years, give the HPV vaccine. All these vaccines are completely FREE at government hospitals and health centers. Never skip or delay vaccines. If your child misses a vaccine, go to the nearest health center and ask for the catch-up schedule.',
                te: 'టీకాలు మీ పిల్లలను ప్రాణాంతక వ్యాధుల నుండి రక్షించే గొప్ప సాధనాలలో ఒకటి. ముఖ్యమైన టీకా షెడ్యూల్ ఇది. పుట్టిన వెంటనే, క్షయ వ్యాధికి BCG టీకా మరియు పోలియో జీరో డోస్ ఇవ్వాలి. 6 వారాల వయసులో, డిఫ్తీరియా, టెటనస్, దగ్గు వ్యాధులకు DTP టీకా మరియు హెపటైటిస్ B ఇవ్వాలి. 9 నెలలకు, మీజిల్స్ టీకా ఇవ్వాలి. 16 నుండి 18 నెలలకు, బూస్టర్ డోసులు ఇవ్వాలి. ఈ టీకాలన్నీ ప్రభుత్వ ఆసుపత్రులు మరియు ఆరోగ్య కేంద్రాలలో పూర్తిగా ఉచితంగా అందుబాటులో ఉన్నాయి. టీకాలు వేయించుకోవడం మానుకోకండి.'
            }
        },
        {
            id: 'sleep',
            triggers: {
                en: ['how to sleep better', 'sleep tips', 'good sleep habits', 'sleep', 'rest', 'tired', 'insomnia', 'sleeping', 'fatigue', 'cant sleep'],
                te: ['నిద్ర అలవాట్లు', 'బాగా నిద్రపోవడం ఎలా', 'నిద్ర', 'విశ్రాంతి', 'అలసట', 'నిద్రపోవడం', 'నిద్రలేమి']
            },
            response: {
                en: 'Good sleep repairs your body and keeps your mind sharp. Here are the habits for good sleep. First, go to sleep and wake up at the same time every day, even on holidays. Second, avoid using mobile phone, television, or any screen for at least one hour before sleeping. Third, keep your sleeping area dark, quiet, and cool. Fourth, avoid eating heavy food or drinking tea or coffee in the evening. Fifth, do light stretching or deep breathing exercises before sleep. Sixth, avoid arguments or stressful thinking before bedtime. Adults need 7 to 9 hours of sleep every night. Children need 9 to 12 hours. Poor sleep weakens your immunity and makes you more likely to fall sick.',
                te: 'మంచి నిద్ర మీ శరీరాన్ని మరమ్మత్తు చేస్తుంది మరియు మీ మనసును చురుకుగా ఉంచుతుంది. మంచి నిద్రకు అలవాట్లు ఇవి. మొదటి, పండుగ రోజులతో సహా ప్రతిరోజూ అదే సమయానికి నిద్రపోయి అదే సమయానికి లేవాలి. రెండవది, పడుకోవడానికి కనీసం ఒక గంట ముందు మొబైల్ ఫోన్, టెలివిజన్ వంటివి చూడడం మానుకోవాలి. మూడవది, నిద్రించే ప్రదేశం చీకటిగా, నిశ్శబ్దంగా మరియు చల్లగా ఉండాలి. నాల్గవది, సాయంత్రం భారీ ఆహారం తినడం లేదా టీ, కాఫీ తాగడం మానుకోవాలి. పెద్దలకు ప్రతి రాత్రి 7 నుండి 9 గంటల నిద్ర కావాలి. పిల్లలకు 9 నుండి 12 గంటల నిద్ర అవసరం.'
            }
        },
        {
            id: 'exercise',
            triggers: {
                en: ['how to exercise', 'exercise routine', 'workout steps', 'how to stay fit', 'exercise', 'walk', 'yoga', 'fitness', 'physical activity', 'workout', 'run', 'jogging', 'sports', 'active'],
                te: ['వ్యాయామం ఎలా చేయాలి', 'ఏ వ్యాయామాలు', 'వ్యాయామం', 'నడక', 'యోగా', 'ఫిట్నెస్', 'పరిగెత్తడం', 'క్రీడలు', 'శారీరక వ్యాయామం']
            },
            response: {
                en: 'Regular exercise keeps your heart, bones, and mind healthy. Here is a simple daily routine that anyone can follow. Morning: Start with 5 minutes of deep breathing. Then do a brisk walk for 20 to 30 minutes. Even farming, fetching water, and household work are forms of physical activity. Afternoon: If possible, stretch for 10 minutes during your rest time. Evening: Do simple yoga poses like child pose, cat stretch, or simply sit quietly and breathe deeply for 5 minutes. Aim for at least 30 minutes of moderate activity every day. If you have any heart problem or joint pain, consult a doctor before starting exercise. Exercise reduces heart disease, diabetes, obesity, and improves your mood and sleep quality.',
                te: 'క్రమం తప్పకుండా వ్యాయామం మీ గుండె, ఎముకలు మరియు మనసును ఆరోగ్యంగా ఉంచుతుంది. ఎవరైనా అనుసరించగల సులభమైన రోజువారీ దినచర్య ఇది. ఉదయం: 5 నిమిషాలు లోతైన శ్వాస తీసుకోవడంతో ప్రారంభించాలి. తర్వాత 20 నుండి 30 నిమిషాలు వేగంగా నడవాలి. వ్యవసాయ పని, నీళ్ళు తేవడం మరియు ఇంటి పని కూడా శారీరక వ్యాయామానికి రకాలు. సాయంత్రం: సులభమైన యోగా భంగిమలు చేయాలి లేదా 5 నిమిషాలు నిశ్శబ్దంగా కూర్చుని లోతుగా శ్వాస తీసుకోవాలి. ప్రతిరోజూ కనీసం 30 నిమిషాలు మితమైన వ్యాయామం లక్ష్యంగా పెట్టుకోవాలి. వ్యాయామం గుండె జబ్బు, మధుమేహం, స్థూలకాయం ప్రమాదాన్ని తగ్గిస్తుంది.'
            }
        },
        {
            id: 'firstaid',
            triggers: {
                en: ['how to give first aid', 'first aid steps', 'what to do in emergency', 'how to treat burn', 'how to stop bleeding', 'first aid', 'emergency', 'injury', 'burn', 'bleeding', 'wound', 'accident', 'cut', 'fracture', 'snake bite', 'ambulance'],
                te: ['ప్రథమ చికిత్స ఎలా చేయాలి', 'అత్యవసర దశలు', 'కాలిన గాయానికి ఏం చేయాలి', 'రక్తం ఆపడం ఎలా', 'ప్రథమ చికిత్స', 'అత్యవసరం', 'గాయం', 'కాలు', 'రక్తం', 'యాక్సిడెంట్', 'పాము కాటు', 'అంబులెన్స్']
            },
            response: {
                en: 'In any emergency, your first step is to stay calm so you can help. Here is what to do in different situations. For cuts and bleeding: Press a clean cloth firmly on the wound to stop bleeding. Clean the wound with clean water and soap. Bandage it. If bleeding does not stop in 10 minutes, go to a hospital. For burns: Cool the burned area immediately under running water for 10 minutes. Never apply toothpaste, oil, or ice. Cover with a clean cloth. If the burn is larger than your palm, go to a hospital. For snake bites: Keep the person very still and calm. Remove any tight clothing or jewellery near the bite. Do not try to suck out the venom. Go to the hospital immediately. Call 108 for a free ambulance service. For suspected fracture: Do not try to straighten the broken bone. Keep it still with support and go to hospital. These are basic steps. Always consult a doctor after any emergency.',
                te: 'ఏ అత్యవసర పరిస్థితిలోనైనా మీ మొదటి పని శాంతంగా ఉండడం, అప్పుడే మీరు సహాయపడగలరు. వేర్వేరు పరిస్థితుల్లో ఏం చేయాలో ఇది. గాయాలు మరియు రక్తస్రావానికి: రక్తం ఆపడానికి శుభ్రమైన గుడ్డను గాయంపై గట్టిగా నొక్కిపట్టాలి. గాయాన్ని శుభ్రమైన నీరు మరియు సబ్బుతో కడగాలి. పట్టీ కట్టాలి. 10 నిమిషాల్లో రక్తం ఆగకపోతే ఆసుపత్రికి వెళ్ళాలి. కాలిన గాయాలకు: వెంటనే కాలిన ప్రదేశాన్ని 10 నిమిషాలు ప్రవహించే నీటి కింద చల్లబరచాలి. పేస్ట్, నూనె లేదా మంచు వేయకూడదు. శుభ్రమైన గుడ్డతో కప్పాలి. పాము కాటుకు: వ్యక్తిని చాలా శాంతంగా మరియు నిశ్చలంగా ఉంచాలి. కాటు దగ్గర బిగుతైన బట్టలు తొలగించాలి. వెంటనే ఆసుపత్రికి వెళ్ళాలి. ఉచిత అంబులెన్స్ సేవకు 108 కి ఫోన్ చేయాలి.'
            }
        },
        {
            id: 'mentalhealth',
            triggers: {
                en: ['how to manage stress', 'mental health tips', 'how to feel better', 'how to deal with depression', 'mental health', 'stress', 'anxiety', 'depression', 'mental', 'tension', 'worry', 'counseling', 'sad'],
                te: ['ఒత్తిడిని ఎలా నిర్వహించాలి', 'మానసిక ఆరోగ్య చిట్కాలు', 'బాగా అనిపించడం ఎలా', 'మానసిక ఆరోగ్యం', 'ఒత్తిడి', 'ఆందోళన', 'నిరాశ', 'దుఃఖం', 'మనసు', 'టెన్షన్', 'చింత']
            },
            response: {
                en: 'Your mental health is just as important as your physical health. Here are steps to take care of your mind. Step 1: Talk about your feelings. Share your worries with a trusted family member, friend, or neighbor. Never keep problems bottled up inside. Step 2: Take a 20 minute walk in open air every day. Fresh air and light movement release happy chemicals in your brain. Step 3: Practice deep breathing. Breathe in slowly for 4 counts, hold for 4 counts, and breathe out for 4 counts. Repeat 5 times. Step 4: Get enough sleep and eat regular meals. Hunger and tiredness worsen mental distress. Step 5: Avoid alcohol and tobacco as they make mental health worse. Step 6: If you feel very sad, hear voices, or want to harm yourself, please go to a government hospital immediately. Free mental health care is available. You are never alone.',
                te: 'మీ మానసిక ఆరోగ్యం శారీరక ఆరోగ్యంతో సమానంగా ముఖ్యం. మీ మనసు ఆరోగ్యాన్ని కాపాడుకోవడానికి దశలు ఇవి. దశ 1: మీ భావాల గురించి మాట్లాడండి. మీ ఆందోళనలు నమ్మకమైన కుటుంబ సభ్యుడు, స్నేహితుడు లేదా పొరుగువారితో పంచుకోండి. సమస్యలను మనసులో దాచుకోకండి. దశ 2: ప్రతిరోజూ తెరిచిన గాలిలో 20 నిమిషాలు నడవాలి. తాజా గాలి మరియు తేలికపాటి కదలిక మీ మెదడులో సంతోషకరమైన రసాయనాలను విడుదల చేస్తాయి. దశ 3: లోతైన శ్వాస వ్యాయామం చేయండి. 4 లెక్కలకు నిదానంగా శ్వాస తీసుకోండి, 4 లెక్కలు నిలుపుకోండి, 4 లెక్కలకు శ్వాస వదలండి. దశ 4: తగిన నిద్ర పొందండి మరియు క్రమంగా భోజనం చేయండి. దశ 5: మద్యం మరియు పొగాకు మానుకోండి. దశ 6: చాలా దుఃఖంగా అనిపిస్తే లేదా మిమ్మల్ని మీరు హాని చేసుకోవాలని అనిపిస్తే, వెంటనే ప్రభుత్వ ఆసుపత్రికి వెళ్ళండి. మీరు ఒంటరిగా లేరు.'
            }
        },
        {
            id: 'unknown',
            triggers: { en: [], te: [] },
            response: {
                en: 'I did not quite understand that. You can ask me how to wash hands, how to purify water, hygiene tips, how to prevent disease, how to calculate BMI, vaccination schedule, sleep tips, exercise routine, first aid steps, or mental health tips. You can also say go to home, open quiz, or open calculator.',
                te: 'అది సరిగ్గా అర్థం కాలేదు. మీరు చేతులు ఎలా కడగాలి, నీరు ఎలా శుద్ధి చేయాలి, పరిశుభ్రత చిట్కాలు, వ్యాధులు ఎలా నివారించాలి, BMI ఎలా లెక్కించాలి, టీకా షెడ్యూల్, నిద్ర అలవాట్లు, వ్యాయామ దినచర్య, ప్రథమ చికిత్స దశలు అడగవచ్చు.'
            }
        }
    ];

    /* =====================================================
       NAVIGATION COMMANDS
    ===================================================== */
    const NAV_COMMANDS = [
        {
            keys: { en: ['home', 'main page', 'top', 'beginning', 'hero', 'start page'], te: ['హోమ్', 'మొదటి పేజీ', 'పైకి', 'ప్రారంభం'] },
            action: () => navigateTo('hero'),
            confirm: {
                en: 'Taking you to the home page! Project Swasthya is a health and hygiene hub built for SDG Goal 3, promoting good health and well-being for everyone.',
                te: 'హోమ్ పేజీకి తీసుకెళ్తున్నాను. ప్రాజెక్ట్ స్వాస్థ్య అనేది SDG లక్ష్యం 3 కోసం నిర్మించిన ఆరోగ్యం మరియు పరిశుభ్రత కేంద్రం.'
            }
        },
        {
            keys: { en: ['about', 'sdg', 'goal', 'sdg3', 'sdg 3', 'about sdg'], te: ['గురించి', 'ఎస్ డి జి', 'లక్ష్యం'] },
            action: () => navigateTo('about'),
            confirm: {
                en: 'Opening the About section. SDG 3 means Sustainable Development Goal 3 which aims to ensure healthy lives and promote well-being for all at all ages. It focuses on reducing child deaths, preventing diseases, and building strong health systems.',
                te: 'About విభాగం తెరుస్తున్నాను. SDG 3 అంటే సుస్థిర అభివృద్ధి లక్ష్యం 3. ఇది అన్ని వయసుల వారికి ఆరోగ్యకరమైన జీవితాలు మరియు శ్రేయస్సు నిర్ధారించడం లక్ష్యంగా పెట్టుకుంది.'
            }
        },
        {
            keys: { en: ['hygiene section', 'personal hygiene section', 'go to hygiene', 'show hygiene', 'open hygiene'], te: ['పరిశుభ్రత విభాగం', 'పరిశుభ్రత చూపించు', 'స్వచ్ఛత విభాగం'] },
            action: () => navigateTo('hygiene'),
            confirm: {
                en: 'Opening the Personal Hygiene section. This section shows you important daily hygiene practices like handwashing, oral care, bathing, and keeping your home clean.',
                te: 'వ్యక్తిగత పరిశుభ్రత విభాగం తెరుస్తున్నాను. ఈ విభాగం చేతులు కడగడం, నోటి సంరక్షణ, స్నానం మరియు ఇంటిని శుభ్రంగా ఉంచడం వంటి ముఖ్యమైన పరిశుభ్రత అభ్యాసాలను చూపిస్తుంది.'
            }
        },
        {
            keys: { en: ['prevention section', 'disease prevention section', 'go to prevention', 'show prevention', 'open prevention'], te: ['నివారణ విభాగం', 'వ్యాధి నివారణ విభాగం', 'నివారణ చూపించు'] },
            action: () => navigateTo('prevention'),
            confirm: {
                en: 'Opening the Disease Prevention section. Here you will find information about how to prevent common diseases like malaria, dengue, typhoid, and diarrhoea through simple habits.',
                te: 'వ్యాధి నివారణ విభాగం తెరుస్తున్నాను. ఇక్కడ సరళమైన అలవాట్ల ద్వారా మలేరియా, డెంగ్యూ, టైఫాయిడ్ మరియు అతిసారం వంటి సాధారణ వ్యాధులను ఎలా నివారించాలో తెలుస్తుంది.'
            }
        },
        {
            keys: { en: ['handwash section', 'handwashing section', 'wash hands section', 'go to handwash', 'show handwash', 'open handwash', 'timer'], te: ['చేతులు కడగడం విభాగం', 'హ్యాండ్ వాష్ విభాగం', 'టైమర్'] },
            action: () => navigateTo('handwash'),
            confirm: {
                en: 'Opening the Interactive Handwashing section. This section has a step by step timer that guides you through all 6 steps of proper handwashing. Try the 20 second timer!',
                te: 'ఇంటరాక్టివ్ చేతులు కడగడం విభాగం తెరుస్తున్నాను. ఈ విభాగంలో సరైన చేతుల కడగడం యొక్క 6 దశలన్నీ మీకు నడిపించే స్టెప్ బై స్టెప్ టైమర్ ఉంది.'
            }
        },
        {
            keys: { en: ['calculator', 'calculators', 'bmi calculator', 'hydration calculator', 'health tools', 'open calculator', 'show calculator'], te: ['కాలిక్యులేటర్', 'ఆరోగ్య సాధనాలు', 'కాలిక్యులేటర్ తెరవు'] },
            action: () => navigateTo('calculators'),
            confirm: {
                en: 'Opening the Health Calculators. You will find a BMI calculator to check if your weight is healthy, and a hydration calculator to find how much water you should drink daily based on your weight.',
                te: 'ఆరోగ్య కాలిక్యులేటర్లు తెరుస్తున్నాను. మీ బరువు ఆరోగ్యకరంగా ఉందో లేదో తనిఖీ చేయడానికి BMI కాలిక్యులేటర్ మరియు మీరు రోజువారీ ఎంత నీరు తాగాలో కనుగొనడానికి హైడ్రేషన్ కాలిక్యులేటర్ కనుగొంటారు.'
            }
        },
        {
            keys: { en: ['tracker', 'habit tracker', 'daily habits', 'checklist', 'open tracker', 'show tracker'], te: ['ట్రాకర్', 'అలవాటు ట్రాకర్', 'చెక్‌లిస్ట్', 'ట్రాకర్ తెరవు'] },
            action: () => navigateTo('tracker'),
            confirm: {
                en: 'Opening the Daily Habits Tracker. Use this checklist every day to track healthy habits like drinking water, handwashing, exercise, brushing teeth, and sleeping on time.',
                te: 'రోజువారీ అలవాట్ల ట్రాకర్ తెరుస్తున్నాను. నీరు తాగడం, చేతులు కడగడం, వ్యాయామం, పళ్ళు తోమడం, సమయానికి నిద్రపోవడం వంటి ఆరోగ్యకరమైన అలవాట్లను ట్రాక్ చేయడానికి ప్రతిరోజూ ఈ చెక్‌లిస్ట్ ఉపయోగించండి.'
            }
        },
        {
            keys: { en: ['quiz', 'health quiz', 'test', 'play quiz', 'open quiz', 'show quiz', 'start quiz'], te: ['క్విజ్', 'పరీక్ష', 'ప్రశ్నలు', 'క్విజ్ ఆడు', 'క్విజ్ తెరవు'] },
            action: () => navigateTo('quiz'),
            confirm: {
                en: 'Opening the Health Quiz! Test your knowledge about health, hygiene, and disease prevention. Answer the questions correctly to earn a certificate!',
                te: 'ఆరోగ్య క్విజ్ తెరుస్తున్నాను. ఆరోగ్యం, పరిశుభ్రత మరియు వ్యాధి నివారణ గురించి మీ జ్ఞానాన్ని పరీక్షించుకోండి. ప్రశ్నలకు సరిగ్గా సమాధానమిచ్చి సర్టిఫికేట్ పొందండి!'
            }
        },
        {
            keys: { en: ['gallery', 'photos', 'pictures', 'images', 'open gallery'], te: ['గ్యాలరీ', 'ఫోటోలు', 'చిత్రాలు', 'గ్యాలరీ తెరవు'] },
            action: () => navigateTo('gallery'),
            confirm: {
                en: 'Opening the Gallery section. Here you can see photos and visual guides about health and hygiene practices.',
                te: 'గ్యాలరీ విభాగం తెరుస్తున్నాను. ఇక్కడ ఆరోగ్యం మరియు పరిశుభ్రత అభ్యాసాల గురించి ఫోటోలు మరియు దృశ్య మార్గదర్శకాలు చూడవచ్చు.'
            }
        },
        {
            keys: { en: ['contact', 'contact us', 'reach us', 'feedback', 'message', 'open contact'], te: ['సంప్రదించు', 'మమ్మల్ని సంప్రదించు', 'సందేశం', 'సంప్రదింపు'] },
            action: () => navigateTo('contact'),
            confirm: {
                en: 'Opening the Contact section. You can send us your feedback, questions, or health concerns here.',
                te: 'సంప్రదించు విభాగం తెరుస్తున్నాను. ఇక్కడ మీరు మీ అభిప్రాయం, ప్రశ్నలు లేదా ఆరోగ్య ఆందోళనలు పంపవచ్చు.'
            }
        },
        {
            keys: { en: ['survey', 'open survey', 'go to survey', 'take survey'], te: ['సర్వే', 'సర్వే తెరవు', 'సర్వే చేయి'] },
            action: () => { window.location.href = 'survey.html'; },
            confirm: { en: 'Opening the Survey page!', te: 'సర్వే పేజీ తెరుస్తున్నాను.' }
        },
        {
            keys: { en: ['scroll down', 'go down', 'next section', 'move down'], te: ['కిందకు వెళ్ళు', 'కిందకు స్క్రోల్', 'తర్వాత విభాగం'] },
            action: () => { window.scrollBy({ top: window.innerHeight * 0.8, behavior: 'smooth' }); },
            confirm: { en: 'Scrolling down!', te: 'కిందకు స్క్రోల్ చేస్తున్నాను.' }
        },
        {
            keys: { en: ['scroll up', 'go up', 'previous section', 'back to top', 'move up'], te: ['పైకి వెళ్ళు', 'పైకి స్క్రోల్', 'పైన చూపించు'] },
            action: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); },
            confirm: { en: 'Scrolling to the top!', te: 'పైకి స్క్రోల్ చేస్తున్నాను.' }
        },
        {
            keys: { en: ['dark mode', 'night mode', 'dark theme'], te: ['డార్క్ మోడ్', 'రాత్రి మోడ్', 'చీకటి'] },
            action: () => {
                document.body.classList.remove('light-mode');
                document.body.classList.add('dark-mode');
                localStorage.setItem('theme', 'dark-mode');
                const btn = document.getElementById('theme-toggle');
                if (btn) btn.querySelector('i').className = 'fa-solid fa-sun';
            },
            confirm: { en: 'Switched to dark mode!', te: 'డార్క్ మోడ్ ఆన్ చేశాను.' }
        },
        {
            keys: { en: ['light mode', 'day mode', 'light theme'], te: ['లైట్ మోడ్', 'పగలు మోడ్', 'తెలుపు'] },
            action: () => {
                document.body.classList.remove('dark-mode');
                document.body.classList.add('light-mode');
                localStorage.setItem('theme', 'light-mode');
                const btn = document.getElementById('theme-toggle');
                if (btn) btn.querySelector('i').className = 'fa-solid fa-moon';
            },
            confirm: { en: 'Switched to light mode!', te: 'లైట్ మోడ్ ఆన్ చేశాను.' }
        },
        {
            keys: { en: ['stop', 'quiet', 'shut up', 'silence', 'stop talking', 'cancel'], te: ['ఆపు', 'మాట్లాడకు', 'నిలిపివేయి'] },
            action: () => { stopAll(); },
            confirm: { en: 'Okay, stopping!', te: 'సరే, ఆపుతున్నాను.' }
        },
        {
            keys: { en: ['close', 'close assistant', 'bye', 'goodbye', 'exit'], te: ['మూసివేయి', 'బై', 'వెళ్ళండి'] },
            action: () => { setTimeout(closePanel, 800); },
            confirm: { en: 'Goodbye! Stay healthy!', te: 'వెళ్తున్నాను! ఆరోగ్యంగా ఉండండి.' }
        }
    ];

    /* =====================================================
       QUICK CHIPS
    ===================================================== */
    const CHIPS = {
        en: ['Handwashing', 'Safe Water', 'Hygiene', 'Vaccines', 'BMI', 'Quiz', 'Home Page', 'Dark Mode'],
        te: ['చేతులు కడగడం', 'తాగు నీరు', 'పరిశుభ్రత', 'టీకాలు', 'BMI', 'క్విజ్', 'హోమ్ పేజీ', 'డార్క్ మోడ్']
    };

    /* =====================================================
       STATE
    ===================================================== */
    let currentLang    = 'en';
    let isListening    = false;
    let isSpeaking     = false;
    let recognition    = null;
    let voicesReady    = false;
    let availableVoices = [];

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const speechSupported   = !!SpeechRecognition;
    const ttsSupported      = ('speechSynthesis' in window);

    /* =====================================================
       NAVIGATE TO SECTION
    ===================================================== */
    function navigateTo(sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    /* =====================================================
       STRIP EMOJI for clean TTS
    ===================================================== */
    function stripEmoji(str) {
        return str
            .replace(/[\u{1F300}-\u{1FFFF}]/gu, '')
            .replace(/[\u2600-\u27BF]/g, '')
            .replace(/\s{2,}/g, ' ')
            .trim();
    }

    /* =====================================================
       LOAD VOICES — for English Web Speech API
    ===================================================== */
    function loadVoices() {
        return new Promise((resolve) => {
            let voices = window.speechSynthesis.getVoices();
            if (voices.length > 0) {
                availableVoices = voices;
                voicesReady = true;
                resolve(voices);
                return;
            }
            const handler = () => {
                availableVoices = window.speechSynthesis.getVoices();
                voicesReady = true;
                window.speechSynthesis.removeEventListener('voiceschanged', handler);
                resolve(availableVoices);
            };
            window.speechSynthesis.addEventListener('voiceschanged', handler);
            setTimeout(() => {
                if (!voicesReady) {
                    availableVoices = window.speechSynthesis.getVoices();
                    voicesReady = true;
                    resolve(availableVoices);
                }
            }, 2000);
        });
    }

    /* =====================================================
       FIND BEST ENGLISH VOICE
    ===================================================== */
    function findEnglishVoice() {
        const voices = availableVoices;
        if (!voices || voices.length === 0) return null;
        return (
            voices.find(v => v.lang === 'en-IN') ||
            voices.find(v => v.lang === 'en-GB') ||
            voices.find(v => v.lang === 'en-US') ||
            voices.find(v => v.lang.startsWith('en')) ||
            null
        );
    }

    /* =====================================================
       GOOGLE TRANSLATE TTS — Natural Telugu audio
       Splits text into ≤200-char chunks, plays sequentially
    ===================================================== */
    let currentAudio = null; // track active audio for stop support

    function splitIntoChunks(text, maxLen) {
        // Split on Telugu/English sentence endings first
        const raw = text
            .replace(/([.!?।])/g, '$1|')
            .split('|')
            .map(s => s.trim())
            .filter(Boolean);

        const chunks = [];
        let buf = '';
        for (const sentence of raw) {
            if ((buf + ' ' + sentence).trim().length <= maxLen) {
                buf = (buf + ' ' + sentence).trim();
            } else {
                if (buf) chunks.push(buf);
                // If a single sentence is still too long, hard-split it
                if (sentence.length > maxLen) {
                    const words = sentence.split(' ');
                    let part = '';
                    for (const w of words) {
                        if ((part + ' ' + w).trim().length <= maxLen) {
                            part = (part + ' ' + w).trim();
                        } else {
                            if (part) chunks.push(part);
                            part = w;
                        }
                    }
                    buf = part;
                } else {
                    buf = sentence;
                }
            }
        }
        if (buf) chunks.push(buf);
        return chunks.length ? chunks : [text.substring(0, maxLen)];
    }

    function playGTTSChunk(text, langCode, speed) {
        return new Promise((resolve) => {
            if (!text.trim()) { resolve(); return; }
            // Google Translate TTS endpoint — same engine as the Translate app
            const url = 'https://translate.google.com/translate_tts'
                + '?ie=UTF-8'
                + '&q=' + encodeURIComponent(text)
                + '&tl=' + langCode
                + '&client=tw-ob'
                + '&ttsspeed=' + speed;

            const audio = new Audio();
            audio.volume = 1.0;
            currentAudio = audio;

            const done = () => { currentAudio = null; resolve(); };
            audio.onended = done;
            audio.onerror = done; // silent fallback — text still visible in chat

            audio.src = url;
            const p = audio.play();
            if (p) p.catch(done); // handle autoplay policy
        });
    }

    async function speakTelugu(text) {
        const clean = stripEmoji(text);
        if (!clean) return;
        const chunks = splitIntoChunks(clean, 190);

        isSpeaking = true;
        setWave('is-speaking');
        setStatus('మాట్లాడుతున్నాను...', 'speaking');

        for (const chunk of chunks) {
            if (!isSpeaking) break; // allow stop mid-way
            await playGTTSChunk(chunk, 'te', '0.85');
        }

        isSpeaking = false;
        setWave('');
        setStatus('మాట్లాడడానికి మైక్రోఫోన్ నొక్కండి');
    }

    /* =====================================================
       WEB SPEECH API TTS — English (good quality)
    ===================================================== */
    function speakEnglish(text) {
        return new Promise((resolve) => {
            if (!ttsSupported) { resolve(); return; }
            window.speechSynthesis.cancel();

            const clean = stripEmoji(text);
            if (!clean) { resolve(); return; }

            const utter = new SpeechSynthesisUtterance(clean);
            utter.lang   = 'en-IN';
            utter.rate   = 0.88;
            utter.pitch  = 1.0;
            utter.volume = 1.0;

            const voice = findEnglishVoice();
            if (voice) utter.voice = voice;

            const finish = () => {
                isSpeaking = false;
                setWave('');
                setStatus('Tap the mic to speak');
                resolve();
            };

            utter.onstart = () => {
                isSpeaking = true;
                setWave('is-speaking');
                setStatus('Speaking...', 'speaking');
            };

            utter.onend   = finish;
            utter.onerror = (e) => { console.warn('TTS:', e.error); finish(); };

            // Chrome keep-alive for long texts
            const keepAlive = setInterval(() => {
                if (window.speechSynthesis.speaking) {
                    window.speechSynthesis.pause();
                    window.speechSynthesis.resume();
                } else { clearInterval(keepAlive); }
            }, 10000);

            utter.onend   = () => { clearInterval(keepAlive); finish(); };
            utter.onerror = (e) => { clearInterval(keepAlive); console.warn('TTS:', e.error); finish(); };

            window.speechSynthesis.speak(utter);
        });
    }

    /* =====================================================
       MASTER SPEAK — routes to correct engine by language
    ===================================================== */
    function speak(text, lang) {
        if (lang === 'te') {
            return speakTelugu(text);   // Google Translate TTS — natural Telugu
        } else {
            return speakEnglish(text);  // Web Speech API — good English
        }
    }

    /* =====================================================
       INTENT MATCHING
    ===================================================== */
    function findNavCommand(text) {
        const lower = text.toLowerCase();
        for (const cmd of NAV_COMMANDS) {
            const allKeys = [...(cmd.keys.en || []), ...(cmd.keys.te || [])];
            if (allKeys.some(k => lower.includes(k.toLowerCase()))) {
                return cmd;
            }
        }
        return null;
    }

    function findHealthIntent(text) {
        const lower = text.toLowerCase();
        for (const item of KB) {
            if (item.id === 'unknown') continue;
            const triggers = [...(item.triggers.en || []), ...(item.triggers.te || [])];
            if (triggers.some(t => lower.includes(t.toLowerCase()))) {
                return item;
            }
        }
        return KB.find(k => k.id === 'unknown');
    }

    /* =====================================================
       PROCESS USER INPUT
    ===================================================== */
    function processInput(text) {
        // 1. Navigation commands take priority
        const navCmd = findNavCommand(text);
        if (navCmd) {
            const confirmMsg = navCmd.confirm[currentLang] || navCmd.confirm.en;
            appendMessage(confirmMsg, 'bot', currentLang);
            navCmd.action();
            speak(confirmMsg, currentLang);
            return;
        }

        // 2. Health knowledge base
        const intent = findHealthIntent(text);
        respondWithIntent(intent);
    }

    /* =====================================================
       RESPOND WITH INTENT
       Also scrolls to relevant section if intent has navTo
    ===================================================== */
    function respondWithIntent(intent) {
        showTyping();

        // Scroll to the relevant section immediately (if navTo defined)
        if (intent.navTo) {
            setTimeout(() => navigateTo(intent.navTo), 300);
        }

        setTimeout(() => {
            removeTyping();
            const response = intent.response[currentLang] || intent.response.en;
            appendMessage(response, 'bot', currentLang);
            speak(response, currentLang);
        }, 600);
    }

    /* =====================================================
       CHAT UI HELPERS
    ===================================================== */
    function appendMessage(text, role, lang) {
        const chat = document.getElementById('va-chat');
        if (!chat) return;
        const msg = document.createElement('div');
        msg.className = `va-msg ${role}`;

        const iconHtml = role === 'bot'
            ? '<i class="fa-solid fa-robot"></i>'
            : '<i class="fa-solid fa-user"></i>';

        const bubble = document.createElement('div');
        bubble.className = 'va-bubble';
        bubble.setAttribute('data-lang', lang || currentLang);
        bubble.textContent = text;

        const icon = document.createElement('div');
        icon.className = 'va-msg-icon';
        icon.innerHTML = iconHtml;

        msg.appendChild(icon);
        msg.appendChild(bubble);
        chat.appendChild(msg);
        chat.scrollTop = chat.scrollHeight;
    }

    function showTyping() {
        const chat = document.getElementById('va-chat');
        if (!chat || document.getElementById('va-typing-indicator')) return;
        const typing = document.createElement('div');
        typing.className = 'va-typing';
        typing.id = 'va-typing-indicator';
        typing.innerHTML = `
            <div class="va-msg-icon" style="width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#10b981,#0284c7);color:#fff;display:flex;align-items:center;justify-content:center;font-size:0.8rem;flex-shrink:0;">
                <i class="fa-solid fa-robot"></i>
            </div>
            <div class="va-typing-dots"><span></span><span></span><span></span></div>`;
        chat.appendChild(typing);
        chat.scrollTop = chat.scrollHeight;
    }

    function removeTyping() {
        const t = document.getElementById('va-typing-indicator');
        if (t) t.remove();
    }

    function setStatus(text, cls) {
        const status = document.getElementById('va-status');
        if (!status) return;
        status.textContent = text;
        status.className   = 'va-status ' + (cls || '');
    }

    function setWave(state) {
        const wave = document.getElementById('va-wave');
        if (!wave) return;
        wave.className = 'va-wave-bar ' + state;
    }

    function renderChips() {
        const container = document.getElementById('va-chips');
        if (!container) return;
        container.innerHTML = '';
        CHIPS[currentLang].forEach(chip => {
            const btn = document.createElement('button');
            btn.className = 'va-chip';
            btn.textContent = chip;
            btn.addEventListener('click', () => {
                appendMessage(chip, 'user', currentLang);
                processInput(chip);
            });
            container.appendChild(btn);
        });
    }

    /* =====================================================
       SPEECH RECOGNITION
    ===================================================== */
    function setupRecognition() {
        if (!speechSupported) return;
        recognition = new SpeechRecognition();
        recognition.continuous     = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 2;

        recognition.onstart = () => {
            isListening = true;
            const trigger = document.getElementById('va-trigger');
            const micBtn  = document.getElementById('va-mic-btn');
            const label   = document.getElementById('va-btn-label');
            if (trigger) trigger.classList.add('is-listening');
            if (micBtn)  micBtn.classList.add('is-listening');
            if (label)   label.textContent = currentLang === 'te' ? 'వింటున్నాను...' : 'Listening...';
            setWave('active');
            setStatus(
                currentLang === 'te' ? 'వింటున్నాను... మాట్లాడండి' : 'Listening... speak now',
                'listening'
            );
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.trim();
            appendMessage(transcript, 'user', currentLang);
            processInput(transcript);
        };

        recognition.onerror = (event) => {
            const err = event.error;
            let msg;
            if (currentLang === 'te') {
                msg = err === 'no-speech'
                    ? 'మాటలు వినబడలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.'
                    : err === 'not-allowed'
                    ? 'మైక్రోఫోన్ అనుమతి నిరాకరించబడింది. బ్రౌజర్ సెట్టింగ్ తనిఖీ చేయండి.'
                    : 'లోపం సంభవించింది. దయచేసి Chrome లో ప్రయత్నించండి.';
            } else {
                msg = err === 'no-speech'
                    ? 'No speech detected. Please try again.'
                    : err === 'not-allowed'
                    ? 'Microphone permission denied. Please check browser settings.'
                    : 'An error occurred. Please try in Chrome browser.';
            }
            appendMessage(msg, 'bot', currentLang);
            setStatus(msg);
            setWave('');
        };

        recognition.onend = () => {
            isListening = false;
            const trigger = document.getElementById('va-trigger');
            const micBtn  = document.getElementById('va-mic-btn');
            const label   = document.getElementById('va-btn-label');
            if (trigger) trigger.classList.remove('is-listening');
            if (micBtn)  micBtn.classList.remove('is-listening');
            if (label)   label.textContent = currentLang === 'te' ? 'మాట్లాడండి' : 'Speak Now';
            if (!isSpeaking) {
                setWave('');
                setStatus(currentLang === 'te'
                    ? 'మాట్లాడడానికి మైక్రోఫోన్ నొక్కండి'
                    : 'Tap the mic to speak');
            }
        };
    }

    function startListening() {
        if (!speechSupported) {
            const msg = currentLang === 'te'
                ? 'మీ బ్రౌజర్ వాయిస్ రికగ్నిషన్ కు మద్దతు ఇవ్వడం లేదు. దయచేసి Google Chrome ఉపయోగించండి.'
                : 'Your browser does not support voice recognition. Please use Google Chrome or Microsoft Edge.';
            appendMessage(msg, 'bot', currentLang);
            return;
        }
        if (isListening) {
            recognition.stop();
            return;
        }
        if (isSpeaking) {
            window.speechSynthesis.cancel();
            isSpeaking = false;
        }
        recognition.lang = currentLang === 'te' ? 'te-IN' : 'en-IN';
        try {
            recognition.start();
        } catch (e) {
            setTimeout(() => { try { recognition.start(); } catch (_) {} }, 400);
        }
    }

    function stopAll() {
        // Stop speech recognition
        if (recognition && isListening) recognition.stop();
        // Stop English TTS (Web Speech API)
        if (ttsSupported) window.speechSynthesis.cancel();
        // Stop Telugu TTS (Google Translate Audio)
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.src = '';
            currentAudio = null;
        }
        isSpeaking = false; // breaks the speakTelugu loop
        setWave('');
        setStatus(currentLang === 'te'
            ? 'మాట్లాడడానికి మైక్రోఫోన్ నొక్కండి'
            : 'Tap the mic to speak');
    }

    /* =====================================================
       LANGUAGE SWITCH
    ===================================================== */
    function switchLanguage(lang) {
        currentLang = lang;
        stopAll();

        document.querySelectorAll('.va-lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        const sub = document.getElementById('va-header-sub');
        if (sub) sub.textContent = lang === 'te'
            ? 'మీ ద్విభాషా ఆరోగ్య సహాయకుడు'
            : 'Your Bilingual Health Assistant';

        const label = document.getElementById('va-btn-label');
        if (label) label.textContent = lang === 'te' ? 'మాట్లాడండి' : 'Speak Now';

        setStatus(lang === 'te'
            ? 'మాట్లాడడానికి మైక్రోఫోన్ నొక్కండి'
            : 'Tap the mic to speak');

        renderChips();

        // Greet in new language
        const greeting = KB.find(k => k.id === 'greeting');
        if (greeting) {
            setTimeout(() => {
                appendMessage(greeting.response[lang], 'bot', lang);
                speak(greeting.response[lang], lang);
            }, 300);
        }
    }

    /* =====================================================
       BUILD WIDGET HTML
    ===================================================== */
    function buildWidget() {
        const trigger = document.createElement('button');
        trigger.id = 'va-trigger';
        trigger.setAttribute('aria-label', 'Open Voice Assistant');
        trigger.setAttribute('title', 'Swasthya Voice Assistant');
        trigger.innerHTML = '<i class="fa-solid fa-microphone-lines"></i>';

        const panel = document.createElement('div');
        panel.id = 'va-panel';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'Swasthya Voice Assistant');
        panel.innerHTML = `
            <div class="va-header">
                <div class="va-avatar"><i class="fa-solid fa-robot"></i></div>
                <div class="va-header-info">
                    <h4>Swasthya Sahayak</h4>
                    <span id="va-header-sub">Your Bilingual Health Assistant</span>
                </div>
                <button id="va-close" aria-label="Close assistant"><i class="fa-solid fa-xmark"></i></button>
            </div>

            <div class="va-lang-bar">
                <span class="va-lang-label">Language:</span>
                <div class="va-lang-pills">
                    <button class="va-lang-btn active" data-lang="en" id="va-lang-en">English</button>
                    <button class="va-lang-btn" data-lang="te" id="va-lang-te">తెలుగు</button>
                </div>
            </div>

            <div class="va-chat" id="va-chat" aria-live="polite"></div>

            <div class="va-wave-bar" id="va-wave">
                <span></span><span></span><span></span><span></span><span></span>
            </div>

            <p class="va-status" id="va-status">Tap the mic to speak</p>

            <div class="va-chips" id="va-chips"></div>

            <div class="va-controls">
                <button id="va-mic-btn">
                    <i class="fa-solid fa-microphone"></i>
                    <span id="va-btn-label">Speak Now</span>
                </button>
                <button id="va-stop-btn" aria-label="Stop">
                    <i class="fa-solid fa-stop"></i>
                </button>
            </div>
        `;

        document.body.appendChild(trigger);
        document.body.appendChild(panel);
    }

    /* =====================================================
       OPEN / CLOSE PANEL
    ===================================================== */
    function openPanel() {
        const panel = document.getElementById('va-panel');
        if (!panel) return;
        panel.classList.add('va-open');

        // Send greeting on first open
        const chat = document.getElementById('va-chat');
        if (chat && chat.children.length === 0) {
            const greeting = KB.find(k => k.id === 'greeting');
            setTimeout(() => {
                appendMessage(greeting.response[currentLang], 'bot', currentLang);
                speak(greeting.response[currentLang], currentLang);
            }, 400);
        }
    }

    function closePanel() {
        const panel = document.getElementById('va-panel');
        if (!panel) return;
        panel.classList.remove('va-open');
        stopAll();
    }

    /* =====================================================
       INIT
    ===================================================== */
    async function init() {
        buildWidget();
        setupRecognition();
        renderChips();

        // Pre-load voices so Telugu TTS is ready
        if (ttsSupported) {
            await loadVoices();
        }

        // Wire up events
        const trigger  = document.getElementById('va-trigger');
        const closeBtn = document.getElementById('va-close');
        const micBtn   = document.getElementById('va-mic-btn');
        const stopBtn  = document.getElementById('va-stop-btn');

        trigger.addEventListener('click', () => {
            const panel = document.getElementById('va-panel');
            panel.classList.contains('va-open') ? closePanel() : openPanel();
        });

        closeBtn.addEventListener('click', closePanel);
        micBtn.addEventListener('click', startListening);
        stopBtn.addEventListener('click', stopAll);

        document.querySelectorAll('.va-lang-btn').forEach(btn => {
            btn.addEventListener('click', () => switchLanguage(btn.dataset.lang));
        });

        // Click outside to close
        document.addEventListener('click', (e) => {
            const panel   = document.getElementById('va-panel');
            const trig    = document.getElementById('va-trigger');
            if (panel && panel.classList.contains('va-open')) {
                if (!panel.contains(e.target) && !trig.contains(e.target)) {
                    closePanel();
                }
            }
        });

        // Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closePanel();
        });

        // Show no-support message if needed
        if (!speechSupported && !ttsSupported) {
            const chat = document.getElementById('va-chat');
            if (chat) {
                chat.innerHTML = `<div class="va-no-support">
                    <i class="fa-solid fa-triangle-exclamation"></i>
                    Your browser does not support voice features.<br>
                    Please use <strong>Google Chrome</strong> or <strong>Microsoft Edge</strong>.
                </div>`;
            }
        }
    }

    // Boot
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
