// keywords.js — Multi-Dialect WebAssembly & Transpiler Engine for 10+ Ethiopic Dialects
var GEZELANG_DIALECTS = {
  "amharic": {
    "id": 0,
    "label": "አማርኛ (Amharic - Standard)",
    "keywords": {
      "ስራ": "def",
      "ክፍለ": "class",
      "ከሆነ": "if",
      "ካልሆነ": "else",
      "ካልሆነከሆነ": "elif",
      "እስከሆነ": "while",
      "ለእያንዳንዱ": "for",
      "ውስጥ": "in",
      "መልስ": "return",
      "አሳይ": "print",
      "ጠይቅ": "input",
      "እና": "and",
      "ወይም": "or",
      "አይደለም": "not",
      "እውነት": "True",
      "ሐሰት": "False",
      "ምንም": "None",
      "አምጣ": "import",
      "ከ": "from",
      "እንደ": "as",
      "ሞክር": "try",
      "ስህተት": "except",
      "መጨረሻ": "finally",
      "ጋር": "with",
      "አቋርጥ": "break",
      "ቀጥል": "continue",
      "ለጊዜው": "pass",
      "አጭር": "lambda",
      "ርዝመት": "len",
      "ክልል": "range",
      "ዝርዝር": "list",
      "መዝገብ": "dict",
      "ጽሑፍ": "str",
      "ቁጥር": "int",
      "ትክክለኛ": "float",
      "ክፈት": "open",
      "እኔ": "self"
    }
  },
  "amharic_gojjam": {
    "id": 1,
    "label": "የጎጃም አማርኛ (Gojjami Amharic)",
    "keywords": {
      "ስራ": "def",
      "ክፍለ": "class",
      "እንደሆን": "if",
      "ባይሆን": "else",
      "ካልሆነማ": "elif",
      "እስከሆነ": "while",
      "ለእያንዳንዱ": "for",
      "ውስጥ": "in",
      "መልስ": "return",
      "አሳይ": "print",
      "ጠይቅ": "input",
      "እና": "and",
      "ወይም": "or",
      "አይደልም": "not",
      "እውነት": "True",
      "ውሸት": "False",
      "ባዶ": "None",
      "አምጣ": "import",
      "ከ": "from",
      "እንደ": "as",
      "ሞክር": "try",
      "ስህተት": "except",
      "መጨረሻ": "finally",
      "ጋራ": "with",
      "አቋርጥ": "break",
      "ቀጥል": "continue",
      "ተወው": "pass",
      "አጭር": "lambda",
      "ርዝመት": "len",
      "ክልል": "range",
      "ዝርዝር": "list",
      "መዝገብ": "dict",
      "ጽሑፍ": "str",
      "ቁጥር": "int",
      "ነጥብ": "float",
      "ክፈት": "open",
      "እኔ": "self"
    }
  },
  "amharic_gondar": {
    "id": 2,
    "label": "የጎንደር አማርኛ (Gondari Amharic)",
    "keywords": {
      "ስራ": "def",
      "ክፍለ": "class",
      "ቢሆን": "if",
      "ካልሆነ": "else",
      "ካልሆነስ": "elif",
      "እስካለ": "while",
      "ለእያንዳንዱ": "for",
      "ውስጥ": "in",
      "መልስ": "return",
      "አሰማ": "print",
      "ጠይቅ": "input",
      "እና": "and",
      "ወይም": "or",
      "አይደለም": "not",
      "እውነት": "True",
      "ሐሰት": "False",
      "ምንም": "None",
      "አምጣ": "import",
      "ከ": "from",
      "እንደ": "as",
      "ሞክር": "try",
      "ስህተት": "except",
      "መጨረሻ": "finally",
      "ጋር": "with",
      "ቁረጥ": "break",
      "ቀጥል": "continue",
      "ይደር": "pass",
      "አጭር": "lambda",
      "ርዝመት": "len",
      "ክልል": "range",
      "ዝርዝር": "list",
      "መዝገብ": "dict",
      "ጽሑፍ": "str",
      "ቁጥር": "int",
      "ትክክለኛ": "float",
      "ክፈት": "open",
      "ራሴ": "self"
    }
  },
  "amharic_shewa": {
    "id": 3,
    "label": "የሸዋ አማርኛ (Shewa Amharic)",
    "keywords": {
      "ስራ": "def",
      "ክፍለ": "class",
      "ከሆነ": "if",
      "ካልሆነ": "else",
      "ካልሆነከሆነ": "elif",
      "እስከሆነ": "while",
      "ለእያንዳንዱ": "for",
      "ውስጥ": "in",
      "መልስ": "return",
      "አሳይ": "print",
      "ጠይቅ": "input",
      "እና": "and",
      "ወይም": "or",
      "አይደለም": "not",
      "እውነት": "True",
      "ሐሰት": "False",
      "ምንም": "None",
      "አምጣ": "import",
      "ከ": "from",
      "እንደ": "as",
      "ሞክር": "try",
      "ስህተት": "except",
      "መጨረሻ": "finally",
      "ጋር": "with",
      "አቋርጥ": "break",
      "ቀጥል": "continue",
      "እለፍ": "pass",
      "አጭር": "lambda",
      "ርዝመት": "len",
      "ክልል": "range",
      "ዝርዝር": "list",
      "መዝገብ": "dict",
      "ጽሑፍ": "str",
      "ቁጥር": "int",
      "ትክክለኛ": "float",
      "ክፈት": "open",
      "እኔ": "self"
    }
  },
  "amharic_wollo": {
    "id": 4,
    "label": "የወሎ አማርኛ (Wollo Amharic)",
    "keywords": {
      "ስራ": "def",
      "ክፍለ": "class",
      "ከሆነ": "if",
      "ካልሆነ": "else",
      "አለዚያም": "elif",
      "እስከሚሆን": "while",
      "ለእያንዳንዶ": "for",
      "ውስጥ": "in",
      "መልስ": "return",
      "አሳይ": "print",
      "ጠይቅ": "input",
      "ና": "and",
      "ወይ": "or",
      "አይደለም": "not",
      "እውነት": "True",
      "ሐሰት": "False",
      "ምንም": "None",
      "አምጣ": "import",
      "ከ": "from",
      "እንደ": "as",
      "ሞክር": "try",
      "ስህተት": "except",
      "ፍጻሜ": "finally",
      "ጋር": "with",
      "አቋርጥ": "break",
      "ቀጥል": "continue",
      "ይለፍ": "pass",
      "አጭር": "lambda",
      "ልክ": "len",
      "ክልል": "range",
      "ዝርዝር": "list",
      "መዝገብ": "dict",
      "ጽሑፍ": "str",
      "ቁጥር": "int",
      "ትክክለኛ": "float",
      "ክፈት": "open",
      "እኔ": "self"
    }
  },
  "gamo": {
    "id": 5,
    "label": "ጋሞ (Gamo)",
    "keywords": {
      "ኦሶ": "def",
      "ክፍሊያ": "class",
      "ጊዲኮ": "if",
      "ጊዶንቶ": "else",
      "ዎይ_ጊዲኮ": "elif",
      "ጋካናስ": "while",
      "ኡባይስ": "for",
      "ጊዶን": "in",
      "ዛሮ": "return",
      "ቤሶ": "print",
      "ኦይቾ": "input",
      "ና": "and",
      "ዎይኮ": "or",
      "ጊዴና": "not",
      "ቱማ": "True",
      "ዎርዶ": "False",
      "ባይሲ": "None",
      "ኤሆ": "import",
      "ፔ": "from",
      "ማላ": "as",
      "ፓጮ": "try",
      "ባላ": "except",
      "ዉርሴታ": "finally",
      "ናራ": "with",
      "ቃንፆ": "break",
      "ሲንቴ": "continue",
      "አጎ": "pass",
      "ጉፃ": "lambda",
      "ጊሳ": "len",
      "ዛሪያ": "range",
      "ዛላ": "list",
      "ማክዛባ": "dict",
      "ፃፌታ": "str",
      "ፓይዶ": "int",
      "ላካ": "float",
      "ዶዮ": "open",
      "ባና": "self"
    }
  },
  "geez": {
    "id": 6,
    "label": "ግዕዝ (Classical Ge'ez)",
    "keywords": {
      "ግበር": "def",
      "ማኅበር": "class",
      "ለእመ": "if",
      "ወእመአኮ": "else",
      "ወእመ": "elif",
      "እስከ": "while",
      "ለለ": "for",
      "ውስተ": "in",
      "አግብእ": "return",
      "አይድዕ": "print",
      "ሰአል": "input",
      "ወ": "and",
      "አው": "or",
      "ኢኮነ": "not",
      "ጽድቅ": "True",
      "ሐሰት": "False",
      "አልቦ": "None",
      "አምጽእ": "import",
      "እም": "from",
      "ከመ": "as",
      "ፈትን": "try",
      "ስሕተት": "except",
      "ተፍጻሜት": "finally",
      "ምስለ": "with",
      "በትር": "break",
      "ጽናዕ": "continue",
      "ኅድግ": "pass",
      "ኅጹር": "lambda",
      "ንዋኅ": "len",
      "ወሰን": "range",
      "ሰሌዳ": "list",
      "መዝገብ": "dict",
      "ጽሕፈት": "str",
      "ኍልቈ": "int",
      "ኅብስት": "float",
      "ክሥት": "open",
      "ኪያየ": "self"
    }
  },
  "gofa": {
    "id": 7,
    "label": "ጎፋ (Gofa)",
    "keywords": {
      "ኦሶ": "def",
      "ክፍሊያ": "class",
      "ጊዲኮ": "if",
      "ጊዶናሽቲን": "else",
      "ዎይ_ጊዲኮ": "elif",
      "ጋካናው": "while",
      "ኡባስ": "for",
      "ጊዶን": "in",
      "ዛሮ": "return",
      "ቤሶ": "print",
      "ኦይቾ": "input",
      "ኔ": "and",
      "ዎይኮ": "or",
      "ጊዴና": "not",
      "ቱማ": "True",
      "ዎርዶ": "False",
      "ባዋ": "None",
      "ኤሆ": "import",
      "ፔ": "from",
      "ማላ": "as",
      "ፓጮ": "try",
      "ባላ": "except",
      "ዉርሴታ": "finally",
      "ናራ": "with",
      "ቃንፆ": "break",
      "ሲንቴ": "continue",
      "አጎ": "pass",
      "ጉፃ": "lambda",
      "ጊሳ": "len",
      "ዛሪያ": "range",
      "ዛላ": "list",
      "ማክዛባ": "dict",
      "ፃፌታ": "str",
      "ፓይዶ": "int",
      "ላካ": "float",
      "ዶዮ": "open",
      "ባና": "self"
    }
  },
  "gurage": {
    "id": 8,
    "label": "ጉራጊኛ (Gurage - Sebat Bet)",
    "keywords": {
      "ኤፐ": "def",
      "ክፍለ": "class",
      "ተኾነ": "if",
      "አንኾነ": "else",
      "ወይ_ተኾነ": "elif",
      "እስካረ": "while",
      "ለኤያንዳንድ": "for",
      "ውስጠ": "in",
      "አገፓ": "return",
      "አዠ": "print",
      "ጠየቀ": "input",
      "ተ": "and",
      "ወይ": "or",
      "አንኾነም": "not",
      "ኤውነት": "True",
      "ሀሰት": "False",
      "ባዶ": "None",
      "አምጣ": "import",
      "ከ": "from",
      "ከማ": "as",
      "ሞከረ": "try",
      "ስህተት": "except",
      "ተጨረሻ": "finally",
      "ጋር": "with",
      "አቋርጥ": "break",
      "ዠመረ": "continue",
      "እለፍ": "pass",
      "አጭር": "lambda",
      "ቁመት": "len",
      "ክልል": "range",
      "ዝርዝር": "list",
      "መዝገብ": "dict",
      "ጽሑፍ": "str",
      "ቁጥር": "int",
      "ልክ": "float",
      "ክፈት": "open",
      "አውዴ": "self"
    }
  },
  "hadiyya": {
    "id": 9,
    "label": "ሀዲያ (Hadiyya)",
    "keywords": {
      "ማሮ": "def",
      "ክፍሊ": "class",
      "ዬንኮ": "if",
      "ዬኔቤሲ": "else",
      "ዎይ_ዬንኮ": "elif",
      "ጊዶ": "while",
      "ኡልጋ": "for",
      "ጊዶን": "in",
      "ጋሎ": "return",
      "ላፎ": "print",
      "ሺጎ": "input",
      "ና": "and",
      "ዎይ": "or",
      "ዬላንቾ": "not",
      "ሁላ": "True",
      "ሶቤ": "False",
      "ቤሲ": "None",
      "ኤቤሲ": "import",
      "ኔ": "from",
      "ጎይ": "as",
      "ፌጦ": "try",
      "ባላ": "except",
      "ጉፋንቾ": "finally",
      "ታን": "with",
      "ቆጶ": "break",
      "ሶኦዶ": "continue",
      "አጋ": "pass",
      "ጉፋ": "lambda",
      "ቁጶ": "len",
      "ክልል": "range",
      "ዝርዝር": "list",
      "ኪታባ": "dict",
      "ቂጣባ": "str",
      "ሂዳ": "int",
      "ላካ": "float",
      "ፋኖ": "open",
      "ጊጋ": "self"
    }
  },
  "harari": {
    "id": 10,
    "label": "ሐረሪ (Harari - Gey Sinan)",
    "keywords": {
      "አሻ": "def",
      "ክፍለ": "class",
      "ኸነጊር": "if",
      "አልኸነጊር": "else",
      "ወይ_ኸነጊር": "elif",
      "ዛለችቃሽ": "while",
      "ኩሉሌ": "for",
      "ኡስጢ": "in",
      "አግበኣ": "return",
      "አግነያ": "print",
      "ጠየቃ": "input",
      "ዋ": "and",
      "ወላ": "or",
      "አልኸነም": "not",
      "ሐቅ": "True",
      "ሐሰት": "False",
      "አልባን": "None",
      "አምጣኣ": "import",
      "ቤ": "from",
      "ኩት": "as",
      "ፈተና": "try",
      "ስሕተት": "except",
      "መጨረሻ": "finally",
      "ባሕ": "with",
      "አቋርጣ": "break",
      "ሔዳ": "continue",
      "ሐደጋ": "pass",
      "ሐጭር": "lambda",
      "ርዝመት": "len",
      "ወሰን": "range",
      "ዝርዝር": "list",
      "ኪታብ": "dict",
      "ኪታበት": "str",
      "ቁጥሪ": "int",
      "ልክ": "float",
      "ከፈታ": "open",
      "ሩሕ": "self"
    }
  },
  "oromo": {
    "id": 11,
    "label": "Afaan Oromoo",
    "keywords": {
      "hojii": "def",
      "gosa": "class",
      "yoo": "if",
      "yoo_miti": "else",
      "yookaan": "elif",
      "yeroo": "while",
      "hanga": "for",
      "keessa": "in",
      "deebi": "return",
      "agarsiisi": "print",
      "gaafadhu": "input",
      "fi": "and",
      "yookaan_lama": "or",
      "miti": "not",
      "Dhugaa": "True",
      "Sobaa": "False",
      "Wanti_hin_jirre": "None",
      "fidi": "import",
      "irra": "from",
      "akka": "as",
      "yaali": "try",
      "dogoggora": "except",
      "dhuma": "finally",
      "waliin": "with",
      "addaan_kut": "break",
      "itti_fufuu": "continue",
      "dabarsi": "pass",
      "lakkoofsa": "range",
      "dheerina": "len",
      "tarree": "list",
      "of": "self"
    }
  },
  "silte": {
    "id": 12,
    "label": "ስልጤ (Silt'e)",
    "keywords": {
      "ሻረ": "def",
      "ክፍለ": "class",
      "ቢሆን": "if",
      "ካልሆነ": "else",
      "ወይቢሆን": "elif",
      "እስካለ": "while",
      "ለኩሊም": "for",
      "ውስጠ": "in",
      "መለሰ": "return",
      "አባላ": "print",
      "ጠየቀ": "input",
      "ተ": "and",
      "ወላ": "or",
      "አደለም": "not",
      "ሐቅ": "True",
      "ሐሰት": "False",
      "ዬለ": "None",
      "አምጣ": "import",
      "ከ": "from",
      "ገሬ": "as",
      "ፈተነ": "try",
      "ስህተት": "except",
      "አኺር": "finally",
      "ጋር": "with",
      "አቋርጥ": "break",
      "ሄደ": "continue",
      "ተወው": "pass",
      "ቁርጥ": "lambda",
      "ርዝመት": "len",
      "ደረት": "range",
      "ደብተር": "list",
      "መዝገብ": "dict",
      "ጽሕፈት": "str",
      "ቁጥር": "int",
      "ልክ": "float",
      "ፈተሐ": "open",
      "ኡፍኔ": "self"
    }
  },
  "tigrinya": {
    "id": 13,
    "label": "ትግርኛ (Tigrinya)",
    "keywords": {
      "ስራ": "def",
      "ክፍለ": "class",
      "እንተድኣ": "if",
      "እንተዘይኮይኑ": "else",
      "ወይ_እንተድኣ": "elif",
      "ክሳብ": "while",
      "ንነፍሲ_ወከፍ": "for",
      "ኣብ_ውሽጢ": "in",
      "መልስ": "return",
      "ኣርእይ": "print",
      "ሕተት": "input",
      "ን": "and",
      "ወይ": "or",
      "ኣይኮነን": "not",
      "ሓቂ": "True",
      "ሓሶት": "False",
      "ዋላ_ሓንቲ": "None",
      "ኣምጽእ": "import",
      "ካብ": "from",
      "ከም": "as",
      "ፈትን": "try",
      "ጌጋ": "except",
      "መወዳእታ": "finally",
      "ምስ": "with",
      "ኣቋርጽ": "break",
      "ቀጽል": "continue",
      "ሕለፍ": "pass",
      "ሓጺር": "lambda",
      "ንውሓት": "len",
      "ክልል": "range",
      "ዝርዝር": "list",
      "መዝገብ": "dict",
      "ጽሑፍ": "str",
      "ቍጽሪ": "int",
      "ልክዕ": "float",
      "ክፈት": "open",
      "ባዕለይ": "self"
    }
  },
  "wolaytta": {
    "id": 14,
    "label": "ወላይታ (Wolaytta)",
    "keywords": {
      "ኦሶ": "def",
      "ክፍሊያ": "class",
      "ጊዲኮ": "if",
      "ጊዶናሽቲን": "else",
      "ወይ_ጊዲኮ": "elif",
      "ጋካናው": "while",
      "ሁበንቶሲ": "for",
      "ጊዶን": "in",
      "ዛሮ": "return",
      "ቤሶ": "print",
      "ኦይቾ": "input",
      "ኤራ": "and",
      "ዎይኮ": "or",
      "ጊዴና": "not",
      "ቱማ": "True",
      "ዎርዶ": "False",
      "ባዋ": "None",
      "ኤሆ": "import",
      "ፔ": "from",
      "ማላ": "as",
      "ፓጮ": "try",
      "ባላ": "except",
      "ዉርሴታ": "finally",
      "ናራ": "with",
      "ቃንፆ": "break",
      "ሲንቴ": "continue",
      "አጎ": "pass",
      "ቃንፃ": "lambda",
      "ጊሳ": "len",
      "ዛሪያ": "range",
      "ዛላ": "list",
      "ማክዛባ": "dict",
      "ፃፌታ": "str",
      "ፓይዶ": "int",
      "ላካ": "float",
      "ዶዮ": "open",
      "ባና": "self"
    }
  }
};
var GEZELANG_EXAMPLES = {
  "amharic": "# ሰላም ዓለም በአማርኛ\nስራ ሰላም(ስም):\n    አሳይ(f'ሰላም፣ {ስም}!')\n    መልስ እውነት\n\nሰላም('ቻሉ')",
  "amharic_gojjam": "# የጎጃም አማርኛ\nስራ ሰላም(ስም):\n    አሳይ(f'ደህና ነሽ ወይ፣ {ስም}!')\n    መልስ እውነት\n\nሰላም('አበበ')",
  "tigrinya": "# ትግርኛ\nስራ ሰላም(ስም):\n    ኣርእይ(f'ሰላም፣ {ስም}!')\n    መልስ ሓቂ\n\nሰላም('ዮናስ')",
  "geez": "# ግዕዝ (Classical Ethiopic)\nግበር ሰላም(ስም):\n    አይድዕ(f'ሰላም ለከ፣ {ስም}!')\n    አግብእ ጽድቅ\n\nሰላም('ዳዊት')",
  "gurage": "# ጉራጊኛ\nኤፐ ሰላም(ስም):\n    አዠ(f'ሰላም፣ {ስም}!')\n    አገፓ ኤውነት\n\nሰላም('ብርሃኑ')",
  "wolaytta": "# ወላይታ\nኦሶ ሰላም(ሱማ):\n    ቤሶ(f'ሳሮ፣ {ሱማ}!')\n    ዛሮ ቱማ\n\nሰላም('ማርቆስ')",
  "silte": "# ስልጤ\nሻረ ሰላም(ስም):\n    አባላ(f'ሰላም፣ {ስም}!')\n    መለሰ ሐቅ\n\nሰላም('አሊ')",
  "harari": "# ሐረሪ\nአሻ ሰላም(ስም):\n    አግነያ(f'አማን፣ {ስም}!')\n    አግበኣ ሐቅ\n\nሰላም('አህመድ')"
};
var GEZELANG_WASM_B64 = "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1AQBADgMAQC7BQEA9gsBAIUDAQBTDAEA2wkBAHsLAQDIBQEAIQ0BAB4CAQDWCwEA7QEBAIgMAQB7BAEAUwsBACgGAQBwCwEAZgIBAIkLAQCmBAEAbAsBAEIEAQB1CwEASwkBANELAQCQCAEAQAwBAAAAAAAAAAAANAUBAEoMAQCqCgEAgAsBAFoGAQBHDAEAxggBAGIMAQBTBgEARQwBAA0GAQCCDAEAcQkBAI0LAQClBgEAzgsBAK4CAQDDCwEAEwQBAGoLAQC7AQEAQgsBAHMIAQCcDAEALgQBAI4LAQAnCAEAZgsBAAwLAQBODAEAoQEBAGcMAQAjAwEAfQwBANwFAQBYCwEAFwYBAOILAQDrBgEAhgsBAOwHAQAiCwEAOQoBAF8LAQD4AgEAJgsBAIoCAQA4DAEA2AABAPYLAQDlCQEAUwwBAKYJAQB7CwEASQQBACENAQA1AgEA1gsBAAMKAQCIDAEAxwQBAFMLAQAoBgEAcAsBAIgJAQCJCwEAUAUBAGwLAQDOBwEAdQsBAFwCAQDRCwEANQQBAEAMAQAAAAAAAAAAAHMBAQBKDAEAIAUBAIALAQDGAwEARwwBAP0HAQBiDAEAvwMBAEUMAQDOCQEAggwBADQDAQCNCwEA4gcBAM4LAQD7AwEAwwsBAHoBAQBqCwEAtAABAEILAQA7BQEAnAwBANADAQCOCwEApAgBAGYLAQB3BwEATgwBAC4BAQBnDAEARwoBAH0MAQDFCgEAWAsBAIUIAQDiCwEAXwoBAIYLAQCgAwEAIgsBAFEKAQBfCwEA6wIBACYLAQBCBQEAOAwBALsKAQD2CwEAwgIBAFMMAQBjCQEAewsBAPEKAQAhDQEAHAMBANYLAQAJBQEAiAwBAFgKAQBTCwEAmAYBAHALAQAIAwEAiQsBACQBAQBsCwEALQUBAHULAQCnAwEA0QsBAL8IAQBADAEAAN0BBG5hbWUADg1nZXplbGFuZy53YXNtAaUBCAARX193YXNtX2NhbGxfY3RvcnMBFXdhc21fZ2V0X2lucHV0X2J1ZmZlcgIWd2FzbV9nZXRfb3V0cHV0X2J1ZmZlcgMTd2FzbV9nZXRfb3V0cHV0X2xlbgQWd2FzbV9nZXRfZGlhbGVjdF9jb3VudAUVd2FzbV9nZXRfZGlhbGVjdF9uYW1lBg53YXNtX3RyYW5zcGlsZQcMd2FzbV92ZXJzaW9uBxIBAA9fX3N0YWNrX3BvaW50ZXIJCgEABy5yb2RhdGEAJglwcm9kdWNlcnMBDHByb2Nlc3NlZC1ieQEFY2xhbmcGMjIuMS44AJQBD3RhcmdldF9mZWF0dXJlcwgrC2J1bGstbWVtb3J5Kw9idWxrLW1lbW9yeS1vcHQrFmNhbGwtaW5kaXJlY3Qtb3ZlcmxvbmcrCm11bHRpdmFsdWUrD211dGFibGUtZ2xvYmFscysTbm9udHJhcHBpbmctZnB0b2ludCsPcmVmZXJlbmNlLXR5cGVzKwhzaWduLWV4dA==";
var KEYWORDS = GEZELANG_DIALECTS['amharic'].keywords;

