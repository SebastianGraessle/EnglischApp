/* =====================================================================
   GRAMMATIK – Klasse 5 (Englisch als 1. Fremdsprache, Gymnasium BW)
   Themen 1–6: to be, have got, Nomen & Artikel, this/that/these/those,
   Possessivbegleiter, einfaches Präsens.

   Alle Aufgaben sind selbst geschrieben (nicht aus dem Schulbuch).

   Aufgabenformate (kurz, damit man sie leicht ergänzen kann):
     ["mc", Frage, [Antworten…], Nummer der richtigen Antwort (ab 0), Erklärung]
     ["ty", Frage mit ___, [richtige Antworten…], Erklärung]
     ["or", richtiger Satz, deutscher Hinweis, Erklärung, [weitere richtige Sätze]]
   "ty" und "or" ignorieren Groß-/Kleinschreibung und den Punkt am Ende.
   ===================================================================== */
const GRAMMAR = [

{ id: "tobe", emoji: "🙋", titel: "to be – sein", teaser: "am, is, are",
  erklaerung: [
    "<b>to be</b> heißt <b>sein</b>. Es ist das wichtigste Verb im Englischen und ändert sich je nach Person.",
    "<b>Verneinung:</b> Nach dem Verb kommt <b>not</b> (Kurzform: <i>isn't, aren't</i>). Bei <i>I</i> sagt man <i>I'm not</i>.",
    "<b>Frage:</b> Das Verb springt an den Satzanfang: <i>Are you Tom?</i>",
    "<b>Kurzantwort:</b> <i>Yes, I am.</i> / <i>No, he isn't.</i> – Bei „Yes“ sagt man nie die Kurzform (nicht „Yes, I'm“)."
  ],
  tabelle: [["I", "am", "I'm"], ["you", "are", "you're"], ["he / she / it", "is", "he's / she's / it's"], ["we", "are", "we're"], ["you", "are", "you're"], ["they", "are", "they're"]],
  merksatz: "I am – you are – he, she, it is – we, you, they are.",
  beispiele: [["I'm Mia.", "Ich bin Mia."], ["He is eleven.", "Er ist elf."], ["Are you in class 5a?", "Bist du in Klasse 5a?"], ["They aren't at home.", "Sie sind nicht zu Hause."]],
  aufgaben: [
    ["mc", "I ___ in class 5a.", ["am", "is", "are"], 0, "Bei <b>I</b> heißt es immer <b>am</b>."],
    ["mc", "She ___ my best friend.", ["am", "is", "are"], 1, "Bei <b>he / she / it</b> heißt es <b>is</b>."],
    ["mc", "We ___ at school.", ["am", "is", "are"], 2, "Bei <b>we</b> heißt es <b>are</b>."],
    ["mc", "My dog ___ black.", ["is", "are", "am"], 0, "Ein Hund ist eine Einzahl (= <i>it</i>), also <b>is</b>."],
    ["mc", "The children ___ in the garden.", ["is", "are", "am"], 1, "<i>children</i> sind mehrere (= <i>they</i>), also <b>are</b>."],
    ["mc", "___ you Tom?", ["Is", "Are", "Am"], 1, "Zu <b>you</b> passt immer <b>are</b>."],
    ["mc", "Tom and Ben ___ brothers.", ["is", "are", "am"], 1, "Tom und Ben sind zwei Personen (= <i>they</i>), also <b>are</b>."],
    ["mc", "My mum ___ not at home.", ["am", "is", "are"], 1, "<i>My mum</i> ist eine Person (= <i>she</i>), also <b>is</b>."],
    ["ty", "I ___ (be) eleven years old.", ["am"], "Bei <b>I</b> heißt es <b>am</b>."],
    ["ty", "Mia and Leni ___ (be) friends.", ["are"], "Zwei Personen (= <i>they</i>) → <b>are</b>."],
    ["ty", "My mum ___ (be) a teacher.", ["is"], "Eine Person (= <i>she</i>) → <b>is</b>."],
    ["ty", "He is happy. → He ___ happy. (Verneinung)", ["isn't", "is not"], "<b>is not</b> wird oft zu <b>isn't</b> verkürzt."],
    ["ty", "You are in class 5a. → ___ you in class 5a? (Frage)", ["are"], "In der Frage steht das Verb am Satzanfang: <b>Are</b> you …?"],
    ["ty", "Are you a pupil? – Yes, I ___.", ["am"], "In der Kurzantwort mit „Yes“ sagt man <b>Yes, I am</b> – nicht „Yes, I'm“."],
    ["ty", "Is Tom your brother? – No, he ___.", ["isn't", "is not"], "Kurzantwort mit „No“: <b>No, he isn't.</b>"],
    ["or", "I am from Germany.", "Ich komme aus Deutschland.", "<b>I am</b> + Ort/Herkunft."],
    ["or", "Are you in class 5a?", "Bist du in Klasse 5a?", "Frage: Das Verb <b>are</b> steht ganz vorne."],
    ["or", "My friends are not at home.", "Meine Freunde sind nicht zu Hause.", "<b>not</b> steht nach <b>are</b>.", ["My friends aren't at home"]]
  ]
},

{ id: "havegot", emoji: "🎒", titel: "have got – haben", teaser: "have got, has got",
  erklaerung: [
    "<b>have got</b> heißt <b>haben</b> (besitzen). Bei <b>he / she / it</b> heißt es <b>has got</b>, sonst <b>have got</b>.",
    "<b>Kurzform:</b> <i>I've got, you've got, he's got</i> (das <i>'s</i> ist hier <i>has</i>, nicht <i>is</i>).",
    "<b>Verneinung:</b> <i>haven't got / hasn't got</i>. <b>Frage:</b> <i>Have you got …? Has she got …?</i>",
    "<b>Kurzantwort:</b> <i>Yes, I have.</i> / <i>No, he hasn't.</i> – „got“ lässt man in der Antwort weg."
  ],
  tabelle: [["I", "have got", "I've got"], ["you", "have got", "you've got"], ["he / she / it", "has got", "he's got"], ["we", "have got", "we've got"], ["they", "have got", "they've got"]],
  merksatz: "he, she, it → has got – alle anderen → have got.",
  beispiele: [["I've got a hamster.", "Ich habe einen Hamster."], ["She has got a red bike.", "Sie hat ein rotes Fahrrad."], ["Have you got a pen?", "Hast du einen Stift?"], ["He hasn't got a car.", "Er hat kein Auto."]],
  aufgaben: [
    ["mc", "I ___ got a hamster.", ["have", "has", "am"], 0, "Bei <b>I</b> heißt es <b>have got</b>."],
    ["mc", "My sister ___ got a bike.", ["have", "has", "is"], 1, "<i>My sister</i> = <i>she</i> → <b>has got</b>."],
    ["mc", "We ___ got two cats.", ["have", "has", "are"], 0, "Bei <b>we</b> heißt es <b>have got</b>."],
    ["mc", "They ___ got a big house.", ["have", "has", "are"], 0, "Bei <b>they</b> heißt es <b>have got</b>."],
    ["mc", "Mia ___ got blue eyes.", ["have", "has", "is"], 1, "<i>Mia</i> = <i>she</i> → <b>has got</b>."],
    ["mc", "___ you got a pen?", ["Have", "Has", "Do"], 0, "Frage mit <b>you</b>: <b>Have</b> you got …?"],
    ["mc", "___ Tom got a pet?", ["Have", "Has", "Is"], 1, "<i>Tom</i> = <i>he</i> → <b>Has</b> Tom got …?"],
    ["mc", "The dog ___ got a ball.", ["have", "has", "is"], 1, "<i>The dog</i> = <i>it</i> → <b>has got</b>."],
    ["ty", "Leni ___ (have) got a bike.", ["has"], "<i>Leni</i> = <i>she</i> → <b>has got</b>."],
    ["ty", "I have got a pet. → I ___ got a pet. (Verneinung)", ["haven't", "have not"], "Verneinung: <b>haven't got</b>."],
    ["ty", "She has got a brother. → She ___ got a brother. (Verneinung)", ["hasn't", "has not"], "Verneinung bei he/she/it: <b>hasn't got</b>."],
    ["ty", "He has got a bike. → ___ he got a bike? (Frage)", ["has"], "In der Frage steht <b>Has</b> vorne."],
    ["ty", "Have you got a dog? – Yes, I ___.", ["have"], "Kurzantwort: <b>Yes, I have.</b> (ohne „got“)"],
    ["ty", "Has Ben got a sister? – No, he ___.", ["hasn't", "has not"], "Kurzantwort: <b>No, he hasn't.</b>"],
    ["ty", "The twins ___ (have) got green bags.", ["have"], "<i>The twins</i> = <i>they</i> → <b>have got</b>."],
    ["or", "I have got a big family.", "Ich habe eine große Familie.", "Bei <b>I</b> heißt es <b>have got</b>."],
    ["or", "Has she got a pencil case?", "Hat sie ein Federmäppchen?", "Frage: <b>Has</b> steht vorne, <b>got</b> bleibt nach dem Namen/Pronomen."],
    ["or", "They haven't got a car.", "Sie haben kein Auto.", "Verneinung: <b>haven't got</b>.", ["They have not got a car"]]
  ]
},

{ id: "plural", emoji: "📦", titel: "Nomen: a/an und Mehrzahl", teaser: "a, an, Plural",
  erklaerung: [
    "<b>a oder an?</b> Vor einem Konsonanten-<i>Laut</i> steht <b>a</b> (<i>a dog, a book</i>), vor einem Vokal-<i>Laut</i> steht <b>an</b> (<i>an apple, an orange</i>).",
    "<b>Mehrzahl (Plural):</b> Meistens hängt man <b>-s</b> an: <i>dog → dogs</i>.",
    "Nach <b>s, x, ch, sh</b> kommt <b>-es</b>: <i>bus → buses, box → boxes, watch → watches</i>.",
    "<b>Konsonant + y</b> wird zu <b>-ies</b>: <i>baby → babies, family → families</i>.",
    "<b>Unregelmäßig</b> (auswendig lernen): <i>man → men, woman → women, child → children, foot → feet, tooth → teeth, mouse → mice, person → people</i>."
  ],
  tabelle: [["dog", "dogs", "-s"], ["box", "boxes", "-es"], ["baby", "babies", "y → ies"], ["child", "children", "unregelmäßig"], ["man", "men", "unregelmäßig"]],
  merksatz: "Nach s, x, ch, sh → -es. Konsonant + y → -ies. Sonst -s.",
  beispiele: [["an apple – two apples", "ein Apfel – zwei Äpfel"], ["one box – two boxes", "eine Kiste – zwei Kisten"], ["one baby – three babies", "ein Baby – drei Babys"], ["one child – five children", "ein Kind – fünf Kinder"]],
  aufgaben: [
    ["mc", "I've got ___ apple.", ["a", "an"], 1, "<i>apple</i> beginnt mit einem Vokal-Laut → <b>an</b>."],
    ["mc", "She is ___ teacher.", ["a", "an"], 0, "<i>teacher</i> beginnt mit einem Konsonanten-Laut → <b>a</b>."],
    ["mc", "This is ___ orange.", ["a", "an"], 1, "<i>orange</i> beginnt mit einem Vokal-Laut → <b>an</b>."],
    ["mc", "Mehrzahl von <i>dog</i>:", ["dogs", "doges", "dogies"], 0, "Meistens hängt man einfach <b>-s</b> an."],
    ["mc", "Mehrzahl von <i>box</i>:", ["boxs", "boxes", "boxies"], 1, "Nach <b>x</b> kommt <b>-es</b>."],
    ["mc", "Mehrzahl von <i>baby</i>:", ["babys", "babies", "babyes"], 1, "Konsonant + <b>y</b> wird zu <b>-ies</b>."],
    ["mc", "Mehrzahl von <i>child</i>:", ["childs", "childes", "children"], 2, "<i>child</i> ist unregelmäßig: <b>children</b>."],
    ["mc", "Mehrzahl von <i>watch</i>:", ["watchs", "watches", "watchies"], 1, "Nach <b>ch</b> kommt <b>-es</b>."],
    ["ty", "one man – two ___", ["men"], "unregelmäßig: <b>man → men</b>."],
    ["ty", "one family – three ___", ["families"], "Konsonant + y → <b>families</b>."],
    ["ty", "one bus – two ___", ["buses"], "Nach <b>s</b> kommt <b>-es</b>: <b>buses</b>."],
    ["ty", "one tooth – ten ___", ["teeth"], "unregelmäßig: <b>tooth → teeth</b>."],
    ["ty", "one woman – two ___", ["women"], "unregelmäßig: <b>woman → women</b>."],
    ["ty", "one mouse – two ___", ["mice"], "unregelmäßig: <b>mouse → mice</b>."],
    ["ty", "I've got ___ umbrella. (a oder an?)", ["an"], "<i>umbrella</i> beginnt mit einem Vokal-Laut → <b>an</b>."],
    ["or", "I have got two big boxes.", "Ich habe zwei große Kisten.", "Mehrzahl von <i>box</i> ist <b>boxes</b>."],
    ["or", "The children are in the garden.", "Die Kinder sind im Garten.", "<i>children</i> ist die Mehrzahl von <i>child</i> – dazu passt <b>are</b>."],
    ["or", "She has got an orange and two apples.", "Sie hat eine Orange und zwei Äpfel.", "<b>an</b> vor Vokal-Laut, Mehrzahl mit <b>-s</b>."]
  ]
},

{ id: "thisthat", emoji: "👆", titel: "this, that, these, those", teaser: "dies, das da",
  erklaerung: [
    "Mit diesen Wörtern zeigst du auf etwas. Es kommt darauf an, <b>wie viele</b> es sind und <b>wie weit weg</b>.",
    "<b>this</b> = dies (<i>eins, in der Nähe</i>). <b>these</b> = diese (<i>mehrere, in der Nähe</i>).",
    "<b>that</b> = das da (<i>eins, weiter weg</i>). <b>those</b> = die da (<i>mehrere, weiter weg</i>).",
    "<b>Fragen:</b> <i>Is this your bag? – Yes, it is.</i> / <i>Are these your shoes? – Yes, they are.</i>"
  ],
  tabelle: [["nah, eins", "this", "this book"], ["nah, mehrere", "these", "these books"], ["weit, eins", "that", "that book"], ["weit, mehrere", "those", "those books"]],
  merksatz: "this/that = eins – these/those = mehrere. this/these = nah – that/those = weit weg.",
  beispiele: [["This is my pen.", "Das hier ist mein Stift."], ["These are my friends.", "Das hier sind meine Freunde."], ["That is a big house.", "Das dort ist ein großes Haus."], ["Those are nice shoes.", "Das dort sind schöne Schuhe."]],
  aufgaben: [
    ["mc", "(Du hältst ein Buch in der Hand.) ___ is my book.", ["This", "That", "These"], 0, "Eins und in der Nähe → <b>this</b>."],
    ["mc", "(Du hältst zwei Stifte in der Hand.) ___ are my pencils.", ["This", "These", "Those"], 1, "Mehrere und in der Nähe → <b>these</b>."],
    ["mc", "(Dein Freund steht weit weg. Du zeigst auf seinen Hund.) ___ is his dog.", ["This", "That", "These"], 1, "Eins und weit weg → <b>that</b>."],
    ["mc", "(Du zeigst auf Schuhe auf der anderen Straßenseite.) ___ are nice shoes.", ["Those", "This", "That"], 0, "Mehrere und weit weg → <b>those</b>."],
    ["mc", "(Du zeigst auf deine Freunde neben dir.) ___ are my friends.", ["These", "Those", "That"], 0, "Mehrere und in der Nähe → <b>these</b>."],
    ["mc", "(Die Tasche liegt neben dir.) Is ___ your bag?", ["this", "these", "those"], 0, "Eins und in der Nähe → <b>this</b>."],
    ["mc", "(Die Schuhe stehen weit weg.) Are ___ your shoes?", ["that", "those", "this"], 1, "Mehrere und weit weg → <b>those</b>."],
    ["mc", "(Du hältst etwas in der Hand.) What's ___?", ["this", "those", "these"], 0, "Eins und in der Nähe → <b>this</b>."],
    ["ty", "(nah, eins) ___ is my pen.", ["this"], "Eins und in der Nähe → <b>this</b>."],
    ["ty", "(nah, mehrere) ___ are my books.", ["these"], "Mehrere und in der Nähe → <b>these</b>."],
    ["ty", "(weit weg, eins) ___ is a big house.", ["that"], "Eins und weit weg → <b>that</b>."],
    ["ty", "(weit weg, mehrere) ___ are my friends.", ["those"], "Mehrere und weit weg → <b>those</b>."],
    ["ty", "Tom's bag is over there. → ___ is Tom's bag.", ["that"], "„over there“ = weit weg, und es ist eine Tasche → <b>that</b>."],
    ["ty", "Are these your shoes? – Yes, ___ are.", ["they"], "Bei Mehrzahl antwortest du mit <b>they</b>."],
    ["ty", "Is this your pen? – No, ___ isn't.", ["it"], "Bei Einzahl antwortest du mit <b>it</b>."],
    ["or", "This is my sister.", "Das hier ist meine Schwester.", "Eins und in der Nähe → <b>this</b>."],
    ["or", "Are those your books?", "Sind das dort deine Bücher?", "Mehrere und weit weg → <b>those</b>, dazu passt <b>are</b>."],
    ["or", "Those boys are my friends.", "Die Jungen dort sind meine Freunde.", "<b>those</b> + Mehrzahl (<i>boys</i>) + <b>are</b>."]
  ]
},

{ id: "possessive", emoji: "👤", titel: "my, your, his, her …", teaser: "Wem gehört das?",
  erklaerung: [
    "Diese Wörter stehen <b>vor einem Nomen</b> und zeigen, <b>wem etwas gehört</b>: <i>my book, her bag</i>.",
    "Sie ändern sich <b>nie</b>: <i>my book</i> und <i>my books</i> (kein -s am Wort my).",
    "<b>his / her</b> richten sich nach dem <b>Besitzer</b>: Toms Mutter = <i>his mum</i>, Mias Vater = <i>her dad</i>.",
    "<b>Vorsicht:</b> <i>its</i> (sein/ihr, bei Tieren und Dingen) schreibt man <b>ohne Apostroph</b>. <i>it's</i> heißt „es ist“."
  ],
  tabelle: [["I", "my", "mein"], ["you", "your", "dein"], ["he", "his", "sein"], ["she", "her", "ihr"], ["it", "its", "sein / ihr"], ["we", "our", "unser"], ["they", "their", "ihr (mehrere)"]],
  merksatz: "I → my, you → your, he → his, she → her, it → its, we → our, they → their.",
  beispiele: [["This is my bag.", "Das ist meine Tasche."], ["Tom likes his school.", "Tom mag seine Schule."], ["Mia and her brother", "Mia und ihr Bruder"], ["The cat drinks its milk.", "Die Katze trinkt ihre Milch."]],
  aufgaben: [
    ["mc", "I like ___ school.", ["my", "me", "I"], 0, "Zu <b>I</b> passt <b>my</b> (mein)."],
    ["mc", "Tom has got a dog. ___ dog is black.", ["His", "Her", "Its"], 0, "Tom ist ein Junge (<i>he</i>) → <b>His</b> dog."],
    ["mc", "Mia likes ___ new bike.", ["his", "her", "my"], 1, "Mia ist ein Mädchen (<i>she</i>) → <b>her</b>."],
    ["mc", "We love ___ teacher.", ["our", "we", "their"], 0, "Zu <b>we</b> passt <b>our</b> (unser)."],
    ["mc", "The cat drinks ___ milk.", ["it's", "its", "his"], 1, "Besitz einer Katze → <b>its</b> (ohne Apostroph). <i>it's</i> heißt „es ist“."],
    ["mc", "Tom and Ben play with ___ friends.", ["their", "they", "his"], 0, "Zu <b>they</b> passt <b>their</b> (ihre)."],
    ["mc", "Is this ___ pencil, Mia? (Du fragst Mia.)", ["your", "you", "her"], 0, "Du sprichst Mia an → <b>your</b> (dein)."],
    ["mc", "Mia and I do ___ homework.", ["our", "my", "her"], 0, "Mia und ich = <i>we</i> → <b>our</b> (unsere)."],
    ["ty", "Leni has got a hamster. ___ hamster is cute. (Leni = she)", ["her"], "Leni ist ein Mädchen → <b>her</b>."],
    ["ty", "I have got a sister. ___ name is Mia.", ["my"], "Zu <b>I</b> passt <b>my</b>."],
    ["ty", "Tom is eleven. ___ sister is eight.", ["his"], "Tom ist ein Junge → <b>his</b>."],
    ["ty", "We have got a dog. ___ dog is brown.", ["our"], "Zu <b>we</b> passt <b>our</b>."],
    ["ty", "The children are in the park. ___ mum is there too.", ["their"], "Zu <b>they</b> passt <b>their</b>."],
    ["ty", "The bird is in ___ nest. (it)", ["its"], "Besitz eines Tieres → <b>its</b> (ohne Apostroph)."],
    ["ty", "Du fragst einen Freund: Is this ___ bag?", ["your"], "Du sprichst eine Person an → <b>your</b>."],
    ["or", "Mia and her brother are in the garden.", "Mia und ihr Bruder sind im Garten.", "Mia ist ein Mädchen → <b>her</b>."],
    ["or", "This is our house.", "Das ist unser Haus.", "Zu <b>we</b> passt <b>our</b>."],
    ["or", "Tom likes his new school.", "Tom mag seine neue Schule.", "Tom ist ein Junge → <b>his</b>."]
  ]
},

{ id: "present", emoji: "🕐", titel: "Einfaches Präsens", teaser: "Was ich oft tue",
  erklaerung: [
    "Mit dem <b>simple present</b> sagst du, was man <b>oft, regelmäßig oder immer</b> tut oder was immer gilt: <i>I play football every day.</i>",
    "<b>Bei he / she / it bekommt das Verb ein -s:</b> <i>I play – he plays</i>. Nach <b>s, x, ch, sh, o</b> kommt <b>-es</b> (<i>watches, goes, does</i>), Konsonant + y wird <b>-ies</b> (<i>flies</i>). <i>have</i> wird zu <i>has</i>.",
    "<b>Verneinung:</b> <b>don't</b> (I, you, we, they) oder <b>doesn't</b> (he, she, it) + <b>Grundform ohne -s</b>: <i>He doesn't play.</i>",
    "<b>Frage:</b> <b>Do</b> oder <b>Does</b> am Anfang + Grundform: <i>Does she like pizza?</i> Kurzantwort: <i>Yes, she does. / No, I don't.</i>",
    "<b>Typische Wörter:</b> <i>always, often, usually, sometimes, never, every day.</i> Sie stehen <b>vor dem Verb</b> (<i>He often plays.</i>), aber <b>nach am / is / are</b> (<i>She is always happy.</i>)."
  ],
  tabelle: [["I / you / we / they", "play", "don't play", "Do … play?"], ["he / she / it", "plays", "doesn't play", "Does … play?"]],
  merksatz: "he, she, it → Verb + s. Nach doesn't / does bleibt das Verb ohne -s.",
  beispiele: [["I play football every day.", "Ich spiele jeden Tag Fußball."], ["She watches TV in the evening.", "Sie schaut abends fern."], ["He doesn't like fish.", "Er mag keinen Fisch."], ["Do you play the guitar?", "Spielst du Gitarre?"]],
  aufgaben: [
    ["mc", "I ___ football every day.", ["play", "plays", "playing"], 0, "Bei <b>I</b> bleibt das Verb unverändert: <b>play</b>."],
    ["mc", "My brother ___ football every day.", ["play", "plays", "playing"], 1, "Bei <b>he / she / it</b> kommt ein <b>-s</b>: <b>plays</b>."],
    ["mc", "She ___ TV in the evening.", ["watch", "watches", "watchs"], 1, "Nach <b>ch</b> kommt <b>-es</b>: <b>watches</b>."],
    ["mc", "He ___ to school by bus.", ["go", "gos", "goes"], 2, "<i>go</i> bekommt bei he/she/it <b>-es</b>: <b>goes</b>."],
    ["mc", "My dad ___ coffee every morning.", ["drink", "drinks", "drinkes"], 1, "Bei he/she/it kommt ein <b>-s</b>: <b>drinks</b>."],
    ["mc", "I ___ like pizza.", ["don't", "doesn't", "not"], 0, "Bei <b>I</b> heißt die Verneinung <b>don't</b>."],
    ["mc", "She ___ like fish.", ["don't", "doesn't", "isn't"], 1, "Bei <b>he / she / it</b> heißt die Verneinung <b>doesn't</b>."],
    ["mc", "___ you play the guitar?", ["Do", "Does", "Are"], 0, "Frage mit <b>you</b>: <b>Do</b> you …?"],
    ["mc", "___ your sister like cats?", ["Do", "Does", "Is"], 1, "<i>your sister</i> = <i>she</i> → <b>Does</b> …?"],
    ["mc", "Tom ___ his homework after school.", ["do", "does", "dos"], 1, "<i>do</i> wird bei he/she/it zu <b>does</b>."],
    ["ty", "A bird ___ (fly) in the sky.", ["flies"], "Konsonant + y wird zu <b>-ies</b>: <b>flies</b>."],
    ["ty", "My cat ___ (sleep) a lot.", ["sleeps"], "Bei he/she/it kommt ein <b>-s</b>: <b>sleeps</b>."],
    ["ty", "Tom ___ (watch) TV after school.", ["watches"], "Nach <b>ch</b> kommt <b>-es</b>: <b>watches</b>."],
    ["ty", "He ___ (go) to the park on Saturdays.", ["goes"], "<i>go</i> bekommt <b>-es</b>: <b>goes</b>."],
    ["ty", "I like fish. → I ___ like fish. (Verneinung)", ["don't", "do not"], "Verneinung bei <b>I</b>: <b>don't</b>."],
    ["ty", "He plays tennis. → He ___ play tennis. (Verneinung)", ["doesn't", "does not"], "Nach <b>doesn't</b> kommt die Grundform – ohne -s: <i>doesn't play</i>."],
    ["ty", "You like pizza. → ___ you like pizza? (Frage)", ["do"], "Frage mit <b>you</b>: <b>Do</b> you …?"],
    ["ty", "She plays the piano. → ___ she play the piano? (Frage)", ["does"], "Frage mit <b>she</b>: <b>Does</b> she play …? (ohne -s)"],
    ["ty", "Does Ben like football? – Yes, he ___.", ["does"], "Kurzantwort: <b>Yes, he does.</b>"],
    ["ty", "Do you play chess? – No, I ___.", ["don't", "do not"], "Kurzantwort: <b>No, I don't.</b>"],
    ["or", "He often plays football.", "Er spielt oft Fußball.", "<b>often</b> steht vor dem Verb.", ["He plays football often"]],
    ["or", "She is always happy.", "Sie ist immer fröhlich.", "<b>always</b> steht nach <b>is</b>."],
    ["or", "Do you like English?", "Magst du Englisch?", "Frage: <b>Do</b> + you + Grundform."],
    ["or", "My sister doesn't like fish.", "Meine Schwester mag keinen Fisch.", "<b>doesn't</b> + Grundform (ohne -s).", ["My sister does not like fish"]],
    ["or", "Does your brother play football?", "Spielt dein Bruder Fußball?", "Frage: <b>Does</b> + Grundform (ohne -s)."]
  ]
}

];
