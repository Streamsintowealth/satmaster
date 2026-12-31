// SAT Mastery Academy: original instructional practice items and generated numerical variants.
// Unofficial. SAT is a registered trademark of College Board, which does not endorse this app.
export const DOMAINS = [
 {id:'info',subject:'Reading & Writing',title:'Information & Ideas',short:'Main ideas, evidence, and inference',icon:'🔎',color:'#8d9eff',skills:['Central Ideas and Details','Textual Evidence','Quantitative Evidence','Inferences'],intro:'Identify what the passage actually states before deciding what it implies.',steps:['Read the question first and identify the claim you must prove.','Underline the precise phrase or data point that supports the answer.','Eliminate answers that are too broad, too strong, or unsupported.'],example:'Passage: The library extended weekend hours, and Saturday visits rose. Supported inference: More students used the library on Saturdays—not that every student preferred weekends.'},
 {id:'craft',subject:'Reading & Writing',title:'Craft & Structure',short:'Vocabulary, purpose, and comparisons',icon:'📖',color:'#ae8fff',skills:['Words in Context','Text Structure and Purpose','Cross-Text Connections'],intro:'Explain what a word or sentence does in its particular context.',steps:['Determine the author’s main point and attitude.','Replace a vocabulary word with your own context-based synonym.','For paired texts, identify each author’s distinct claim before comparing.'],example:'“The evidence was compelling” means persuasive here, not something that literally forces physical movement.'},
 {id:'expression',subject:'Reading & Writing',title:'Expression of Ideas',short:'Transitions and rhetorical synthesis',icon:'✍️',color:'#f1ad79',skills:['Transitions','Rhetorical Synthesis'],intro:'Choose the sentence that advances the writer’s stated goal with maximum relevance.',steps:['Identify whether ideas contrast, explain, add, or conclude.','Pick a transition that expresses that exact relationship.','For notes questions, answer the specific rhetorical goal, not all the information.'],example:'“The sample was small. Nevertheless, the results were consistent.” Nevertheless signals contrast.'},
 {id:'grammar',subject:'Reading & Writing',title:'Standard English Conventions',short:'Punctuation and sentence structure',icon:'📝',color:'#68d9c7',skills:['Boundaries','Form, Structure, and Sense'],intro:'Apply rules for complete clauses, agreement, punctuation, and verb consistency.',steps:['Identify each independent clause and its subject/verb.','Check punctuation between clauses and around nonessential information.','Read the sentence aloud, then verify the grammar rule—not just what sounds familiar.'],example:'“The committee meets on Tuesdays.” Committee is singular, so meets agrees with it.'},
 {id:'algebra',subject:'Math',title:'Algebra',short:'Linear equations, systems, inequalities',icon:'➗',color:'#7cacf8',skills:['Linear Equations in One Variable','Linear Functions','Linear Equations in Two Variables','Systems of Linear Equations','Linear Inequalities'],intro:'Translate relationships into equations and carefully isolate variables.',steps:['Define your variables and identify the relationship.','Use inverse operations and keep both sides balanced.','Check your solution in the original equation.'],example:'For 3x + 7 = 25, subtract 7, then divide by 3: x = 6.'},
 {id:'advanced',subject:'Math',title:'Advanced Math',short:'Quadratics, exponents, nonlinear models',icon:'∑',color:'#ce9aff',skills:['Equivalent Expressions','Nonlinear Equations','Nonlinear Functions'],intro:'Recognize the structure of polynomials, functions, radicals, and exponential relationships.',steps:['Look for factoring, squares, and exponent laws first.','Choose an algebraic or graphing strategy that matches the structure.','Verify signs, extraneous roots, and function restrictions.'],example:'x² − 9 = (x − 3)(x + 3), so the solutions to x² − 9 = 0 are −3 and 3.'},
 {id:'data',subject:'Math',title:'Problem-Solving & Data',short:'Percentages, ratios, statistics, probability',icon:'📊',color:'#f0b879',skills:['Ratios, Rates, and Units','Percentages','One-Variable Data','Two-Variable Data','Probability and Conditional Probability','Inference from Sample Statistics'],intro:'Read units and context before calculating; interpret the result in the problem’s terms.',steps:['Write the known quantities and units.','Use proportional reasoning or an appropriate statistic.','Ask whether the result is reasonable for the context.'],example:'A $40 item discounted by 25% costs $40 × 0.75 = $30.'},
 {id:'geometry',subject:'Math',title:'Geometry & Trigonometry',short:'Shapes, circles, triangles, trig',icon:'📐',color:'#7dd5c7',skills:['Area and Volume','Lines, Angles, and Triangles','Right Triangles and Trigonometry','Circles'],intro:'Sketch and label diagrams; use formulas only after identifying what the values represent.',steps:['Mark all lengths, angles, and units on a sketch.','Identify relevant angle relationships or formulas.','Calculate, then check whether the units and magnitude make sense.'],example:'A right triangle with legs 6 and 8 has hypotenuse √(36 + 64) = 10.'}
];
export const PLAN = [
 ['Baseline & goal','Bluebook diagnostic, SAT structure, score goal, error log'],
 ['Foundations','Sentence boundaries, main ideas, one-variable linear equations'],
 ['Evidence & linear models','Inferences, evidence, slopes, and linear systems'],
 ['Words & functions','Vocabulary in context, author purpose, function notation'],
 ['Transitions & polynomials','Rhetorical synthesis, exponent laws, factoring'],
 ['Grammar & quadratics','Agreement, punctuation, quadratic equations and graphs'],
 ['Quantitative reasoning','Charts in reading, ratios, percentages and units'],
 ['Data & geometry','Statistics, probability, area, triangles, circles'],
 ['High-difficulty skills','Paired passages, nonlinear functions, trigonometry'],
 ['Timed modules','Time budgets, pacing, accuracy under pressure'],
 ['Targeted repair','Two official practice modules and deep mistake review'],
 ['Exam readiness','Full Bluebook practice, confidence strategy, test-day checklist']
];
export const RESOURCES = [
 {name:'Official SAT structure',url:'https://satsuite.collegeboard.org/sat/whats-on-the-test/structure',desc:'54 Reading & Writing + 44 Math questions.'},
 {name:'Bluebook practice tests',url:'https://satsuite.collegeboard.org/practice/practice-tests/bluebook',desc:'Free, official full-length adaptive practice tests.'},
 {name:'Khan Academy SAT preparation',url:'https://www.khanacademy.org/test-prep/digital-sat',desc:'Free SAT lessons and exercises.'},
 {name:'Student Question Bank',url:'https://satsuite.collegeboard.org/practice/student-question-bank',desc:'Official questions filtered by domain and skill.'},
 {name:'SAT registration and dates',url:'https://satsuite.collegeboard.org/sat/dates-deadlines',desc:'Verify current dates, fees and registration deadlines.'},
 {name:'Fee waivers',url:'https://satsuite.collegeboard.org/sat/registration/fee-waivers',desc:'Eligibility, testing and application benefits.'},
 {name:'What to bring',url:'https://satsuite.collegeboard.org/sat/what-to-bring-do/what-to-bring',desc:'Approved devices, ID, ticket and supplies.'},
 {name:'SAT accommodations',url:'https://accommodations.collegeboard.org/',desc:'Request accommodations with school staff well in advance.'}
];
export const SUBJECTS=['Reading & Writing','Math'];
export const TOTAL_STAGES=205;
export const REALMS=Array.from({length:41},(_,i)=>{
 const domain=DOMAINS[i%DOMAINS.length];return {id:i+1,domain:domain.id,title:[
 'Foundations Harbor','Inference Grove','Syntax Station','Linear Landing','Polynomials Peak','Evidence Ridge','Ratio Rapids','Triangle Trail',
 'Purpose Port','Grammar Gateway','Data Dunes','Slope Summit','Quadratic Quarry','Transition Tower','Circle Cove','Research River',
 'Vocabulary Valley','Function Forest','Probability Passage','Clarity Castle','Structure Summit','Equation Expanse','Proof Plains',
 'Statistics Strand','Algebra Archipelago','Cross-Text Crossing','Geometry Garden','Context Canyon','Modeling Mesa','Punctuation Plaza',
 'Graph Glacier','Rhetoric Run','Roots Reef','Inference Isles','Percent Peninsula','Advanced Ascent','Accuracy Arena','Mastery Mountains',
 'Pacing Plateau','Final Frontier','SAT Citadel'][i],color:domain.color};
});