var wasmInstance = null;
var wasmReady = false;

// Initialize native WebAssembly Core
async function initGezeLangWasm() {
    try {
        let wasmBytes;
        if (typeof window !== 'undefined' && window.fetch && location.protocol.startsWith('http')) {
            try {
                const resp = await fetch('assets/gezelang.wasm');
                if (resp.ok) {
                    const buf = await resp.arrayBuffer();
                    wasmBytes = new Uint8Array(buf);
                }
            } catch (e) {
                // fallback to inline base64
            }
        }
        if (!wasmBytes) {
            const binaryString = atob(GEZELANG_WASM_B64);
            wasmBytes = new Uint8Array(binaryString.length);
            for (let i = 0; i < binaryString.length; i++) {
                wasmBytes[i] = binaryString.charCodeAt(i);
            }
        }
        const wasmModule = await WebAssembly.instantiate(wasmBytes.buffer);
        wasmInstance = wasmModule.instance;
        wasmReady = true;
        console.log(`[GezeLang] WebAssembly Transpiler v${wasmInstance.exports.wasm_version()} loaded with ${wasmInstance.exports.wasm_get_dialect_count()} Ethiopic dialects!`);
        if (typeof onWasmLoaded === 'function') onWasmLoaded();
        return true;
    } catch (err) {
        console.warn('[GezeLang] WebAssembly initialization warning, falling back to JS scanner:', err);
        wasmReady = false;
        return false;
    }
}

