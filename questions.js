const quizDatabase = [
  {
    topic: "General Information",
    timeLimit: 20,
    questions: [
      { question: "What is the highest law in the Philippines?", answer: "Philippine Constitution" },
      { question: "How many Articles are there in the 1987 Philippine Constitution?", answer: "18" },
      { question: "Which branch of government is responsible for making laws?", answer: "Legislative" },
      { question: "The power to declare martial law is vested in which official?", answer: "The President" },
      { question: "Which Article of the Constitution focuses on the Bill of Rights?", answer: "Article III" },
      { question: "RA 6713 emphasizes the promotion of which core value among public officials?", answer: "Integrity" },
      { question: "What is the main purpose of RA 6713?", answer: "To ensure ethical behavior in public service" },
      { question: "Under RA 6713, public officials must file their Statement of Assets, Liabilities, and Net Worth(SALN) how often?", answer: "Annually" },
      { question: "RA 6713 requires public officials to submit their SALN within how many days after assuming office?", answer: "30 days" },
      { question: "What is the primary goal of the Universal Declaration of Human Rights?", answer: "To guarantee human rights for all" },
      { question: "Which organization is responsible for monitoring international human rights?", answer: "United Nations" },
      { question: "What does 'peacebuilding' mean in international relations?", answer: "Establishing conditions for long-term peace" },
      { question: "Which Philippine law addresses violence against women and children?", answer: "RA 9262" },
      { question: "The right to life is an example of which type of human rights?", answer: "Civil" },
      { question: "What is the primary law on environmental protection in the Philippines?", answer: "RA 9003" },
      { question: "RA 9003 focuses on which environmental issue?", answer: "Solid waste management" },
      { question: "What does DENR stand for?", answer: "Department of Evironment and Natural Resources" },
      { question: "Which Philippine law promotes the use of renewable energy?", answer: "RA 9513" },
      { question: "What is the term limit for a Philippine President?", answer: "6 years" },
      { question: "The right of the people to information on matters of public concern is guaranteed under which Article?", answer: "Article III" },
      { question: "What is the minimum voting age in the Philippines?", answer: "18 years old" },
      { question: "The principle of separation of powers divides the government into how many branches?", answer: "Three" },
      { question: "What is the constitutional body responsible for conducting elections in the Philippines?", answer: "COMELEC" },
      { question: "RA 6713 promotes which of the following as a core value in public service?", answer: "Excellence" },
      { question: "What is the penalty for failure to submit a SALN as required under RA 6713?", answer: "Suspension or Dismissal" },
      { question: "RA 6713 requires public officials to prioritizes what?", answer: "Public interest over personal gain" },
      { question: "The Human Rights Day is celebrated every year on what date?", answer: "December 10" },
      { question: "The right to education is classified under what type of rights?", answer: "Social and Economic" },
      { question: "What does the term 'non-discrimation' mean in human rights?", answer: "Ensuring equality for all individuals" },
      { question: "The Magna Carta for Women (RA 9710) promotes what?", answer: "Women's rights and empowerment" },
      { question: "Which law established the Commission on Human Rights in the Philippines?", answer: "EO 163" },
      { question: "RA 8749 is also known as what?", answer: "Clean Air Act" },
      { question: "What is the main focus of the Philippine Clean Water Act (RA 9275)?", answer: "Water Pollution prevention and control" },
      { question: "What is the main agency tasked with disaster preparedness in the Philippines?", answer: "NDRRMC" },
      { question: "Which law created the NDRRMC?", answer: "RA 10121" },
      { question: "Earth Day is celebrated annually on which date?", answer: "April 22" },
      { question: "Who is the current Secretary of the Department of Education?", answer: "Juan Edgardo (Sony) Angara" },
      { question: "The Philippine national hero, Dr. Jose Rizal, wrote novel esposing Spanish abuses?", answer: "El Filibusterismo/ Noli Me Tangere" },
      { question: "What is the capital city of the Philippines?", answer: "Manila" },
      { question: "What is the official language of the Philippines, along with Filipino?", answer: "Tagalog" },
      { question: "The Philippine flag has how many rays on its sun?", answer: "Eight" },
      { question: "What does the acronym 'LTO' stand for in the Philippines?", answer: "Land Transportation Office" },
      { question: "The Lupang Hinirang, the Philippine National Anthem, was originally written in what language?", answer: "Spanish" },
      { question: "Who is recognized as the first President of the Philippines?", answer: "Emilio Aguinaldo" },
      { question: "What is the main function of the Philippine Statistics Authority (PSA)?", answer: "Conduct nationwide censuses and surveys" },
      { question: "The three stars on the Philippine Flag represent which regions?", answer: "Luzon, Visayas and Mindanao" },
      { question: "Who may issue a warrant of arrest or a search warrant?", answer: "The Judge" },
      { question: "Which does the acronym 'DILG' stand for?", answer: "Department of the Interior and Local Government" },
      { question: "Which does the acronym 'CHED' stand for?", answer: "Commission on Higher Education" },
      { question: "___ is the power of the state to take private property for public use upon payment of a just compensation.", answer: "Eminent domain" },
      { question: "Three inherent power of the State?", answer: "Police power, Taxation and Eminent domain" },
      { question: "Three branches of the government?", answer: "Legislative, Executive and Judiciary" },
    ]
  },
  {
    topic: "Vocabulary Synonym",
    timeLimit: 20,
    questions: [
      { question: "'Abhor' to feel intense hatred or disgust towad something.", answer: "Loathe" },
      { question: "'Defray' to provide money to cover costs or expenses.", answer: "Pay" },
      { question: "'Aficionado' a person who is very knowledgeable and ethusiastic about an activity, subject, or pastime.", answer: "Devotee" },
      { question: "'Mugwump' someone who remains neutral or undecided, especially in politics.", answer: "Independent" },
      { question: "'Abettor' a person helps or encourages someone to commit a crime or wrongdoing.", answer: "Accomplice" },
      { question: "'Abstruse' Difficult to understand.", answer: "Obscure" },
      { question: "'Recanted' to withdraw or take back a statement or belief, especially publicly.", answer: "Withdraw" },
      { question: "'Abscond' to flee secretly, often to avoid arrest or punishment.", answer: "Escape" }, 
      { question: "'Misappropriating' illegally or improperly using funds or resources for personal gain.", answer: "Embezzling" },
      { question: "'Abysmal' extremely bad or appalling in quality or performance.", answer: "Dreadful" },
      { question: "'Ascertain' to find out or discover something with certainty.", answer: "Discover" },
      { question: "'Candid' honest and straightforward.", answer: "Honest" },
      { question: "'Arbitrary' based on random choice or personal whim, not reason.", answer: "Random" },
      { question: "'Eerie' strange and frightening.", answer: "Scary" },
      { question: "'Coherent' logical, clear, and easy to understand.", answer: "Logical" },
      { question: "'Plausible' believable or reasonable.", answer: "Believable" },
      { question: "'Futile' incapable of producing any useful result: pointless.", answer: "Useless" },
      { question: "'Amiable' having a friendly and pleasant manner.", answer: "Friendly" },
      { question: "'Dubious' doubtful or questionable.", answer: "Questionable" },
      { question: "'Rhetoric' fancy or persuasive speech that may lack real meaning.", answer: "Bombast" },
      { question: "'Amicable' having a spirit of friendliness; without serious disagreement or rancor.", answer: "Polite" },
      { question: "'Adversity' Difficulties; Misfortune.", answer: "Misfortune" },
      { question: "'Adept' very skilled or proficient at something.", answer: "Expert" },
      { question: "'Austere' severe or strict in manner, attitude, or appearance.", answer: "Strict" },
      { question: "'Circumvent' find a way around.", answer: "Avoid" },
      { question: "'Daunting' seeming difficulty to deal with in anticipation; intimidating.", answer: "Intimidating" },
      { question: "'Eloquent' fluent or persuasive in speaking or writing.", answer: "Persuasive" },
      { question: "'Inquisitive' curious or inquiring.", answer: "Curious" },
      { question: "'Tenuous' very weak or slight; not strong or secure.", answer: "Weak" },
      { question: "'Parsimonious' unwilling to spend money or use resources; stingy or frugal.", answer: "Ungenerous" },
      { question: "'Loquacious' tending to talk a great deal; talkative.", answer: "Talkative" },
      { question: "'Repugnant' extremely distasteful; unacceptable:", answer: "Repulsive" },
      { question: "'Tenure' the conditions under which land or building are held or occupied.", answer: "Title" },
      { question: "'Ominous' giving the impression that something bad or unpleasant is going to happen; threatening; inauspicious.", answer: "Threatening" },
      { question: "'Susceptible' likely or liable to be influenced or harmed by a particular thing.", answer: "Inclined" },
      { question: "'Adamant' unshakable or insistent especially in maintaining a position or opinion; unyielding", answer: "Unyielding" },
      { question: "'Acrimonious' angry and bitter.", answer: "Bitter." },
      { question: "'Benevolent' well meaning and kindly.", answer: "Kind" },
      { question: "'Capricious' given to sudden and unaccountable changes of mood or behavior.", answer: "Unpredictable" },
      { question: "'Diaphanous' (especially of fabric) light, delicate, and translucent.", answer: "Delicate" },
      { question: "'Enigmatic' difficult to interpret or understand; mysterious.", answer: "Mysterious" },
      { question: "'Eschew' deliberately avoid using; abstain from.", answer: "Avoid" },
      { question: "'Ambivalent' having mixed feelings or contradictory ideas about something or someone.", answer: "Uncertain" },
      { question: "'Fastidious' very attentive to and concerned about accuracy and detail.", answer: "Very careful" },
      { question: "'Garrulous' excessively talkative, especially on trivial matters.", answer: "Talkative" },
      { question: "'hubris' excessive pride or self-confidence.", answer: "Pride" },
      { question: "'Impetuous' acting or done quickly and without thought or care.", answer: "Impulsive" }, 
      { question: "Abundant", answer: "Plentiful" },
      { question: "Peril", answer: "Danger" },
      { question: "Blemish", answer: "Flaw" },
      { question: "Diminish", answer: "Reduce" },
      { question: "Hostile", answer: "Unfriendly" },
      { question: "Well behaved", answer: "Polite" },
      { question: "Lucid", answer: "Clear" },
      { question: "Canny", answer: "Clever" },
      { question: "Assertive", answer: "Ambitious" },
      { question: "Exquisite", answer: "Almighty" },
      { question: "Pensive", answer: "Meditative" },
      { question: "Apathetic", answer: "No interest" },
    ]
  },
  {
    topic: "Verbal Ability",
    timeLimit: 20,
    questions: [
      { question: "The children are fond __ chocolates.", answer: "of" },
      { question: "He is good __ solving complex problems.", answer: "at" },
      { question: "She was absent __ the meeting due to illness.", answer: "from" },
      { question: "The teacher insisted __ giving the test despite the bad weather.", answer: "on" },
      { question: "The book is located __ the top shelf.", answer: "on" },
      { question: "He is responsible __ handling customer complaints.", answer: "for" },
      { question: "The manger is looking forward __  hearing your proposal.", answer: "to" },
      { question: "She is worried __ the results of her exam.", answer: "about" },
      { question: "They congratulated her __ her recent promotion.", answer: "on" },
      { question: "We need to focus __ the task at hand.", answer: "on" },
      { question: "The event is scheduled __ Friday afternoon.", answer: "on" },
      { question: "He is always polite __ everyone.", answer: "to" },
      { question: "The train arrived late __ the station.", answer: "at" },
      { question: "She is interested __ learning new languages.", answer: "in" },
      { question: "The team is composed __ experienced professionals.", answer: "of" },
      { question: "Neither John nor his friends was able to finish the project on time.", answer: "was" },
      { question: "Each of the students have completed their homework.", answer: "have" },
      { question: "If I was you, I would have accepted the job offer.", answer: "was" },
      { question: "The company has made their decision to relocate the headquarters to another city.", answer: "Their" },
      { question: "One of the reasons for the increase in prices are the higher costs of raw materials.", answer: "are" },
      { question: "The professor, along with her teaching assistants, were present at the conference to discuss the research findings.", answer: "were" },
      { question: "The survey revealed that less people were interested in the new product compared to last year.", answer: "less" },
      { question: "The results of the experiment, which were conducted over six months, indicates a strong correclation between the two variables.", answer: "indicates" },
      { question: "The number of people attending the conference are expected to exceed last year's figures.", answer: "are" },
      { question: "She have been waiting for the bus since morning.", answer: "have" },
      { question: "The committee was divided in their opinions regarding the new policy.", answer: "Their" },
      { question: "Each of the students in the computer lab has to bring their own laptop.", answer: "Their" },
      { question: "Neither or the two options are suitable for the young children.?", answer: "are" },
      { question: "The teacher asked the students to exit the classroom quietly and in an orderly manner.", answer: "No error" },
      { question: "He doesn't needs any help with his homework.", answer: "needs" },
      { question: "The number of applicants are increasing every year.", answer: "are" },
      { question: "Me and my friend are planning to start a new project.", answer: "Me" },
      { question: "The bouquet of roses smell very sweet.", answer: "smell" },
      { question: "Whom do you think will win the match tomorrow", answer: "Whom" },
      { question: "I wanted to go to the beach, ___ it was raning heavily.", answer: "but" },
      { question: "She studied diligently ___ she could pass her exams.", answer: "so" },
      { question: "Synonyms 'apathetic' Having or showing little or no interest, concern, or emotion.", answer: "indifferent" },
      { question: "Synonyms 'disparaging' Meant to belittle the value or importance of someone or something.", answer: "degrading" },
      { question: "Synonyms 'ephemeral' Something that lasts for a very short time.", answer: "short lived" },
    ]
  },
  {
    topic: "Analytical Ability",
    timeLimit: 30,
    questions: [
      { question: "SCD, TEF, UGH, ___, WKL?", answer: "VIJ" },
      { question: "B2CD, ____, BCD4, B5CD, BC6D", answer: "BC3D" },
      { question: "FAG, GAF, HAI, IAH, ___", answer: "JAK" },
      { question: "ELFA, GLHA, ILJA, ___, MLNA", answer: "KLLA" },
      { question: "CMM, EOO, GQQ, ___, KUU", answer: "ISS" },
      { question: "Statements: All engineers are problem-solvers. Some problem-solvers are creative thinkers. | Conclusions: I. All engineers are creative thinkers. II. Some creative thinkers are problem-solvers. Which conclusion(s) follow(s)?", answer: "Only II" },
      { question: "Statements: Some fruits are vegetables. All vegetables are healthy. | Conclusions: I. Some fruits are healthy. II. Some vegetables are fruits. Which conclusion(s) follow(s)?", answer: "Both I and II" },
      { question: "Pointing to a photograph, Sara says, 'This is the son of my father's only daughter.' How is the person in the photograph related to Sarah ?", answer: "Son" },
      { question: "In a certain code, MEET is written as OHHV. How will CODE be written in the same code?", answer: "ERGG" },
      { question: "In a group of 120 people, 60 speak English, 40 speak Filipino, and 20 speak both languages. How many people speak neither English or Filipino?", answer: "40" },
      { question: "Five people were making a portfolio; Andy finished before Bryan, but behind Carl, and Danny finished before Eric, but behind Bryan. What was the exact order of people who finished making the portfolio?", answer: "Carl, Andy, Bryan, Danny, Eric" },
      { question: "If BACK is written as 2-1-3-11, how will DEEP be written?", answer: "4-5-5-16" },
      { question: "The product of three consecutive integers is 120. What is the smallest integer?", answer: "4" },
      { question: "In a group of 200 people, 120 like coffee, 80 like tea, and 50 like both. How many like neither?", answer: "50" },
      { question: "What is the next term in the sequence: AC, EG, IK, MO, __", answer: "QS" },
      { question: "What is the next term in the sequence: C, B, G, F, __", answer: "K" },
      { question: "What is the next term in the sequence: G7, L12, Q17, V22, __", answer: "A27" },
      { question: "What is the next term in the sequence: ER5, HV2, KZ6, ND3, __", answer: "QH7" },
      { question: "What is the next term in the sequence: BA, CZ, DY, EX, __", answer: "FW" },
      { question: "In a certain code FIRE is coded as DGPC. What will be the last letter of the coded word for SHOT.", answer: "R" },
    ]
  },
  {
    topic: "Word Analogy",
    timeLimit: 20,
    questions: [
      { question: "Tree : Forest : :_____ : School", 
        choices: ["Classroom", "Student", "City", "Crowd"],
        answer: "Classroom" },
      { question: "Stapler : Attach : :_____ : _____", 
        choices: ["Nurse:Syringe", "Book:Pages", "Phone:Charger", "Tachometer:Measure"],
        answer: "Tachometer:Measure" },
      { question: "Sleepless : Fatigue : : Fast : _____", 
        choices: ["Food", "Hunger", "Laziness", "Race"],
        answer: "Hunger" },
      { question: "Exemption : Rule : : _____ : _____", 
        choices: ["Department:Prevention", "Terrorism:Nation", "Immunity:Disease", "Forgiveness:Crime"],
        answer: "Immunity:Disease" },
      { question: "Pencil : Drawing : : Chisel : _____", 
        choices: ["Carving", "Painting", "Hiking", "Swimming"],
        answer: "Carving" },
      { question: "Cassock : Priest : : _____ : Soldier", 
        choices: ["Gun", "Battle Dress", "Combat Boots", "Camp"],
        answer: "Hunger" },  
      { question: "Parts : Strap : : Wolf : _____", 
        choices: ["Animal", "Body", "Wood", "Flow"],
        answer: "Hunger" },
      { question: "Physician : Treatment : : _____ : _____", 
        choices: ["Judge:Judgement", "Pilot:Airplane", "Police:Punishment", "None of These"],
        answer: "Judge:Judgement" },
      { question: "Sleepless : Fatigue : : Fast : _____", 
        choices: ["Food", "Hunger", "Laziness", "Race"],
        answer: "Hunger" },
      { question: "Bed : Clam : : Pit : _____", 
        choices: ["Pig", "Giraffe", "Cat", "Viper"],
        answer: "Viper" },
      { question: "Dog : Kennel : : Bird : _____", 
        choices: ["Tree", "Nest", "Feathers", "Beak"],
        answer: "Nest" },
      { question: "Library : Books : : Museum : _____", 
        choices: ["Exhibits", "Artifacts", "Visitors", "History"],
        answer: "Artifacts" },
      { question: "Enigma : Mystery : : Revelation : _____", 
        choices: ["Answer", "Clue", "Riddle", "Secret"],
        answer: "Answer" },
      { question: "Mentor : Guidance : : Patron : _____", 
        choices: ["Donation", "Sponsorship", "Protection", "Contribution"],
        answer: "Sponsorship" },
      { question: "Eloquent : Speech : : Prolific : _____", 
        choices: ["Creativity", "Writing", "Artistry", "Productivity"],
        answer: "Productivity" },
      { question: "Truncate : Shorten : : Amplify : _____", 
        choices: ["Extend", "Expand", "Lengthen", "Decrease"],
        answer: "Expand" },
      { question: "Novel : Fiction : : Bio : _____", 
        choices: ["Non-fiction", "Autobiography", "Memoir", "Fantasy"],
        answer: "Non-fiction" },
      { question: "Confidant : Trust : : Confessor : _____", 
        choices: ["Penance", "Secrecy", "Absolution", "Forgiveness"],
        answer: "Absolution" },
      { question: "Chisel : Sculpture : : Brush : _____", 
        choices: ["Canvas", "Easel", "Palette", "Painting"],
        answer: "Painting" },
      { question: "Elucidate : Clarify : : Obfuscate : _____", 
        choices: ["Obscure", "Illuminate", "Simplify", "Explain"],
        answer: "Obscure" },
      { question: "Architect : Building : : Choreographer : _____", 
        choices: ["Script", "Dance", "Music", "Stage"],
        answer: "Dance" },
      { question: "Astronomer : Telescope : : Surgeon : _____", 
        choices: ["Stethoscope", "Microsope", "Scalpel", "X-ray"],
        answer: "Scalpel" },
      { question: "Clandestine : Secrecy : : Blatant : _____", 
        choices: ["Invisibility", "Transparency", "Overt", "Covert"],
        answer: "Overt" },
      { question: "Diplomat : Negotiation : : Mediator : _____", 
        choices: ["Resolution", "Arbitration", "Agreement", "Intervention"],
        answer: "Arbitration" },
      { question: "Symphony : Orchestra : : Ensemble : _____", 
        choices: ["Music", "Band", "Conductor", "Group"],
        answer: "Band" },
      { question: "Archeologist : Artifact : : Genealogist : _____", 
        choices: ["Record", "Lineage", "Census", "Archive"],
        answer: "Lineage" },
      { question: "Equivocate : Ambiquity : : Elucidate : _____", 
        choices: ["Clarity", "Complexity", "Mystery", "Ambiquity"],
        answer: "Clarity" },
      { question: "Metaphor : Figurative : : Simile : _____", 
        choices: ["Symbolic", "Allegorical", "Comparative", "Literal"],
        answer: "Comparative" },
      { question: "Velocity : Speed : : Volume : _____", 
        choices: ["Sound", "Intensity", "Pitch", "Frequency"],
        answer: "Intensity" },
      { question: "Prologue : Epilogue : : Preamble : _____", 
        choices: ["Preface", "Introduction", "Postscript", "Chapter"],
        answer: "Postscript" },
      { question: "Dreamer : Idealistic : : ____ : _____", 
        choices: ["Judge:Legal", "Parent:Feminine", "Cynic:Critical", "Novice:Skilled"],
        answer: "Cynic:Critical" },
      { question: "Fish : School : : _____ : _____", 
        choices: ["Tiger:Jungle", "Raven:School", "Wolf:Pack", "Dog:Collie"],
        answer: "Wolf:Pack" },
      { question: "Scale : Weight : : _____ : _____", 
        choices: ["Yardstick:Length", "Width:Depth", "Size:Area", "Mileage:Speed"],
        answer: "Yardstick:Length" },
      { question: "Stretch : Extend : : _____ : _____", 
        choices: ["Tremble:Roll", "Thirsty:Drink", "Stitch:Tear", "Shake:Tremble"],
        answer: "Shake:Tremble" },
      { question: "Foot : Skateboard : : _____ : _____", 
        choices: ["Tire:Automobile", "Lace:Shoe", "Pedal:Bicycle", "Ounce:Scale"],
        answer: "Yardstick:Length" },
      { question: "Shield : Arrow : : _____ : _____", 
        choices: ["Bow:Quiver", "Knight:Horse", "Umbrella:Rain Drops", "Peony:Flower"],
        answer: "Umbrella:Rain Drops" },
      { question: "Dermatologist : Acne : : _____ : _____", 
        choices: ["Psychologist:Neurosis", "Child:Pediatrician", "Allergies:Orthopaedist", "Ophthalmologist:Fracture"],
        answer: "Psychologist:Neurosis" },
      { question: "Search : Discover : : _____ : _____", 
        choices: ["Sleep:Wake", "Explore:Discover", "Draw:Paint", "Think:Relate"],
        answer: "Explore:Discover" },
      { question: "Search : Discover : : _____ : _____", 
        choices: ["Sleep:Wake", "Explore:Discover", "Draw:Paint", "Think:Relate"],
        answer: "Explore:Discover" },
      { question: "NOMOSTUDIO : PQOQUVWFKQ : : CHANNEL : _____", 
        choices: ["EPPQVWI", "EJCPPGN", "DFHJKCN", "DPPGPPN"],
        answer: "EJCPPGN" },
      { question: "NATION : ANOTIN : : LOVELY : _____", 
        choices: ["OLLVEY", "OVLYEL", "OLYVLE", "OLLYEV"],
        answer: "OLLVEY" },
      { question: "SOUTH : NORTHWEST : : NORTH : _____", 
        choices: ["NORTHEAST", "EAST", "SOUTHWEST", "SOUTHEAST"],
        answer: "SOUTHEAST" },
      { question: "SENTENCE : PARAGRAPH : : _____ : LAPTOP", 
        choices: ["MOUSE", "CHARGER", "KEYBOARD", "NONE OF THESE"],
        answer: "KEYBOARD" },
      { question: "SAD : DOLOROUS : : _____ : _____", 
        choices: ["GIVER:FREE", "RICH:WEALTHY", "SMART:SMATTERING", "GRIEF:HEALTHY"],
        answer: "RICK:WEALTHY" },
      { question: "CANDID : FRANK : : METICULOUS : _____", 
        choices: ["CARELESS", "DETAILED", "UNCONCERNED", "ORDINARY"],
        answer: "DETAILED" },
      { question: "AVARICE : GREED : : BENEVOLENCE : _____", 
        choices: ["HOSTILITY", "MALICE", "KINDNESS", "INDIFFERENCE"],
        answer: "KINDNESS" },
      { question: "OPAQUE : TRANSPARENT : : ARROGANT : _____", 
        choices: ["HUMBLE", "CONCEITED", "CONFIDENT", "BOASTFUL"],
        answer: "HUMBLE" },
      { question: "SYMPATHY : COMPASSION : : ANTIPATHY : _____", 
        choices: ["ADMIRATION", "HATRED", "FRIENDSHIP", "AFFECTION"],
        answer: "HATRED" },
      { question: "HARMFUL : BENEFICIAL : : OBSCURE : _____", 
        choices: ["CLOUDY", "DARK", "CLEAR", "UNKNOWN"],
        answer: "CLEAR" },
      { question: "FISH : AQUARIUM : : BIRD : _____", 
        choices: ["CAGE", "NEST", "AVIARY", "TREE"],
        answer: "AVIARY" },
      { question: "JUDGE : COURTROOM : : PILOT : _____", 
        choices: ["AIRPORT", "PLANE", "RUNWAY", "COCKPIT"],
        answer: "COCKPIT" },
      { question: "BRAVE : COURAGEOUS : : TIMID : _____", 
        choices: ["FEARLESS", "BOLD", "SHY", "NERVOUS"],
        answer: "SHY" },
      { question: "ABUNDANT : SCARCE : : COMMON : _____", 
        choices: ["FREQUENT", "RARE", "USUAL", "NUMEROUS"],
        answer: "RARE" },
    ]
  },
  {
    topic: "Numerical Ability",
    timeLimit: 60, 
    questions: [
      { question: "4, 9, 16, 25, 36, __", answer: "49" },
      { question: "What is the next term in the sequence: 5, 9, 17, 29, __", answer: "35" },
      { question: "What is the next term in the sequence: 25, 36, 49, 64, __", answer: "81" },
      { question: "What is the next term in the sequence: 2, 4, 8, 16, ___", answer: "32" },
      { question: "What is the next term in the sequence: 2, 6, 24, 120, __", answer: "720" },
      { question: "What is the next term in the sequence: 1.2, 2.1, 3.0, 3.9, __", answer: "4.8" },
      { question: "What is 25% of 480?", answer: "120" },
      { question: "60 is what percent of 150? ", answer: "40%" },
      { question: "If 20% of a number is 80, what is the number?", answer: "400" },
      { question: "A number is increased by 25% and becomes 500. What was the original number?", answer: "400" },
      { question: "A shirt originally costs P800. It is on sale for 15% off. What is the sale price?", answer: "680" },
      { question: "Find the product: 800 x 125.", answer: "100,000" },
      { question: "Find the qoutient: 8,000 ÷ 125", answer: "64" },
      { question: "How long will it take A and B together, to finish a job which can be done alone by A  in 6 days and B alone in 3 days?", answer: "2 days" },
      { question: "The sum of 67.48 and 32.52 is the same as the quotient of ____.", answer: "1,000 and 10" },
      { question: "What will be the quotient of 4 2/3 and 7/3?", answer: "2" },
      { question: "What is the estimated product when 157 and 817 are rounded to the nearest hundred and multipiled?", answer: "160,000" },
      { question: "Twelve more than 30% of a number is 1/2 the numbe. Find the number.", answer: "60" },
      { question: "What is the result of 75 ÷ 5 + 4 x 3?", answer: "27" },
      { question: "Simplify 7/10 + 3/5?", answer: "1 3/10" },
      { question: "What is 0.375 expressed as a fraction in simplest form?", answer: "3/8" },
      { question: "If 20% of a number is 80, What is the number?", answer: "400" },
      { question: "A shirt originally costs ₱1,200 but is on sale for 25%  off. What is the discounted price?", answer: "900" },
      { question: "If the sum of 5 consecutive numbers is 85, what is the smallest number?", answer: "15" },
      { question: "What is the difference between 40% of 170 and 10% of 140?", answer: "54" },
      { question: "What is five times the square of sixteen?", answer: "1,280" },
      { question: "If the quotient of two numbers is 4 and their difference is 24, what is the smallest number?", answer: "8" },
      { question: "If the quotient of two numbers is 15 and their difference is 70, what is the bigger number?", answer: "75" },
      { question: "Jane requested ₱75,000 for the purchase of construction materials. How much will jane receive if 18% of the requested amount is denied?", answer: "61,500" },
      { question: "You were selling puto bumbong in front of the church, and the owner will pay you 25% of your sales each day. How much will you earn if your sales on the first day is 2,010 and 1,880 on the second?", answer: "972.50" },
      { question: "Auntie Carla bought tea cup glasses online. She was dismayed because 4% of the items are broken, 8% are cracked, and 6% have damage cup handles. If there are a total of 50 items, how many are in good condition?", answer: "41" },
      { question: "You will receive a commission of 10% of each bottle of dishwashing liquid sold. If a bottle's price is 34, how much will you earn in each bottle sold and how many bottles will you nedd to sell to receive a commission of 51?", answer: "3.4, 15" },
      { question: "You will receive a commssion of 26% for each box of sardines sold. If each of the box is sold for 3,900, find the number of boxes you need to sell in order to receive a commission of 24,336?", answer: "24" },
      { question: "A dress is marked 20% off at a clearance sale. How much is the clearance sale price if the dress was originally sold at 850?", answer: "170.00" },
      { question: "In a certain field, a farmer planted 105 seeds of which 84 sprouted. What percent of the seeds failed to sprout?", answer: "20%" },
      { question: "Zia bought a sale of a facial cleanser for 192. If the original price was 256, how many percent is the discount?", answer: "25%" },
      { question: "In an organization of 320 members, 75% are females of which 25% are young. How many old female members doest the organization have?", answer: "180"  },
      { question: "A married couple paid 5,100 each for monthly rental expense. This is 40% of their monthly salary. How much is their combined salary for 3 monnths?", answer: "76,500" },
      { question: "If A : B = 5 : 8 and B : C = 3 : 4, then find A : B : C.", answer: "15:24:32" },
      { question: "If A : B = 2 : 3, B : C = 3 : 4 and C : D = 6 : 7 then find A : D.", answer: "3/7" },
      { question: "Calculate the third proportional to 75 and 30", answer: "12" },
      { question: "Calculate the fourth proportional to 85, 17 and 25.", answer: "5" },
      { question: "Find out the mean proportional between 31 and 124.", answer: "62" },
      { question: "Find out the duplicate ratio of 12 and 25.", answer: "144:625" },
      { question: "Find out the sub-duplicate ratio of 900:100.", answer: "30:10" },
      { question: "What is the triplicate ratio of 5:10.", answer: "125:1000" },
      { question: "In a private school, the ratio of the number of the boys and girls of 720 students is 11:7. How many more girls should be joined to make the ratio 1:1.", answer: "120" },
      { question: "In university,the ratio of the students to instructors is 7:5. If there are 240 people in that university, then how many instructors are there?", answer: "100" },
      { question: "5 + 1/2", answer: "5 1/2" },
      { question: "1/3 + 1/3", answer: "2/3" },
      { question: "4 1/2 + 1/2", answer: "5" },
      { question: "5/6 + 2/3", answer: "1 1/2" },
      { question: "3/4 + 1 1/3", answer: "2 1/2" },
      { question: "4 - 1/2", answer: "3 1/2" },
      { question: "2/3 - 1/3", answer: "1/3" },
      { question: "4 1/2 - 1/2", answer: "4" },
      { question: "5/6 - 2/3", answer: "1/6" },
      { question: "3/4 - 1 1/3", answer: "7/12" },
      { question: "1/2 x 1/2", answer: "1/4" },
      { question: "3 x 2/7", answer: "6/7" },
      { question: "2/7 x 7/8", answer: "1/4" },
      { question: "1 1/3 x 2", answer: "2 2/3" },
      { question: "2 1/2 x 1 3/7", answer: "3 4/7" },
      { question: "1/2 ÷ 1/2", answer: "1" },
      { question: "2 1/3 ÷ 3", answer: "7/9" },
      { question: "4/5 ÷ 2 1/2", answer: "8/25" },
      { question: "5 ÷ 1/5", answer: "25" },
      { question: "3/4 ÷ 3/8", answer: "2" },
      { question: "196 : _____ : : 563 : 7", answer: "8" },
      { question: "5/6 : 48:58 : : 3/7 : ___", answer: "28/68" },
      { question: "14675 : 36897 : : 35275 : _____", answer: "57497" },
      { question: "441 : 425 : : 484 : ___", answer: "459" },
      { question: "1632 : 4284 : : 1530 : ____", answer: "3468" },
      { question: "52 : 2700 : : 62 : ____", answer: "3844" }, 
      { question: "672 : 44 : : 437 : ____", answer: "19" },
      { question: "923 : 20 : : 683 : ___", answer: "23" },
      { question: "121 : 1089 : : 147 : ___", answer: "1323" },
      { question: "50 : 2401 : : 60 : ___", answer: "3481" },
      { question: "36, 25, 16, 9, 4, __", answer: "1" },
      { question: "3, 5, 9, 15, __, 33", answer: "23" },
      { question: "26, __, 13, 8, 4, 1,", answer: "19" },
      { question: "5, 10, 17, 26, 37, __", answer: "50" },
      { question: "100, 90, 81, 73, 66, __", answer: "60" },
      { question: "1, 1, 2, 3, 5, 8, 13, __", answer: "21" },
      { question: "2, 2, 4, 8, 32, __, 8192", answer: "256" },
      { question: "100, 90, 110, 80, 130, 50, __", answer: "180" },
      { question: "1, 4, 9, 16, 25, 36, 49, __", answer: "64" },
    ]
  },
  {
  topic: "Abstract Reasoning",
  timeLimit: 30,
  questions: [
    {
      question: "Which image completes the pattern?",
      image: "abs-q1.png",
      imageChoices: [
        "a-q1.png",
        "b-q1.png",
        "c-q1.png",
        "d-q1.png"
      ],
      answer: "c-q1.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q2.png",
      imageChoices: [
        "a-q2.png",
        "b-q2.png",
        "c-q2.png",
        "d-q2.png"
      ],
      answer: "c-q2.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q3.png",
      imageChoices: [
        "a-q3.png",
        "b-q3.png",
        "c-q3.png",
        "d-q3.png"
      ],
      answer: "b-q3.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q4.png",
      imageChoices: [
        "a-q4.png",
        "b-q4.png",
        "c-q4.png",
        "d-q4.png"
      ],
      answer: "a-q4.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q5.png",
      imageChoices: [
        "a-q5.png",
        "b-q5.png",
        "c-q5.png",
        "d-q5.png"
      ],
      answer: "b-q5.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q6.png",
      imageChoices: [
        "a-q6.png",
        "b-q6.png",
        "c-q6.png",
        "d-q6.png"
      ],
      answer: "d-q6.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q7.png",
      imageChoices: [
        "a-q7.png",
        "b-q7.png",
        "c-q7.png",
        "d-q7.png"
      ],
      answer: "d-q7.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q8.png",
      imageChoices: [
        "a-q8.png",
        "b-q8.png",
        "c-q8.png",
        "d-q8.png"
      ],
      answer: "a-q8.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q9.png",
      imageChoices: [
        "a-q9.png",
        "b-q9.png",
        "c-q9.png",
        "d-q9.png"
      ],
      answer: "d-q9.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q10.png",
      imageChoices: [
        "a-q10.png",
        "b-q10.png",
        "c-q10.png",
        "d-q10.png"
      ],
      answer: "c-q10.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q11.png",
      imageChoices: [
        "a-q11.png",
        "b-q11.png",
        "c-q11.png",
        "d-q11.png"
      ],
      answer: "d-q11.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q12.png",
      imageChoices: [
        "a-q12.png",
        "b-q12.png",
        "c-q12.png",
        "d-q12.png"
      ],
      answer: "a-q12.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q13.png",
      imageChoices: [
        "a-q13.png",
        "b-q13.png",
        "c-q13.png",
        "d-q13.png"
      ],
      answer: "a-q13.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q14.png",
      imageChoices: [
        "a-q14.png",
        "b-q14.png",
        "c-q14.png",
        "d-q14.png"
      ],
      answer: "b-q14.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q15.png",
      imageChoices: [
        "a-q15.png",
        "b-q15.png",
        "c-q15.png",
        "d-q15.png"
      ],
      answer: "a-q15.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q16.png",
      imageChoices: [
        "a-q16.png",
        "b-q16.png",
        "c-q16.png",
        "d-q16.png"
      ],
      answer: "d-q16.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q17.png",
      imageChoices: [
        "a-q17.png",
        "b-q17.png",
        "c-q17.png",
        "d-q17.png"
      ],
      answer: "b-q17.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q18.png",
      imageChoices: [
        "a-q18.png",
        "b-q18.png",
        "c-q18.png",
        "d-q18.png"
      ],
      answer: "c-q18.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q19.png",
      imageChoices: [
        "a-q19.png",
        "b-q19.png",
        "c-q19.png",
        "d-q19.png"
      ],
      answer: "d-q19.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q20.png",
      imageChoices: [
        "a-q20.png",
        "b-q20.png",
        "c-q20.png",
        "d-q20.png"
      ],
      answer: "c-q20.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q21.png",
      imageChoices: [
        "a-q21.png",
        "b-q21.png",
        "c-q21.png",
        "d-q21.png"
      ],
      answer: "c-q21.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q22.png",
      imageChoices: [
        "a-q22.png",
        "b-q22.png",
        "c-q22.png",
        "d-q22.png"
      ],
      answer: "a-q22.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q23.png",
      imageChoices: [
        "a-q23.png",
        "b-q23.png",
        "c-q23.png",
        "d-q23.png"
      ],
      answer: "c-q23.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q24.png",
      imageChoices: [
        "a-q24.png",
        "b-q24.png",
        "c-q24.png",
        "d-q24.png"
      ],
      answer: "d-q24.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q25.png",
      imageChoices: [
        "a-q25.png",
        "b-q25.png",
        "c-q25.png",
        "d-q25.png"
      ],
      answer: "b-q25.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q26.png",
      imageChoices: [
        "a-q26.png",
        "b-q26.png",
        "c-q26.png",
        "d-q26.png"
      ],
      answer: "b-q26.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q27.png",
      imageChoices: [
        "a-q27.png",
        "b-q27.png",
        "c-q27.png",
        "d-q27.png"
      ],
      answer: "c-q27.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q28.png",
      imageChoices: [
        "a-q28.png",
        "b-q28.png",
        "c-q28.png",
        "d-q28.png"
      ],
      answer: "d-q28.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q29.png",
      imageChoices: [
        "a-q29.png",
        "b-q29.png",
        "c-q29.png",
        "d-q29.png"
      ],
      answer: "a-q29.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q30.png",
      imageChoices: [
        "a-q30.png",
        "b-q30.png",
        "c-q30.png",
        "d-q30.png"
      ],
      answer: "c-q30.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q31.png",
      imageChoices: [
        "a-q31.png",
        "b-q31.png",
        "c-q31.png",
        "d-q31.png"
      ],
      answer: "d-q31.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q32.png",
      imageChoices: [
        "a-q32.png",
        "b-q32.png",
        "c-q32.png",
        "d-q32.png"
      ],
      answer: "b-q32.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q33.png",
      imageChoices: [
        "a-q33.png",
        "b-q33.png",
        "c-q33.png",
        "d-q33.png"
      ],
      answer: "a-q33.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q34.png",
      imageChoices: [
        "a-q34.png",
        "b-q34.png",
        "c-q34.png",
        "d-q34.png"
      ],
      answer: "b-q34.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q35.png",
      imageChoices: [
        "a-q35.png",
        "b-q35.png",
        "c-q35.png",
        "d-q35.png"
      ],
      answer: "d-q35.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q36.png",
      imageChoices: [
        "a-q36.png",
        "b-q36.png",
        "c-q36.png",
        "d-q36.png"
      ],
      answer: "b-q36.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q37.png",
      imageChoices: [
        "a-q37.png",
        "b-q37.png",
        "c-q37.png",
        "d-q37.png"
      ],
      answer: "b-q37.png"
    },
    {
      question: "Which image completes the pattern?",
      image: "abs-q38.png",
      imageChoices: [
        "a-q38.png",
        "b-q38.png",
        "c-q38.png",
        "d-q38.png"
      ],
      answer: "d-q38.png"
    },
    {
      question: "Which figure is the odd one out?",
      image: "abs-q39.png",
      imageChoices: [
        "a-q39.png",
        "b-q39.png",
        "c-q39.png",
        "d-q39.png",
        "e-q39.png"
      ],
      answer: "c-q39.png"
    },
    {
      question: "Which figure is the odd one out?",
      image: "abs-q40.png",
      imageChoices: [
        "a-q40.png",
        "b-q40.png",
        "c-q40.png",
        "d-q40.png",
        "e-q40.png"
      ],
      answer: "d-q40.png"
    },
  ]
},
];