export const lessons=[
 [
  "Money that earns money",
  "Investor.gov",
  "Compound interest",
  "growth earned on the initial deposit and earlier interest",
  "In a savings model, interest stays in the account. Each year the same rate applies to a larger balance, so the dollar gain grows even when the rate stays fixed.",
  "Why can the second year's interest exceed the first year's?",
  "Earlier interest joins the earning balance",
  "The stated rate must have doubled",
  "The bank must have collected a fee",
  "The saver must have added cash",
  "savings workshop",
  "Compare two $100 accounts at 10%. After two years, simple interest gives $120 and annual compounding gives $121. The extra dollar is interest on the first $10.",
  "https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest",
  [
   "Which deposit model earns interest on earlier gains?",
   "A balance multiplied by 1.06 each year",
   "A flat $6 added every year",
   "A deposit that earns nothing until withdrawn"
  ]
 ],
 [
  "The cost of waiting",
  "CFPB",
  "Grace period",
  "a window when eligible purchases can avoid interest",
  "A card offers an interest-free window for new purchases if the customer carries no prior balance and pays the full statement balance by its due date. Paying only the minimum can leave debt outstanding.",
  "Which action meets both conditions?",
  "Starting debt-free and paying the statement in full on time",
  "Paying half the statement early",
  "Paying the minimum on the due date",
  "Paying in full a week late",
  "credit education fair",
  "The minimum can keep a payment current while interest still accrues. Look for the statement balance and the due date separately. Cash advances can follow different rules.",
  "https://www.consumerfinance.gov/ask-cfpb/what-is-a-grace-period-for-a-credit-card-en-47/",
  [
   "With an eligible grace period and no prior debt, which figure should you check against what you paid by the due date?",
   "Full statement balance",
   "Available credit",
   "Minimum payment only"
  ]
 ],
 [
  "Whose inflation?",
  "BLS",
  "Consumer Price Index",
  "an index tracking average price changes in a basket of consumer goods and services",
  "An index uses a weighted basket of goods and services. When rents rise but transit fares fall, a family spending heavily on rent can experience a larger price increase than the index reports.",
  "Why might a household’s experience differ from the index?",
  "Its spending mix can differ from the basket",
  "Every item carries identical weight",
  "The index omits all housing expenses",
  "Price decreases cancel any increase",
  "price survey",
  "If the index rises from 120 to 126, the change is six index points but just 5%. Divide the change by the starting level.",
  "https://www.bls.gov/cpi/questions-and-answers.htm",
  [
   "An index rises from 200 to 210. What is the percentage increase?",
   "5%",
   "10%",
   "2%"
  ]
 ],
 [
  "Who counts as unemployed?",
  "BLS",
  "Labor force",
  "employed people plus people classified as unemployed",
  "In a simplified survey, 90 people work and 10 others are available and actively seeking jobs. Another 20 neither work nor seek employment. The unemployment rate divides active job seekers by the labor force, which includes workers and active job seekers here.",
  "Which calculation fits this survey?",
  "10 divided by 100",
  "30 divided by 120",
  "10 divided by 90",
  "20 divided by 100",
  "labor survey",
  "The headline rate can fall when someone stops searching, even if nobody gets hired. U.S. definitions include special cases such as temporary layoffs.",
  "https://www.bls.gov/cps/definitions.htm",
  [
   "An available job seeker stops looking and leaves the labor force. What can happen?",
   "Unemployment can fall without a hire",
   "A job must have been created",
   "The labor force must grow"
  ]
 ],
 [
  "A wartime order",
  "National Archives",
  "Jurisdiction",
  "the scope of a government’s legal authority",
  "On January 1, 1863, Lincoln’s Emancipation Proclamation declared enslaved people in designated areas in rebellion to be free. It excluded loyal border states, and enforcement depended in part on Union military advances.",
  "What qualification belongs in a summary of the order?",
  "Its reach depended on location and enforcement",
  "It applied only in loyal border states",
  "It abolished slavery nationwide that day",
  "It took effect before the Civil War",
  "Civil War archive",
  "Read the geographic exceptions in the order. The Thirteenth Amendment, ratified in 1865, addressed slavery nationally, with an exception for punishment after conviction.",
  "https://www.archives.gov/exhibits/featured-documents/emancipation-proclamation",
  [
   "Which measure addressed slavery nationwide in 1865?",
   "Thirteenth Amendment",
   "Emancipation Proclamation",
   "Bill of Rights"
  ]
 ],
 [
  "More than silk",
  "UNESCO",
  "Cultural diffusion",
  "the spread of ideas or practices between communities",
  "The Silk Roads linked many land and sea routes. Merchants moved goods between trading centers, where travelers also exchanged religious ideas, stories and technical knowledge.",
  "Why does the plural name make sense?",
  "Multiple routes carried both goods and ideas",
  "Only silk traveled between ports",
  "A single road replaced all sea travel",
  "Every traveler crossed the entire network",
  "Silk Roads exhibit",
  "A story can travel farther than its storyteller. Each stop creates an opportunity for a new person to carry an idea onward.",
  "https://www.unesco.org/en/silk-roads/about-silk-roads",
  [
   "A design passes through five trading centers without its creator traveling. What does this illustrate?",
   "Cultural diffusion",
   "Political isolation",
   "A single traveler completing the route"
  ]
 ],
 [
  "Who protects the high seas?",
  "United Nations",
  "Ratification",
  "formal consent by a state to be bound by a treaty through that process",
  "Countries adopted an agreement on marine biodiversity beyond national jurisdiction on June 19, 2023. It entered into force on January 17, 2026, after the required participation threshold and waiting period.",
  "What distinction does the timeline illustrate?",
  "Adoption and entry into force are different milestones",
  "The text was first adopted in 2026",
  "Every country joined on the same day",
  "The agreement covers only inland lakes",
  "high seas forum",
  "The agreement provides a way to establish protected areas beyond national borders. Entry into force creates a framework. Measuring its effect requires later evidence about the ocean.",
  "https://www.un.org/bbnjagreement/en",
  [
   "What occurred on January 17, 2026 for the high seas agreement?",
   "Entry into force",
   "First adoption of its text",
   "Proof that ocean life had recovered"
  ]
 ],
 [
  "Inside the Moon’s shadow",
  "NASA",
  "Totality",
  "the interval when the Moon completely covers the Sun’s bright disk for an observer",
  "On August 12, 2026, the path of a total solar eclipse crossed parts of Iceland and Spain. Observers outside that narrow path could see a partial eclipse where the Moon covered only part of the Sun.",
  "Why could accounts of the same eclipse differ?",
  "Observers occupied different positions relative to the shadow",
  "The eclipse occurred in different years",
  "One country had no Moon",
  "Every observer saw the same coverage",
  "eclipse exhibit",
  "A map of the shadow predicts the geometry. A separate weather map would help explain whether clouds blocked the view.",
  "https://science.nasa.gov/earth/earth-observatory/stops-along-the-path-of-totality/",
  [
   "Where should a traveler look for the region of complete solar coverage on August 12, 2026?",
   "A map of the path of totality",
   "A time-zone map alone",
   "A map of national capitals"
  ]
 ],
 [
  "The rhythm of persuasion",
  "Poetry Foundation",
  "Anaphora",
  "repeated words at the beginnings of successive clauses or lines",
  "A student says, “We deserve clean air. We deserve quiet rooms. We deserve a voice.” The repeated opening puts three requests on the same footing and gives listeners a pattern to anticipate.",
  "What does the repeated opening accomplish?",
  "It gives separate demands a common rhythm",
  "It establishes the cost of each demand",
  "It identifies three different speakers",
  "It supplies statistical proof of need",
  "speech festival",
  "Try moving the repeated phrase to the end of each sentence. That related technique is called epistrophe. Sound can strengthen a message without adding evidence.",
  "https://www.poetryfoundation.org/education/glossary/anaphora",
  [
   "Which line uses anaphora?",
   "We read, we argue, we grow.",
   "Today we read and argue.",
   "Read today and write tomorrow."
  ]
 ],
 [
  "A radio in every room",
  "USHMM",
  "Propaganda",
  "communication designed to shape attitudes in service of an agenda",
  "After taking power in 1933, Nazi leaders expanded radio broadcasting and promoted inexpensive receivers to spread their messages. A count of radios can suggest how many households had access but cannot show what listeners believed.",
  "What would receiver ownership help estimate?",
  "Potential audience size",
  "Private agreement with the messages",
  "The truth of every broadcast",
  "The number of listeners persuaded",
  "media history exhibit",
  "Separate access, attention and persuasion. A broadcast can reach a household even if family members reject its message. Ask whose voices the broadcaster excluded.",
  "https://www.ushmm.org/information/exhibitions/online-exhibitions/propaganda/the-weapons-of-dictatorship-terror-and-propaganda",
  [
   "What would require evidence beyond a radio ownership count?",
   "Whether listeners accepted the message",
   "How many radios were owned",
   "Whether any household owned a radio"
  ]
 ],
 [
  "Checking an orbit",
  "NASA",
  "Trajectory",
  "the path an object follows through space",
  "For John Glenn’s 1962 orbital flight, mathematician Katherine Johnson checked calculations made by electronic computers. The equipment could calculate quickly, yet the mission team also sought independent verification.",
  "How did Johnson contribute to the flight?",
  "She checked the computer’s orbital calculations",
  "She piloted the spacecraft",
  "She replaced mathematics with observation",
  "She manufactured the computer",
  "orbital science fair",
  "An independent check can catch errors in inputs or methods. A fast computer can still give a precise answer to the wrong question.",
  "https://www.nasa.gov/image-article/katherine-johnson-work-1962/",
  [
   "Who independently checked the computer calculations for Glenn’s orbital flight?",
   "Katherine Johnson",
   "Wangari Maathai",
   "John Rawls"
  ]
 ],
 [
  "Planting a movement",
  "Nobel Prize",
  "Grassroots",
  "organized by people within a community",
  "In Kenya in 1977, Wangari Maathai founded the Green Belt Movement. Women organized locally to plant trees, linking environmental restoration with community participation.",
  "Which feature made the work community based?",
  "Local women organized tree planting",
  "The project prohibited residents from joining",
  "Only foreign officials could plant",
  "The project replaced trees with buildings",
  "tree planting drive",
  "Tree roots can reduce soil loss. Counting planted seedlings measures effort, while checking which trees survive years later measures a different outcome.",
  "https://www.nobelprize.org/uploads/2020/01/Studentworksheet_SustainableDevelopment_ProtectingthePlanet.pdf#page=1",
  [
   "Which project did Wangari Maathai start in Kenya in 1977?",
   "Green Belt Movement",
   "Roman telescope mission",
   "Silk Roads trading network"
  ]
 ],
 [
  "Two hemispheres, one orbit",
  "NASA",
  "Axial tilt",
  "the inclination of a planet’s rotation axis relative to the perpendicular to its orbital plane",
  "When the Northern Hemisphere tilts toward the Sun, it receives more direct sunlight and has longer days. At the same time the Southern Hemisphere tilts away, even though both share Earth’s distance from the Sun.",
  "Which observation challenges a distance-only theory of seasons?",
  "The hemispheres experience opposite seasons at once",
  "Earth travels around the Sun",
  "Every day contains 24 hours on average",
  "The Sun produces light",
  "seasons exhibit",
  "Tilt changes both the angle of sunlight and the time available to absorb energy. The same beam spread over more surface delivers less energy per square meter.",
  "https://science.nasa.gov/helio-and-you-seasons-on-earth-mars-and-beyond/",
  [
   "Why can it be winter in Australia during summer in New York?",
   "The hemispheres tilt in opposite directions relative to sunlight",
   "Australia is much farther from the Sun",
   "Earth changes its orbit for each country"
  ]
 ],
 [
  "From light to current",
  "U.S. Department of Energy",
  "Photovoltaic",
  "able to convert light into electrical energy",
  "When a solar cell absorbs light, energy can transfer to electrons in its semiconductor. The design of the cell directs moving charges into an electric current that can flow through an external circuit.",
  "What does the semiconductor help accomplish?",
  "Transfer light energy to electric charges",
  "Store all electricity until night",
  "Make the Sun release more energy",
  "Turn wind directly into rotation",
  "solar energy lab",
  "A panel produces electricity while illuminated. A battery performs the separate task of storing energy for later use.",
  "https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics",
  [
   "Which device turns sunlight directly into electrical energy?",
   "Photovoltaic cell",
   "Storage battery alone",
   "Canal lock"
  ]
 ],
 [
  "Twelve proposed, ten ratified",
  "National Archives",
  "Amendment",
  "a formal change to a legal text",
  "Congress proposed twelve constitutional amendments in 1789. Ten were ratified in 1791 and became the Bill of Rights. One other proposal was ratified much later, in 1992.",
  "Why do the first two counts differ?",
  "Only ten proposals reached ratification in 1791",
  "Congress proposed only ten changes",
  "Every proposal became law in 1789",
  "Two amendments were erased in 1791",
  "constitutional history exhibit",
  "The pay amendment proposed in 1789 became the Twenty-Seventh Amendment in 1992. A proposal and a ratified change can be separated by generations.",
  "https://www.archives.gov/founding-docs/bill-of-rights-transcript",
  [
   "How many of the twelve amendments proposed in 1789 were ratified in 1791?",
   "Ten",
   "Twelve",
   "One"
  ]
 ],
 [
  "One country, one vote",
  "UN Charter",
  "Supermajority",
  "a voting threshold greater than a simple majority",
  "Article 18 gives each member of the UN General Assembly one vote. Important questions require two thirds of members present and voting, while other decisions generally require a simple majority of those present and voting.",
  "What varies with the kind of decision?",
  "The proportion of votes needed for approval",
  "The votes assigned to a large country",
  "The number of continents represented",
  "The official language of a vote",
  "model United Nations meeting",
  "With 90 members casting yes or no votes, 46 votes form a simple majority and 60 reach two thirds. Always identify the denominator before computing a threshold.",
  "https://www.un.org/en/about-us/un-charter/full-text",
  [
   "How many yes votes reach the two-thirds threshold with 60 yes-or-no votes?",
   "40",
   "31",
   "30"
  ]
 ],
 [
  "When algorithms misidentify",
  "NIST",
  "False positive",
  "an incorrect indication that a match or condition exists",
  "A 2019 NIST study examined face recognition algorithms. Some incorrectly matched different people at rates that varied across demographic groups. The size of those differences depended on the algorithm tested.",
  "What follows from the variation across algorithms?",
  "A single overall error rate can hide differences",
  "Every algorithm made identical errors",
  "Every reported match was wrong",
  "One test establishes accuracy forever",
  "algorithm audit",
  "Imagine 990 accurate identifications and 10 mistakes. An overall accuracy of 99% still leaves open whether the errors were concentrated in one group.",
  "https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf#page=9",
  [
   "A system says two strangers are the same person. What kind of error is that?",
   "False positive",
   "False negative",
   "Correct rejection"
  ]
 ],
 [
  "Two kinds of proof",
  "CISA",
  "Multifactor authentication",
  "a sign-in check using more than one type of evidence",
  "A password is something a person knows. A registered hardware security key is something a person possesses. Requiring both gives a site evidence from different categories, unlike requiring two passwords.",
  "Which pair uses two types of evidence?",
  "A password and a registered security key",
  "Two different passwords",
  "A PIN and a memorized phrase",
  "Two answers to personal questions",
  "digital safety workshop",
  "Count the kinds of evidence, not just the number of prompts. A second factor can limit the harm from an exposed password.",
  "https://www.cisa.gov/sites/default/files/publications/CISA%20MultiFactor%20Auth%20HDO_040721_508.pdf#page=1",
  [
   "What does a hardware key add to a memorized password?",
   "Evidence of possession",
   "A second memory test",
   "A public username"
  ]
 ],
 [
  "Searching for agreement",
  "APA Dictionary",
  "Confirmation bias",
  "a tendency to favor evidence supporting an existing belief",
  "A reporter expects a new bus route to be unpopular. She interviews only riders who complained and ignores a broader survey that includes satisfied passengers.",
  "Which choice best identifies the reporting problem?",
  "The reporter selectively sought supporting evidence",
  "The reporter randomly sampled the community",
  "The reporter compared all views equally",
  "The reporter had too many independent surveys",
  "journalism workshop",
  "Before collecting evidence, name a result that would change your mind. It makes a search for counterexamples more deliberate.",
  "https://dictionary.apa.org/confirmation-bias",
  [
   "Which step would help a researcher counter confirmation bias?",
   "Look for observations that challenge the prediction",
   "Omit every unexpected result",
   "Interview only supporters"
  ]
 ],
 [
  "Two headlines, one number",
  "APA Dictionary",
  "Framing",
  "presenting information in a way that influences interpretation",
  "One headline says that 90 of 100 projects succeeded. Another reports that 10 of those 100 failed. Every project either succeeded or failed, so the two headlines describe the same results with different emphasis.",
  "What changes between the headlines?",
  "The emphasis on success or failure",
  "The number of projects evaluated",
  "The underlying success rate",
  "The definition of a project",
  "headline writing workshop",
  "Rewrite a percentage using its complement. Comparing “95% on time” with “5% late” can reveal how a writer directs attention.",
  "https://dictionary.apa.org/framing",
  [
   "Which statement is equivalent to 75% passing when outcomes are pass or fail?",
   "25% failed",
   "75% failed",
   "25% passed"
  ]
 ],
 [
  "A staircase of water",
  "Panama Canal Authority",
  "Canal lock",
  "a chamber that changes water level to raise or lower vessels",
  "The Panama Canal connects the Atlantic and Pacific through a route that includes an elevated lake. Locks change the water level in chambers so ships can rise to lake level and descend again.",
  "Why are locks needed on this route?",
  "Parts of the crossing lie at different elevations",
  "They convert the ships into trains",
  "The canal runs entirely at sea level",
  "They change which ocean a ship comes from",
  "canal engineering exhibit",
  "A ship floats as water rises beneath it. The route’s geography makes water management part of transportation planning.",
  "https://pancanal.com/wp-content/uploads/2025/12/01RFI-%E2%80%93-Reservaciones-Final-para-TDD-AI-VersionFinal22DIC2025.docx-1.pdf#page=6",
  [
   "What moves a floating ship upward inside a lock?",
   "Rising water in a chamber",
   "A change in the ship’s destination",
   "An increase in its cargo"
  ]
 ],
 [
  "Where does rain go?",
  "USGS",
  "Watershed",
  "land from which water drains toward a common outlet",
  "Two neighboring streets sit on opposite sides of a ridge. Rain from one flows into a creek to the east, while runoff from the other flows west to a different river.",
  "What can place nearby streets in different drainage basins?",
  "A ridge directs runoff toward separate outlets",
  "The streets have different names",
  "The same rainfall reaches both streets",
  "Roads always follow river channels",
  "watershed survey",
  "A watershed boundary can cross political borders. A downstream community may depend on decisions made far upstream.",
  "https://www.usgs.gov/water-science-school/science/watersheds-and-drainage-basins",
  [
   "What defines a watershed’s extent?",
   "The area draining to a shared outlet",
   "A political boundary by definition",
   "Only land inside a river channel"
  ]
 ],
 [
  "Does the conclusion follow?",
  "Stanford Encyclopedia of Philosophy",
  "Deductive validity",
  "the impossibility of true premises leading to a false conclusion",
  "Suppose every object in a cabinet is made of glass and a bowl is inside the cabinet. If both statements hold, the bowl must be glass. Whether a real cabinet meets those conditions is a separate question.",
  "What does the example establish?",
  "The conclusion follows if both premises are true",
  "All real bowls are made of glass",
  "A valid argument guarantees true premises",
  "Every glass object is inside the cabinet",
  "logic tournament",
  "Test an argument by looking for a counterexample with true premises and a false conclusion. A sound argument also needs true premises.",
  "https://plato.stanford.edu/entries/logical-consequence/",
  [
   "What disproves deductive validity?",
   "A possible case with true premises and a false conclusion",
   "A conclusion that seems surprising",
   "An example with false premises"
  ]
 ],
 [
  "Designing a fair rule",
  "Stanford Encyclopedia of Philosophy",
  "Veil of ignorance",
  "a thought experiment that withholds knowledge of one’s own social position",
  "In John Rawls’s thought experiment, people choose principles without knowing their personal circumstances in society. Someone choosing a school funding rule this way could not count on living in a wealthy district.",
  "What is the purpose of hiding personal circumstances?",
  "Reduce the ability to favor one’s own position",
  "Guarantee an identical choice by everyone",
  "Reveal the chooser’s future income",
  "Remove all knowledge of how societies work",
  "ethics debate",
  "Try designing a bus schedule without knowing whether you live near the first or last stop. The exercise changes what costs you have a reason to consider.",
  "https://plato.stanford.edu/entries/rawls/",
  [
   "Which choice follows Rawls’s thought experiment?",
   "Choose rules without knowing your future status",
   "Choose only after learning your income",
   "Ask only the wealthiest group"
  ]
 ],
 [
  "Harlem across the arts",
  "Library of Congress",
  "Renaissance",
  "a flourishing or renewal of artistic and intellectual activity",
  "Accounts of the Harlem Renaissance often feature poetry. Library collections from the 1920s and 1930s also preserve music and visual art that document Black creative life across several media.",
  "What would broaden a poetry-only exhibit?",
  "Including period recordings and visual works",
  "Removing all historical context",
  "Limiting the display to one poem",
  "Adding only later copies of the same poem",
  "Harlem arts festival",
  "Pair a poem and an image from the same period. Look for a common concern, then ask what rhythm can convey that color cannot.",
  "https://guides.loc.gov/harlem-renaissance",
  [
   "Which set best represents the range of the Harlem Renaissance?",
   "Poems, visual art and music",
   "Only legal codes",
   "Only twentieth-century maps"
  ]
 ],
 [
  "One color at a time",
  "The Met",
  "Registration",
  "alignment of successive printed layers",
  "In Japanese multicolor woodblock printing, artists could use separate blocks for different colors. Each impression had to line up with the last so the colored areas would meet the intended outlines.",
  "What new challenge came with multiple blocks?",
  "Aligning each color with earlier impressions",
  "Eliminating all use of paper",
  "Carving every color into a single stroke",
  "Preventing any ink from reaching the paper",
  "printmaking studio",
  "A small shift in one layer can move a printed color outside its outline. That visible offset is a clue about the process used to make the image.",
  "https://www.metmuseum.org/art/collection/search/55751",
  [
   "A blue area prints just outside its outline. What should a printer check?",
   "Registration of the blocks",
   "Price of the paper",
   "Number of prints sold"
  ]
 ],
 [
  "Beyond the loan payment",
  "CFPB",
  "Escrow",
  "a third-party arrangement holding funds for specified payments",
  "A homeowner’s loan payment covers principal and interest. A lender may also collect money for taxes and insurance in an escrow account, so a monthly bill can rise even when the loan’s principal-and-interest payment stays fixed.",
  "What could explain the increase?",
  "Higher property taxes collected through escrow",
  "A drop in all insurance premiums alone",
  "A lower tax bill alone",
  "An unchanged total bill",
  "housing budget workshop",
  "In a sample budget, $1,400 for principal and interest plus $300 for taxes and insurance means $1,700 leaves the household each month.",
  "https://www.consumerfinance.gov/ask-cfpb/on-a-mortgage-whats-the-difference-between-my-principal-and-interest-payment-and-my-total-monthly-payment-en-1941/",
  [
   "What can change a mortgage bill even when principal and interest stay fixed?",
   "Taxes collected through escrow",
   "The color of the building alone",
   "The original signing date alone"
  ]
 ],
 [
  "A smaller package",
  "FTC",
  "Unit price",
  "the price for a standard amount of a product",
  "A cereal box shrinks from 16 ounces to 12 ounces while its price stays at $4. A shopper who compares only the shelf price sees no change, but the cost of each ounce rises.",
  "Which comparison reveals the change most directly?",
  "Four dollars divided by each package weight",
  "The color of each package",
  "The number of letters in the brand",
  "The shelf price without package size",
  "consumer math fair",
  "The weight fell 25%, yet the unit price rose by one third. Those percentages use different starting quantities.",
  "https://consumer.ftc.gov/consumer-alerts/2024/10/case-shrinking-packaging",
  [
   "Which costs less per ounce?",
   "$3 for 15 oz",
   "$4 for 16 oz",
   "$3 for 12 oz"
  ]
 ],
 [
  "A year for tourism",
  "UN General Assembly",
  "Resilience",
  "capacity to recover or adapt after disruption",
  "In 2024 the UN General Assembly designated 2027 as the International Year of Sustainable and Resilient Tourism. A designation can focus attention on a goal, but assessing changes in destinations requires observations over time.",
  "What would help evaluate progress beyond the announcement?",
  "Comparable measures from before and after local projects",
  "Only the number of words in the resolution",
  "The font chosen for a campaign poster",
  "Only the year the title was adopted",
  "sustainable tourism forum",
  "Compare visitor spending with costs such as water use. A town could gain revenue and still face pressure on its resources. Neither figure alone captures every effect.",
  "https://mandates.un.org/mandate/A/RES/78/260",
  [
   "Which year did the UN designate for sustainable and resilient tourism in its 2024 resolution?",
   "2027",
   "2024",
   "2023"
  ]
 ],
 [
  "A wider view of space",
  "NASA",
  "Resolution",
  "the ability to distinguish fine detail in an image",
  "In December 2026 NASA released seven images from the Nancy Grace Roman Space Telescope. The images show that the telescope can survey wide areas while preserving fine detail, giving researchers many objects to compare in one field.",
  "What combination makes the images valuable for surveys?",
  "Broad coverage with detailed views",
  "One isolated point with no surroundings",
  "No visible detail across a broad field",
  "A measurement of time without images",
  "Roman telescope exhibit",
  "Field of view tells you how much sky fits in a frame. Resolution describes how well nearby details can be distinguished inside it. Those are different properties.",
  "https://science.nasa.gov/mission/roman-space-telescope/first-images/",
  [
   "Which property tells whether nearby objects appear as separate details?",
   "Resolution",
   "Release date",
   "Number of images released"
  ]
 ]
].map(([title,source,term,def,text,ask,yes,no1,no2,no3,project,insight,url,check],i)=>({title,source,term,def,text,ask,yes,no1,no2,no3,project,insight,url,check,i,cat:i>=28?3:Math.floor(i/2)}));
export const cats=['Financial literacy','Economics','World history','Current events','Power of language','Famous figures','Science','Government','Technology','Psychology','Geography','Philosophy','Culture','Everyday math'];
export const QUESTIONS=[];
function add(i,d,k,level,stem,right,bad,simple,hint,why){
 const options=[...bad].map(String),id='L'+i+'-'+d+'-'+QUESTIONS.length;
 let h=17;for(let x of stem+id)h=(Math.imul(h,31)+x.charCodeAt(0))>>>0;
 if(h%2)options.reverse();const answer=(h>>>9)%4;options.splice(answer,0,String(right));
 if(new Set(options).size!==4)throw Error('Duplicate choices '+stem+options);
 QUESTIONS.push({id,i,d,skill:DOMAINS.find(v=>v.id===d).skills[k],diff:['easy','medium','hard'][level],stem,options,answer,simple,hint,explain:simple+' '+why});
}
const vocab=[
['qualify','limit','earn','enroll','measure','The editor wants to ____ the claim by specifying exactly when it holds.'],
['corroborate','support','obscure','withdraw','invent','An independent record that agrees with the report would ____ its account.'],
['scrutinize','examine closely','summarize briefly','ignore entirely','publish immediately','Before relying on the account, the editor will ____ it, checking every detail against the source.'],
['tentative','provisional','absolute','irrelevant','routine','Because more evidence may change it, the team calls its conclusion ____.'],
['distill','condense','challenge','conceal','lengthen','With space for only a caption, an editor must ____ a lengthy account into its essential points.'],
['reconcile','bring into agreement','read aloud','set aside','keep confidential','The writers try to ____ two seemingly conflicting accounts by finding an explanation that fits both.'],
['substantiate','back up','replace','downplay','illustrate artistically','The journal asks the author to ____ the claim by supplying verifiable records.'],
['salient','most relevant','least familiar','most doubtful','least expensive','To keep readers focused on the question, the author highlights only the most ____ details.'],
['disseminate','circulate','restrict','refute','reconsider','To reach readers across the country, the students plan to ____ their report through partner newspapers.'],
['nuanced','sensitive to subtle differences','completely unsupported','organized by date','restricted to one example','The essay recognizes small but important distinctions that the headline overlooks. It offers a more ____ account.']
];
for(const l of lessons){
 const {i,project:p,text:t,ask,yes,no1,no2,no3}=l, [v,syn,b,c,d,sent]=vocab[i%10], [a,...rest]=t.split(/(?<=\.) /),z=rest.join(' ');
 let make=(...x)=>add(i,...x);
 make('info',i%2?3:0,i%3,t+'\n'+ask,yes,[no1,no2,no3],yes+'.','Look for a claim that fits every stated condition.','The key evidence is in this line. “'+z+'” The other choices change the scope, the relationship or the stated facts.');
 make('craft',0,i%3===0?0:1,'A student writes about the '+p+'. '+sent+'\nWhich choice completes the text most logically and precisely?',v,[b,c,d],'“'+v+'” means “'+syn+'.”','Predict a meaning from the purpose of the sentence before reading the choices.',sent.replace('____',v)+' The other choices either change the task or do not fit this context.');
 if (i%3===0) make('craft',1,2,t+'\nAn editor proposes adding the sentence “'+no1+'.” How would that change affect the account?','It would introduce a claim the evidence does not establish.',['It would restate the central finding more precisely.','It would define a technical term used earlier.','It would supply independent evidence for the conclusion.'],'The account supports this idea instead — '+yes+'.','Test the proposed sentence against the details.','The text gives no basis for the proposed assertion. Repetition alone cannot supply evidence.');
 else if(i%3===1) make('craft',1,2,t+'\nWhich question would best guide a writer developing the central idea of this text?',ask,['How much would it cost to organize a '+p+'?','Why should the author reject the idea that '+yes.charAt(0).toLowerCase()+yes.slice(1)+'?','What evidence establishes this claim — '+no3+'?'],'The text gives this answer — '+yes+'.','Test whether the passage supplies an answer and treats it as important.','The other questions require outside evidence or reverse what the author says.');
 else make('craft',1,2,t+'\nWhich subtitle would convey the point of this passage most precisely?',yes,[no3,no2,no1],'The subtitle should capture the author’s main distinction.','Choose a subtitle that fits the entire passage.','The clearest support comes from the following detail. “'+z+'”');
 make('expression',1,i%2?1:2,'A student has taken these notes.\n• '+a+'\n• '+z+'\n• A class will host a '+p+'.\nThe student wants to answer the question “'+ask+'” Which choice best uses the notes?',yes+'.',['A class plans a '+p+'.',no2+'.',no3+'.'],'The relevant idea is “'+yes+'.”','Identify the writer’s goal. A true detail can still be irrelevant.','The event announcement is accurate but does not address the question. The other claims go beyond the notes.');
 const transitions=[
 ['The draft gives no source for the claim. ____, the editor requests a citation.','Consequently,','For example,','Similarly,','Nevertheless,','The missing source causes the editor to ask for one.'],
 ['The team expected disagreement. ____, both reviewers reached the same conclusion.','Instead,','Accordingly,','For instance,','Likewise,','The outcome reverses the expectation.'],
 ['The guide will include several kinds of evidence. ____, its opening page will reproduce an annotated record.','For example,','In contrast,','As a result,','Previously,','An annotated record is one concrete example.'],
 ['One class verified each claim against the original source. ____, the other class checked every detail against the same record.','Likewise,','Conversely,','However,','In consequence,','The two classes followed parallel methods.'],
 ['The team first reviewed the source. ____, the students drafted their final captions.','Next,','By contrast,','Specifically,','Nevertheless,','The sentences establish an order in time.']
 ][i%5];
 make('expression',0,0,'Students are planning a '+p+'. '+transitions[0]+'\nWhich transition best completes the text?',transitions[1],transitions.slice(2,5),transitions[5],'Look for a contrast, result, example, similarity or sequence.','The transition “'+transitions[1]+'” signals this relationship directly.');
 const gs=[
 ['The collection of documents for the '+p+' ____ available now.','is','are','were','have been','The singular head noun “collection” controls the verb.'],
 ['The organizers of the '+p+' ____ revising the guide right now.','are','is','has been','was','The subject “organizers” is plural, and the action is happening now.'],
 ['Each of the new displays at the '+p+' ____ a source alongside its caption.','features','feature','have featured','are featuring','“Each” takes a singular verb even when followed by a plural noun.'],
 ['Last Friday, the editors of the '+p+' ____ their final revisions before leaving for home that evening.','completed','will complete','complete','are completing','The completed action belongs to a definite past time.']
 ][i%4];
 make('grammar',1,i%2,gs[0]+'\nWhich choice follows Standard English conventions?',gs[1],gs.slice(2,5),gs[5],'Find the subject and any time clues.','Ignore the intervening phrase when checking agreement, then verify the tense against the time frame.');
 const bounds=[
 ['The '+p+' drew a large ____ the organizers added a second session.','crowd, so','crowd,','crowd so,','crowd','A comma before the coordinating conjunction “so” joins the independent clauses.'],
 ['The '+p+' needs three ____ a writer, a designer and a researcher.','volunteers:','volunteers;','volunteers, including:','volunteers','A complete clause introduces a list with a colon.'],
 ['The lead editor of the '+p+', who checked every citation, ____ the final draft.','approved','approved,','approved:','approved;','Keep the verb next to its direct object without a punctuation mark between them.'],
 ['The team reviewed the ____ however, one detail still needed checking for the '+p+'.','sources;','sources,','sources','sources and,','A semicolon separates complete clauses before the adverb “however.”']
 ][i%4];
 make('grammar',0,2,bounds[0]+'\nWhich choice follows Standard English conventions?',bounds[1],bounds.slice(2,5),bounds[5],'Find the complete clauses before choosing punctuation.','Read the sentence with the chosen boundary. '+bounds[0].replace('____',bounds[1]));
}
const objects=['deposit records','card statements','price quotes','survey responses','archival letters','trade maps','ocean observations','eclipse photographs','speeches','broadcast transcripts','flight calculations','seedlings','daylight readings','solar cells','historical documents','ballots','image comparisons','login reports','interviews','headlines','ship records','runoff samples','arguments','policy proposals','poems','prints','loan statements','product labels','visitor surveys','sky images'];
for(const l of lessons){
 let {i,project:p}=l,o=objects[i],x=i+4,r=3+i%7,f=24+3*i,y=x+r,N=x*r+f,K=2*x+r;
 const A='algebra',B='advanced',D='data',G='geometry';
 let n=0;
 function m(dom,k,level,stem,ans,step,method,more,bad){
 const delta=1+i%4, other=bad||[+ans+delta,+ans-delta,+ans+2*delta+1];
 add(i,dom,k,level,stem,ans,other,step,method,more);n++}
 m(A,0,0,'A '+p+' costs $'+f+' to set up and $'+r+' per participant. If the total is $'+N+', how many people participate?',x,'Subtract $'+f+' and divide the remaining $'+(r*x)+' by '+r+'.','Separate the fixed and per-person costs.','Solve '+f+' + '+r+'n = '+N+'. Check by substituting '+x+' for n.');
 m(A,1,1,'After '+r+' hours a team has reviewed '+(f+2*r)+' '+o+'. After '+(r+4)+' hours it has reviewed '+(f+2*r+8)+'. If its total is linear in hours, how many had it reviewed at hour zero?',f,'The team reviews 8 items in 4 hours. Subtract '+2*r+' from '+(f+2*r+0)+'.','Find the rate, then work backward.','In y = 2t + b, the intercept is the starting inventory, so b = '+f+'.');
 m(A,2,1,'For a '+p+', small booths cost $'+r+' each and large booths cost $'+(r+5)+' each. Which equation represents a budget of exactly $'+(r*x+(r+5)*y)+' spent on s small and b large booths?',r+'s + '+(r+5)+'b = '+(r*x+(r+5)*y),'Multiply each price by its own number of booths.','Track the units of each term.','Adding the two dollar amounts gives total spending.',[(r+5)+'s + '+r+'b = '+(r*x+(r+5)*y),'s + b = '+(r*x+(r+5)*y),r+'s − '+(r+5)+'b = '+(r*x+(r+5)*y)]);
 m(A,3,2,'A team sorts '+K+' folders of '+o+'. Thin folders have '+r+' pages each and thick ones have '+(r+3)+'. Together they contain '+(K*r+3*y)+' pages. How many folders are thick?',y,'If all were thin there would be '+K*r+' pages. Divide the extra '+3*y+' pages by 3.','Start with the total if all folders were thin.','Substitute thin = '+K+' − thick into the page equation. The remaining term is 3 times the thick count.');
 m(A,4,1,'A '+p+' has $'+(N+r-1)+' for a $'+f+' permit and tables at $'+r+' each. What is the greatest number of whole tables it can rent?',x,'After the permit, $'+(N+r-1-f)+' remains. That buys '+x+' tables.','Round down when a budget cannot be exceeded.','The constraint is '+r+'t + '+f+' ≤ '+(N+r-1)+'. One more table would exceed the limit by $1.');
 m(A,1,0,'The model R(t) = '+f+' + '+r+'t counts '+o+' processed by a team t hours after noon. What does '+r+' represent?','Items processed per hour','Each additional hour adds '+r+' items.','Consider what changes when t increases by 1.','The slope measures change per unit of time. The constant '+f+' is the starting count.',['Items processed before noon','Total hours worked','Items remaining at the end']);
 m(A,3,2,'For a '+p+', one printer charges $'+f+' plus $'+(r+2)+' per poster. Another charges $'+(f+2*x)+' plus $'+r+' per poster. For how many posters do their totals match?',x,'The second company charges $'+2*x+' more upfront but saves $2 per poster. Divide the gap by 2.','Set the two cost functions equal.','Subtract the shared fixed portion and the common unit rate from both sides. This leaves 2n = '+2*x+'.');
 m(B,0,1,'A square display at a '+p+' has side length (s + '+r+') meters. Which expression gives its area in square meters?','s² + '+2*r+'s + '+r*r,'The two cross products each equal '+r+'s. Add both when expanding.','Multiply the side by itself.','Distribute both factors in (s + '+r+')(s + '+r+').',['s² + '+r*r,'s² + '+r+'s + '+r*r,'2s + '+2*r]);
 m(B,1,1,'A rectangular poster at a '+p+' is '+r+' inches longer than it is wide. Its area is '+x*y+' square inches. What is its width in inches?',x,x+' × '+y+' = '+x*y+', and the sides differ by '+r+'.','Look for factors of the area with the given difference.','The equation w² + '+r+'w − '+x*y+' = 0 factors into (w − '+x+')(w + '+y+') = 0. Reject the negative length.');
 m(B,2,2,'Daily attendance at a '+p+' is modeled by A(t) = −t² + '+2*x+'t + '+f+', where 0 ≤ t ≤ '+2*x+'. What is the maximum modeled attendance?',x*x+f,'The peak occurs at t = '+x+'. Substituting gives '+(x*x+f)+'.','Find the vertex of the downward-opening parabola.','Complete the square to get A(t) = −(t − '+x+')² + '+(x*x+f)+'.');
 m(B,2,0,'A digital collection starts with '+f+' '+o+' and doubles every month for three months. How many items are in the collection at the end?',8*f,'Multiply '+f+' by 2 three times.','Start at month zero.','Three doublings give a multiplier of 2³ = 8.',[2*f,3*f,6*f]);
 m(B,2,1,'A '+p+' receives a grant of $'+f*100+'. The remaining balance decreases by '+r+'% each month. Which model gives dollars left after t months?','$'+f*100+'(0.'+(100-r)+')ᵗ','Each month '+(100-r)+'% of the previous balance remains.','Subtract the rate from 100%.','Repeated multiplication gives exponential decay. A linear subtraction would use the same dollar change each month.',['$'+f*100+'(1.0'+r+')ᵗ','$'+f*100+'(0.0'+r+')ᵗ','$'+f*100+' − '+r+'t']);
 m(B,1,2,'Students distribute '+x*y+' '+o+' equally among n groups. Each group receives n + '+r+' items. What is n?',x,'The group count times the group size is '+x*y+'. The positive pair is '+x+' and '+y+'.','Write n(n + '+r+') as a total.','Factoring n² + '+r+'n − '+x*y+' gives roots '+x+' and −'+y+'. A group count must be positive.');
 m(B,0,2,'A computer indexes '+o+' at a rate of 2ⁿ items per second for 2^(n + '+r+') seconds. The total is 2^'+(2*x+r)+' items. What is n?',x,'Add the two exponents and solve 2n + '+r+' = '+(2*x+r)+'.','Multiplying powers of the same base adds exponents.','After subtracting '+r+', divide '+2*x+' by two. Here ^ means raised to a power.');
 m(D,0,0,'A team reviews '+r*x+' '+o+' in '+r+' hours at a constant pace. How many can it review in '+(r+2)+' hours?',x*(r+2),'The rate is '+x+' per hour. Multiply by '+(r+2)+'.','Find the hourly rate.','Use total items ÷ elapsed hours, then scale to the new duration.');
 m(D,1,1,'The budget for a '+p+' rose from $'+f*10+' to $'+f*12+'. What was the percent increase?',20,'Divide the $'+2*f+' change by the original $'+10*f+'.','Which amount is the starting value?','The ratio is 0.20. Multiplying by 100 gives 20 percent.',[12,25,120]);
 m(D,2,1,'Over five days a team sorted an average of '+y+' '+o+' per day. Its first four counts were '+[y-3,y+1,y-2,y+2].join(', ')+'. How many did it sort on day five?',y+2,'The five days total '+5*y+'. Subtract the first four days’ total of '+(4*y-2)+'.','Multiply the mean by the number of days.','The first four days fall two short of four times the average. The last day must make up both items.');
 m(D,3,2,'A model predicts '+o+' reviewed after h hours using P = '+r+'h + '+f+'. At h = '+x+' the observed count is '+(N-r)+'. What is the residual, defined as observed minus predicted?',-r,'The predicted count is '+N+'. Subtract it from '+(N-r)+'.','Keep the subtraction in the stated order.','A negative residual means fewer items were reviewed than the model predicted.',[r,N,N-r]);
 m(D,4,2,'Of '+(4*x)+' '+o+', '+(3*x)+' are marked for review. Of those marked, '+x+' need a correction. One marked item is selected at random. What is the probability it needs a correction?','1/3','Only the '+3*x+' marked items form the sample space. Divide '+x+' by '+3*x+'.','Focus on the group that can be selected.','Using the full collection as the denominator gives a different probability.',['1/4','3/4','2/3']);
 m(D,5,1,'At a '+p+', '+r*10+'% of a random sample of '+f*10+' visitors preferred a guided tour. Assuming the sample represents all '+100*x+' visitors, how many would be expected to prefer a tour?',10*r*x,'Apply '+10*r+'% to the entire group of '+100*x+'.','The survey rate estimates the population proportion.','Multiply '+100*x+' by 0.'+r+'. The result estimates the number who would prefer a tour.');
 m(G,0,0,'A '+p+' uses a rectangular room measuring '+x+' by '+y+' meters. How many square meters does the floor cover?',x*y,'Multiply '+x+' by '+y+'.','Area counts unit squares.','The sum of the dimensions would measure length, while their product measures area.');
 m(G,0,1,'A storage crate for a '+p+' is '+x+' cm wide, '+y+' cm long and '+r+' cm tall. What is its volume in cubic centimeters?',x*y*r,'Multiply the base area '+x*y+' by height '+r+'.','A rectangular prism has layers of the same area.','V = length × width × height. The result is in cubic units.');
 m(G,1,1,'A triangular sign for a '+p+' has interior angles of '+(30+x)+'° and '+(60-r)+'°. What is the third angle in degrees?',90-x+r,'Subtract the two given angles from 180°.','The interior angles of a triangle sum to 180°.','The known angles total '+(90+x-r)+'°, leaving '+(90-x+r)+'°.');
 m(G,2,1,'At a '+p+', a cable runs from the top of a vertical pole '+3*x+' feet tall to an anchor '+4*x+' feet from its base on level ground. How long is the taut cable in feet?',5*x,'The pole and ground form the legs of a 3–4–5 triangle scaled by '+x+'.','The cable is the hypotenuse.','Compute √('+3*x+'² + '+4*x+'²).',[x,7*x,4*x]);
 m(G,2,2,'A ramp at a '+p+' climbs '+x+' cm over '+(12*x)+' cm of horizontal distance. What is the tangent of its angle with the ground?','1/12','Divide the rise by the horizontal run.','Tangent uses opposite and adjacent legs.','The ratio '+x+'/'+12*x+' simplifies to 1/12. The ramp surface itself is the hypotenuse.',['12','1/13','12/13']);
 m(G,3,1,'A circular sign for a '+p+' has diameter '+2*x+' inches. Its area is kπ square inches. What is k?',x*x,'Halve the diameter and square the radius.','The area formula uses the radius.','A = πr² = π × '+x+'². Only the coefficient is requested.');
 m(G,3,2,'On a '+p+' site plan, the circle (x − '+r+')² + (y + '+x+')² = '+y*y+' marks a boundary. What is the greatest x-coordinate on this boundary?',y+r,'The center has x-coordinate '+r+' and the radius is '+y+'. Add them.','Use the rightmost point of the circle.','Set the vertical displacement to zero. Then x − '+r+' can be at most '+y+'.');
 const records=[x,x+1,x+2,x+3,x+y];
 m(D,2,0,'Five groups collect these counts of '+o+' in one day.\n'+[records[4],x,x+3,x+2,x+1].join('   •   ')+'\nWhat is the median?',x+2,'Sort the values. The middle value is '+(x+2)+'.','Order the counts before choosing the middle.','The sorted list is '+records.join(', ')+'. The largest count changes the mean more readily than the median.');
}