// High-performance real-time transpile via WebAssembly
function transpileWithWasm(source, dialectKey) {
    if (!wasmReady || !wasmInstance) {
        return transpileWithJS(source, dialectKey);
    }
    try {
        const exports = wasmInstance.exports;
        const dialectInfo = GEZELANG_DIALECTS[dialectKey] || GEZELANG_DIALECTS['amharic'];
        const langId = dialectInfo.id;
        
        const encoder = new TextEncoder();
        const inputBytes = encoder.encode(source);
        
        const inPtr = exports.wasm_get_input_buffer();
        const mem = new Uint8Array(exports.memory.buffer);
        mem.set(inputBytes, inPtr);
        
        const outLen = exports.wasm_transpile(inputBytes.length, langId);
        const outPtr = exports.wasm_get_output_buffer();
        const outBytes = new Uint8Array(exports.memory.buffer, outPtr, outLen);
        
        const decoder = new TextDecoder('utf-8');
        return decoder.decode(outBytes);
    } catch (err) {
        console.warn('WASM execution error, falling back to JS:', err);
        return transpileWithJS(source, dialectKey);
    }
}

// JS scanner fallback
function transpileWithJS(source, dialectKey) {
    const dialect = GEZELANG_DIALECTS[dialectKey] || GEZELANG_DIALECTS['amharic'];
    const keywords = dialect.keywords;
    
    // Scan tokens and substitute keywords
    let result = source;
    for (const [kw, py] of Object.entries(keywords)) {
        const esc = kw.replace(/[/.*+?^${}()|[\]\\]/g, '\\$&');
        result = result.replace(new RegExp(`(?<![\\u1200-\\u137F\\w])${esc}(?![\\u1200-\\u137F\\w])`, 'g'), py);
    }
    return result;
}

function transpileToPreview(source, dialectKey = 'amharic') {
    return transpileWithWasm(source, dialectKey);
}

// Reverse Transpiler: Python -> Ethiopic script for selected dialect
function transpilePythonToEthiopic(pySource, dialectKey = 'amharic') {
    const dialect = GEZELANG_DIALECTS[dialectKey] || GEZELANG_DIALECTS['amharic'];
    const kws = dialect.keywords;
    const inverted = {};
    for (const [ethKw, pyKw] of Object.entries(kws)) {
        inverted[pyKw] = ethKw;
    }

    // Token pattern: string literals, comments, and Python identifier/keyword words
    const tokenPattern = /("""[\s\S]*?"""|'''[\s\S]*?'''|f?"(?:\\.|[^"\\])*"|f?'(?:\\.|[^'\\])*'|#[^\n]*|\b[a-zA-Z_]\w*\b)/g;

    return pySource.replace(tokenPattern, (match) => {
        if (match.startsWith('#') || match.startsWith('"') || match.startsWith("'") || match.startsWith('f"') || match.startsWith("f'")) {
            return match;
        }
        return inverted[match] || match;
    });
}

// Attach to globalThis / window
if (typeof globalThis !== 'undefined') {
    globalThis.GEZELANG_DIALECTS = GEZELANG_DIALECTS;
    globalThis.GEZELANG_EXAMPLES = GEZELANG_EXAMPLES;
    globalThis.transpileToPreview = transpileToPreview;
    globalThis.transpileWithWasm = transpileWithWasm;
    globalThis.transpilePythonToEthiopic = transpilePythonToEthiopic;
    globalThis.initGezeLangWasm = initGezeLangWasm;
}

// Auto-initialize WASM when loaded
if (typeof window !== 'undefined') {
    initGezeLangWasm();
}