const challenges=[
 [
  "advanced2",
  "1",
  "A student deposits $1,000 at 8% annual interest, compounded once a year. With no deposits or withdrawals afterward, which expression gives the balance after 10 years?",
  "1,000(1.08)¹⁰",
  "1,000(1 + 0.08 × 10)",
  "1,000(0.08)¹⁰",
  "1,000 + 0.08(10)",
  "Write the fraction of the balance kept each year, including the original dollar.",
  "Each dollar becomes $1.08 after one year. Apply the factor ten times.",
  "The simple-interest model adds $80 each year. The compound model earns interest on earlier gains and reaches about $2,158.92."
 ],
 [
  "algebra0",
  "0",
  "A card statement shows $620 owed. A customer has paid $175 toward that statement. How many more dollars would pay the full statement balance?",
  "445",
  "175",
  "620",
  "795",
  "Find the unpaid amount.",
  "Subtract the payment from the balance.",
  "175 + x = 620. The $445 difference is distinct from any minimum payment."
 ],
 [
  "data1",
  "2",
  "A city price index rises 10% one year and falls 10% the next. Compared with the starting index, what is the net change?",
  "1% decrease",
  "No change",
  "1% increase",
  "20% decrease",
  "Test a starting value of 100.",
  "100 rises to 110 and then falls to 99.",
  "The second 10% uses a larger base. The product of 1.10 and 0.90 is 0.99."
 ],
 [
  "data1",
  "1",
  "In a model city, 760 residents work, 40 are unemployed and 200 are outside the labor force. The unemployment rate is the unemployed share of the labor force, which includes employed and unemployed residents. What is the rate as a percent?",
  "5",
  "4",
  "20",
  "25",
  "Exclude those outside the labor force.",
  "Divide 40 by 800, then multiply by 100.",
  "Using 1,000 as the denominator would give the share of all residents instead."
 ],
 [
  "info1",
  "1",
  "A historian argues that the Emancipation Proclamation had geographic limits. Which finding would most directly support that argument?",
  "The order listed areas exempt from its terms.",
  "The order was signed on January 1, 1863.",
  "Newspapers printed the order.",
  "The president used ink to sign it.",
  "Look for evidence about place.",
  "Listed exemptions identify places the order excluded.",
  "The date and publication details could all be true without establishing geographic limits."
 ],
 [
  "craft2",
  "2",
  "Text 1 • Counts of silk shipments best measure the Silk Roads’ significance because they record goods exchanged.\\nText 2 • A translated story might survive long after a shipment disappeared. A trade ledger alone misses such exchanges.\\nHow would the second writer most likely respond to the first?",
  "Shipment counts capture only part of the network’s impact.",
  "Silk never traveled on these routes.",
  "Every story was recorded in a trade ledger.",
  "Trade records are always fictional.",
  "Separate commercial evidence from cultural evidence.",
  "The second writer identifies a limit of trade ledgers.",
  "A translated story is offered as evidence of an exchange that shipment counts would omit."
 ],
 [
  "info1",
  "2",
  "An ocean treaty entered into force in January 2026. A columnist claims this alone proves that marine biodiversity has improved. Which evidence would best test that claim?",
  "Comparable species surveys before and after implementation, including control areas",
  "A list of signatories arranged alphabetically",
  "A copy of the treaty’s title",
  "A photograph of the signing room",
  "Match the evidence to the outcome being claimed.",
  "Species surveys directly measure the biological outcome.",
  "Comparison areas also help account for other changes affecting the ocean."
 ],
 [
  "geometry3",
  "1",
  "A model of the Moon’s shadow uses a circular disk of radius 40 mm. A second model doubles the radius. By what factor does the area increase?",
  "4",
  "2",
  "8",
  "16",
  "Area depends on the square of radius.",
  "The ratio is 80² ÷ 40² = 4.",
  "The π factors cancel. Doubling length quadruples area."
 ],
 [
  "craft1",
  "1",
  "“Let the buses run. Let the libraries open. Let the courts fill with players.” What is the main effect of the repeated opening?",
  "It connects three proposals in a rhythmic appeal.",
  "It creates a chronology of past events.",
  "It proves each service costs the same.",
  "It introduces a competing view.",
  "Read the lines aloud.",
  "The repeated “Let” makes several requests sound like one appeal.",
  "The speaker uses anaphora to build momentum. The language conveys urgency without establishing any cost estimate."
 ],
 [
  "data5",
  "2",
  "A radio campaign surveys only people who called in to praise a broadcast. What is the strongest reason to question a claim that 95% of all listeners liked it?",
  "The selection method favors enthusiastic listeners.",
  "A percentage can never describe an opinion.",
  "A larger number of callers would remove the selection bias.",
  "Only opponents were surveyed.",
  "Who had a chance to be counted?",
  "Praise callers systematically exclude many possible critics.",
  "A large sample can still be biased if selection depends on the opinion being measured."
 ],
 [
  "advanced2",
  "2",
  "A simplified flight simulation uses h(t) = −5t² + 40t + 12 meters. At what time in seconds is height greatest?",
  "4",
  "8",
  "12",
  "92",
  "The vertex time is −b divided by 2a.",
  "−40 ÷ (−10) gives 4 seconds.",
  "The height at that instant is 92 meters. The question asks for time, so 92 has the wrong units."
 ],
 [
  "data1",
  "1",
  "A community plants 800 trees. After a year, 85% survive. How many additional trees would have needed to survive to reach 90% of the original planting?",
  "40",
  "5",
  "80",
  "120",
  "Compare the two target counts.",
  "Five percentage points of 800 is 40.",
  "720 trees would meet the goal. The actual count was 680."
 ],
 [
  "data0",
  "0",
  "A class records 14 hours of daylight at one site and 10 hours at another on the same day. What is the ratio of the longer duration to the shorter in simplest terms?",
  "7 to 5",
  "5 to 7",
  "4 to 1",
  "14 to 24",
  "Keep the longer duration first.",
  "Divide both counts by two.",
  "The four-hour difference answers a subtraction question, while a ratio compares multiplicatively."
 ],
 [
  "algebra1",
  "1",
  "A building uses 45 kWh daily. Each solar panel supplies an average of 1.5 kWh per day. Which function models daily energy still needed from the grid for n panels, where 0 ≤ n ≤ 30?",
  "45 − 1.5n",
  "45n − 1.5",
  "45 + 1.5n",
  "1.5 − 45n",
  "Test the case with zero panels.",
  "Start at 45 and subtract each panel’s contribution.",
  "At 30 panels the model reaches zero. The restricted domain prevents negative grid demand."
 ],
 [
  "algebra0",
  "0",
  "A proposed amendment was introduced in 1789 and ratified in 1992. What is the difference between those calendar years?",
  "203",
  "193",
  "213",
  "303",
  "Subtract the earlier year.",
  "1992 − 1789 = 203.",
  "The difference in year labels need not equal the count of complete anniversaries."
 ],
 [
  "algebra4",
  "2",
  "In a model assembly, passage requires at least two thirds of the 125 members voting yes or no. What is the minimum whole number of yes votes needed?",
  "84",
  "83",
  "82",
  "63",
  "A fractional vote cannot be cast.",
  "Two thirds of 125 is 83⅓. Round upward.",
  "With only 83 votes the share falls short of the threshold."
 ],
 [
  "data4",
  "2",
  "A model compares 200 pairs of photos. Of 160 pairs showing different people, 8 are labeled matches. Among pairs of different people, what percent are incorrectly labeled matches?",
  "5",
  "4",
  "8",
  "20",
  "Restrict the denominator to different-person pairs.",
  "8 ÷ 160 = 0.05.",
  "Dividing by 200 would include the same-person pairs in the denominator."
 ],
 [
  "data1",
  "0",
  "At a school, 360 of 450 accounts have enabled a second authentication factor. What percent still lack it?",
  "20",
  "80",
  "90",
  "25",
  "Count the remaining accounts first.",
  "90 of 450 accounts lack the second factor.",
  "The enabled share is 80%, leaving a complement of 20%."
 ],
 [
  "craft2",
  "2",
  "Text 1 • I interviewed every neighbor who signed my petition, so my results speak for the block.\\nText 2 • An interviewer should also include residents who declined to sign.\\nWhich concern motivates the second writer?",
  "The sample may omit people who disagree.",
  "The petition has too few words.",
  "A complete count of signers is impossible.",
  "The block must agree unanimously.",
  "Compare the groups the writers would include.",
  "A survey of signers can miss opposing views.",
  "The second writer questions how well the sample represents the larger population."
 ],
 [
  "expression1",
  "1",
  "Notes • 64 of 80 applications were approved. • The remaining 16 were declined.\\nWhich sentence emphasizes the approval rate without changing the facts?",
  "Four in five applicants received approval.",
  "Four in five applicants were declined.",
  "Exactly 64 percent won approval.",
  "Approval was guaranteed.",
  "Convert the count into a fraction.",
  "64/80 reduces to 4/5.",
  "Choosing the positive framing still requires an accurate denominator."
 ],
 [
  "algebra1",
  "0",
  "A model ship rises at 0.4 meters per minute in a lock. At that constant rate, how many minutes will a rise of 8 meters take?",
  "20",
  "3.2",
  "8.4",
  "32",
  "Divide height by the rate.",
  "8 ÷ 0.4 = 20.",
  "The meter units cancel, leaving minutes."
 ],
 [
  "geometry0",
  "2",
  "A flat 2,000 m² roof receives 3 cm of rain. If 80% runs into a tank, how many cubic meters reach it?",
  "48",
  "60",
  "480",
  "4800",
  "Convert the depth to meters first.",
  "Multiply 2,000 by 0.03 and then by 0.80.",
  "The roof receives 60 cubic meters. Twelve cubic meters do not reach the tank."
 ],
 [
  "info3",
  "2",
  "All submitted essays received feedback. Jules received feedback. Which extra fact would show why it is unsafe to conclude that Jules submitted an essay?",
  "Students could receive feedback on an outline alone.",
  "Every submitted essay was read twice.",
  "Jules knows how to write.",
  "The feedback was handwritten.",
  "Can the outcome have a different cause?",
  "An outline provides another route to feedback.",
  "The first sentence makes submission sufficient for receiving feedback. It does not make submission necessary."
 ],
 [
  "craft2",
  "2",
  "Text 1 • Families should design transit rules after learning which stop is theirs.\\nText 2 • Choosing before learning where they live may help families consider those farthest from the route.\\nWhat is the disagreement about?",
  "Whether knowing one’s position helps in choosing a fair rule",
  "Whether bus stops exist",
  "Whether a route has a length",
  "Whether families live in towns",
  "Compare when each writer reveals personal information.",
  "The writers give opposite advice about knowing one’s location.",
  "The second writer sees uncertainty about personal advantage as a tool for fairness."
 ],
 [
  "info2",
  "1",
  "An archive has 48 poems, 32 photographs and 20 recordings from a cultural movement. Which finding best supports the claim that most items are outside the poetry collection?",
  "Photographs and recordings total 52 of 100 items.",
  "Poems outnumber recordings.",
  "The archive includes 32 photographs.",
  "Poems form the largest single category.",
  "Combine the two nonpoetry groups.",
  "32 + 20 = 52, a majority of the collection.",
  "Being the largest single category does not mean having more than half of all items."
 ],
 [
  "geometry0",
  "1",
  "A printmaker leaves a 2 cm border on every side of a 20 cm by 30 cm sheet. How many square centimeters remain for the image?",
  "416",
  "504",
  "600",
  "184",
  "Each dimension loses two border widths.",
  "The image measures 16 by 26 cm.",
  "Subtract 4 from both dimensions before multiplying. The area removed is 184 cm²."
 ],
 [
  "algebra0",
  "1",
  "A family budgets $2,250 per month for principal, interest and escrow combined. Annual taxes are $4,800 and annual insurance is $1,200, paid evenly through escrow. How many dollars remain per month for principal and interest?",
  "1750",
  "1850",
  "2150",
  "2250",
  "Convert annual costs to monthly costs.",
  "Annual escrow costs total $6,000, or $500 per month.",
  "Subtract the monthly escrow amount from $2,250 to keep all units consistent."
 ],
 [
  "data1",
  "2",
  "A $6 package shrinks from 24 ounces to 20 ounces. By what percent does its price per ounce rise?",
  "20",
  "4",
  "16",
  "25",
  "Find the cost of one ounce before and after.",
  "Unit cost rises from $0.25 to $0.30. The $0.05 gain is 20% of $0.25.",
  "Dividing the weight change by 24 would measure the decrease in quantity instead."
 ],
 [
  "data0",
  "2",
  "A destination hosts 10% more visitors, but water use per visitor falls 10%. Assuming only visitors use this supply, what is the new total as a percent of the old total?",
  "99",
  "100",
  "90",
  "110",
  "Total use equals visitors times use per visitor.",
  "Multiply 1.10 by 0.90.",
  "A 1% decrease in total use remains because the two percentage changes act on different factors."
 ],
 [
  "advanced0",
  "1",
  "A model telescope image has 10⁴ rows and 10⁵ pixels per row. How many pixels does it contain?",
  "10⁹",
  "10²⁰",
  "10¹",
  "2 × 10⁵",
  "Multiply the two powers of ten.",
  "Add the exponents, 4 + 5 = 9.",
  "The resulting 10⁹ represents one billion pixels in this hypothetical grid."
 ]
];
challenges.forEach(([code,lev,stem,ans,b,c,d,hint,simple,why],i)=>{
 add(i,code.slice(0,-1),+code.at(-1),+lev,stem.replaceAll('\\n','\n'),ans,[b,c,d],simple,hint,why);
 QUESTIONS.at(-1).real=true;
});
// Match each flexible practice scenario to its subject. All quantities in
// project scenarios are fictional. Historical dates stay in their source notes.
for(const q of QUESTIONS){
  q.options=q.options.map(x=>x.replace(/\b([Aa]) (algorithm|eclipse|ethics|orbital)/g,'$1n $2'));
  q.stem=q.stem.replace(/\b([Aa]) (algorithm|eclipse|ethics|orbital)/g,'$1n $2');
}
