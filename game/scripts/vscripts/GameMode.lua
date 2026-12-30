local ____lualib = require("lualib_bundle")
local __TS__StringStartsWith = ____lualib.__TS__StringStartsWith
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local __TS__Class = ____lualib.__TS__Class
local __TS__SparseArrayNew = ____lualib.__TS__SparseArrayNew
local __TS__SparseArrayPush = ____lualib.__TS__SparseArrayPush
local __TS__SparseArraySpread = ____lualib.__TS__SparseArraySpread
local __TS__New = ____lualib.__TS__New
local __TS__ArrayFilter = ____lualib.__TS__ArrayFilter
local __TS__ArraySlice = ____lualib.__TS__ArraySlice
local __TS__ArrayMap = ____lualib.__TS__ArrayMap
local __TS__StringIncludes = ____lualib.__TS__StringIncludes
local __TS__ArrayEvery = ____lualib.__TS__ArrayEvery
local __TS__ArrayPushArray = ____lualib.__TS__ArrayPushArray
local __TS__ArrayUnshift = ____lualib.__TS__ArrayUnshift
local __TS__ArrayForEach = ____lualib.__TS__ArrayForEach
local __TS__ArraySome = ____lualib.__TS__ArraySome
local __TS__ArrayReduce = ____lualib.__TS__ArrayReduce
local __TS__ArrayIndexOf = ____lualib.__TS__ArrayIndexOf
local __TS__ArraySplice = ____lualib.__TS__ArraySplice
local __TS__ArrayFind = ____lualib.__TS__ArrayFind
local __TS__ArraySort = ____lualib.__TS__ArraySort
local __TS__ObjectEntries = ____lualib.__TS__ObjectEntries
local __TS__ObjectValues = ____lualib.__TS__ObjectValues
local __TS__StringSplit = ____lualib.__TS__StringSplit
local __TS__ArrayJoin = ____lualib.__TS__ArrayJoin
local __TS__Decorate = ____lualib.__TS__Decorate
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["31"] = 1,["32"] = 1,["33"] = 1,["34"] = 1,["35"] = 1,["36"] = 1,["37"] = 1,["38"] = 1,["39"] = 1,["40"] = 1,["41"] = 2,["42"] = 2,["43"] = 2,["44"] = 2,["45"] = 2,["46"] = 2,["47"] = 2,["48"] = 3,["49"] = 3,["50"] = 4,["51"] = 4,["52"] = 5,["53"] = 5,["54"] = 5,["55"] = 5,["56"] = 5,["57"] = 6,["58"] = 6,["59"] = 6,["60"] = 6,["61"] = 6,["62"] = 6,["63"] = 7,["64"] = 8,["65"] = 8,["66"] = 8,["67"] = 8,["68"] = 8,["69"] = 8,["70"] = 8,["71"] = 8,["72"] = 8,["73"] = 8,["74"] = 8,["75"] = 8,["76"] = 8,["77"] = 10,["78"] = 10,["79"] = 10,["80"] = 10,["81"] = 11,["82"] = 11,["83"] = 11,["84"] = 12,["85"] = 12,["86"] = 12,["87"] = 20,["88"] = 20,["89"] = 20,["90"] = 20,["91"] = 20,["92"] = 20,["93"] = 20,["94"] = 20,["95"] = 20,["96"] = 20,["98"] = 25,["99"] = 26,["100"] = 26,["101"] = 26,["102"] = 28,["103"] = 28,["104"] = 28,["105"] = 28,["106"] = 28,["108"] = 28,["109"] = 28,["111"] = 30,["112"] = 31,["113"] = 32,["114"] = 32,["115"] = 32,["116"] = 32,["117"] = 32,["118"] = 32,["119"] = 32,["120"] = 30,["121"] = 34,["122"] = 34,["123"] = 34,["124"] = 36,["125"] = 37,["126"] = 36,["128"] = 38,["129"] = 39,["130"] = 40,["131"] = 41,["132"] = 42,["133"] = 44,["134"] = 45,["135"] = 46,["136"] = 47,["137"] = 49,["138"] = 50,["139"] = 51,["140"] = 52,["141"] = 53,["142"] = 54,["143"] = 55,["144"] = 56,["145"] = 57,["146"] = 58,["147"] = 60,["148"] = 75,["149"] = 76,["150"] = 76,["151"] = 76,["152"] = 76,["153"] = 76,["154"] = 77,["155"] = 77,["156"] = 77,["157"] = 77,["158"] = 77,["159"] = 78,["160"] = 78,["161"] = 78,["162"] = 78,["163"] = 79,["164"] = 79,["165"] = 79,["166"] = 79,["167"] = 80,["168"] = 80,["169"] = 80,["170"] = 80,["171"] = 81,["172"] = 81,["173"] = 81,["174"] = 81,["175"] = 82,["176"] = 82,["177"] = 82,["178"] = 82,["179"] = 83,["180"] = 83,["181"] = 83,["182"] = 83,["183"] = 84,["184"] = 84,["185"] = 84,["186"] = 84,["187"] = 84,["188"] = 74,["189"] = 62,["190"] = 63,["191"] = 64,["192"] = 64,["193"] = 64,["194"] = 65,["195"] = 67,["196"] = 67,["199"] = 62,["200"] = 70,["201"] = 71,["202"] = 70,["203"] = 87,["204"] = 88,["205"] = 88,["207"] = 89,["208"] = 90,["209"] = 91,["210"] = 92,["211"] = 93,["213"] = 94,["214"] = 94,["215"] = 94,["216"] = 94,["219"] = 95,["220"] = 96,["221"] = 97,["222"] = 98,["223"] = 99,["224"] = 100,["225"] = 101,["226"] = 102,["227"] = 103,["228"] = 104,["229"] = 105,["230"] = 106,["231"] = 107,["232"] = 108,["233"] = 87,["234"] = 111,["235"] = 112,["236"] = 113,["237"] = 114,["238"] = 114,["239"] = 114,["240"] = 114,["242"] = 116,["243"] = 117,["244"] = 118,["245"] = 119,["247"] = 121,["248"] = 121,["250"] = 111,["251"] = 123,["252"] = 123,["253"] = 126,["254"] = 127,["256"] = 128,["257"] = 128,["258"] = 129,["259"] = 130,["260"] = 131,["261"] = 131,["263"] = 128,["266"] = 134,["267"] = 134,["269"] = 135,["270"] = 137,["271"] = 137,["272"] = 137,["273"] = 138,["274"] = 139,["275"] = 137,["276"] = 137,["277"] = 141,["278"] = 141,["280"] = 142,["281"] = 142,["283"] = 145,["284"] = 146,["285"] = 147,["286"] = 145,["288"] = 149,["289"] = 149,["290"] = 150,["291"] = 151,["292"] = 151,["293"] = 151,["294"] = 151,["295"] = 151,["296"] = 151,["297"] = 151,["298"] = 151,["299"] = 151,["300"] = 151,["301"] = 151,["302"] = 149,["305"] = 153,["306"] = 154,["307"] = 154,["309"] = 155,["310"] = 156,["311"] = 157,["312"] = 158,["313"] = 158,["314"] = 158,["316"] = 158,["318"] = 158,["319"] = 156,["320"] = 126,["321"] = 163,["322"] = 164,["323"] = 165,["324"] = 165,["325"] = 165,["326"] = 165,["327"] = 166,["328"] = 167,["329"] = 169,["330"] = 169,["331"] = 169,["332"] = 169,["334"] = 169,["335"] = 170,["336"] = 170,["337"] = 170,["338"] = 171,["339"] = 172,["340"] = 173,["341"] = 173,["342"] = 173,["343"] = 173,["344"] = 173,["345"] = 173,["346"] = 173,["347"] = 173,["348"] = 173,["349"] = 173,["350"] = 173,["351"] = 173,["352"] = 173,["353"] = 173,["354"] = 173,["356"] = 163,["357"] = 181,["358"] = 182,["359"] = 183,["361"] = 183,["362"] = 183,["364"] = 183,["367"] = 184,["368"] = 185,["371"] = 186,["372"] = 187,["373"] = 187,["374"] = 188,["375"] = 189,["378"] = 190,["379"] = 191,["380"] = 191,["384"] = 193,["385"] = 193,["387"] = 194,["388"] = 195,["389"] = 181,["390"] = 198,["391"] = 199,["392"] = 199,["393"] = 199,["394"] = 199,["395"] = 200,["396"] = 200,["397"] = 200,["398"] = 200,["400"] = 201,["401"] = 201,["402"] = 203,["403"] = 203,["404"] = 203,["405"] = 203,["406"] = 203,["407"] = 203,["408"] = 203,["409"] = 203,["410"] = 201,["413"] = 198,["414"] = 206,["415"] = 207,["416"] = 207,["417"] = 207,["418"] = 207,["419"] = 206,["420"] = 209,["421"] = 210,["422"] = 211,["423"] = 212,["424"] = 212,["425"] = 213,["426"] = 214,["427"] = 215,["428"] = 216,["429"] = 216,["430"] = 216,["431"] = 216,["432"] = 217,["433"] = 217,["434"] = 217,["435"] = 217,["437"] = 218,["438"] = 218,["439"] = 218,["440"] = 218,["444"] = 221,["445"] = 222,["446"] = 223,["447"] = 224,["448"] = 225,["449"] = 226,["451"] = 228,["452"] = 229,["453"] = 229,["454"] = 229,["456"] = 229,["458"] = 229,["459"] = 230,["462"] = 209,["463"] = 235,["464"] = 236,["465"] = 237,["468"] = 238,["469"] = 239,["470"] = 240,["471"] = 240,["472"] = 240,["473"] = 240,["474"] = 240,["476"] = 241,["477"] = 235,["478"] = 244,["479"] = 245,["480"] = 246,["481"] = 247,["482"] = 244,["483"] = 250,["484"] = 251,["485"] = 252,["486"] = 253,["487"] = 254,["488"] = 255,["490"] = 257,["491"] = 258,["492"] = 258,["493"] = 258,["494"] = 258,["495"] = 259,["496"] = 260,["497"] = 261,["498"] = 262,["500"] = 264,["502"] = 266,["503"] = 267,["504"] = 267,["505"] = 267,["506"] = 267,["510"] = 268,["511"] = 268,["512"] = 268,["513"] = 268,["514"] = 268,["516"] = 269,["517"] = 270,["518"] = 271,["519"] = 272,["521"] = 274,["522"] = 275,["523"] = 275,["525"] = 276,["526"] = 277,["527"] = 277,["529"] = 278,["530"] = 278,["531"] = 278,["532"] = 278,["533"] = 278,["534"] = 278,["535"] = 278,["536"] = 278,["539"] = 280,["540"] = 280,["542"] = 281,["543"] = 282,["545"] = 250,["546"] = 287,["547"] = 288,["548"] = 288,["549"] = 289,["550"] = 287,["551"] = 291,["552"] = 292,["554"] = 293,["555"] = 294,["556"] = 295,["557"] = 295,["559"] = 296,["560"] = 296,["561"] = 296,["562"] = 296,["565"] = 296,["567"] = 296,["568"] = 296,["569"] = 296,["570"] = 296,["571"] = 296,["572"] = 296,["573"] = 296,["575"] = 297,["576"] = 298,["577"] = 298,["579"] = 299,["582"] = 299,["584"] = 299,["585"] = 301,["586"] = 301,["587"] = 301,["588"] = 301,["589"] = 301,["590"] = 301,["591"] = 301,["592"] = 301,["593"] = 301,["594"] = 301,["595"] = 302,["596"] = 302,["597"] = 302,["598"] = 302,["601"] = 302,["605"] = 302,["606"] = 302,["607"] = 302,["608"] = 302,["609"] = 302,["610"] = 302,["611"] = 302,["613"] = 302,["615"] = 304,["616"] = 305,["617"] = 306,["618"] = 307,["619"] = 307,["620"] = 307,["623"] = 307,["625"] = 307,["626"] = 307,["627"] = 307,["628"] = 307,["629"] = 307,["630"] = 307,["631"] = 307,["632"] = 308,["634"] = 310,["635"] = 310,["637"] = 311,["638"] = 311,["643"] = 313,["644"] = 291,["645"] = 316,["646"] = 317,["647"] = 318,["648"] = 319,["649"] = 319,["651"] = 320,["652"] = 320,["653"] = 320,["656"] = 322,["657"] = 316,["658"] = 324,["659"] = 325,["660"] = 326,["661"] = 327,["662"] = 328,["665"] = 329,["666"] = 331,["667"] = 332,["668"] = 333,["672"] = 337,["673"] = 338,["674"] = 338,["676"] = 339,["677"] = 339,["679"] = 340,["680"] = 340,["682"] = 341,["683"] = 342,["684"] = 343,["686"] = 345,["687"] = 346,["688"] = 324,["689"] = 349,["690"] = 350,["691"] = 351,["692"] = 352,["695"] = 353,["696"] = 354,["697"] = 355,["698"] = 355,["699"] = 355,["702"] = 355,["706"] = 355,["708"] = 355,["709"] = 355,["710"] = 355,["711"] = 355,["712"] = 355,["713"] = 355,["714"] = 355,["715"] = 355,["716"] = 355,["717"] = 355,["718"] = 356,["719"] = 349,["720"] = 358,["721"] = 359,["722"] = 360,["723"] = 360,["724"] = 360,["725"] = 361,["726"] = 362,["728"] = 364,["729"] = 364,["731"] = 365,["732"] = 366,["733"] = 366,["735"] = 367,["738"] = 364,["741"] = 369,["742"] = 370,["743"] = 370,["745"] = 371,["746"] = 371,["748"] = 372,["749"] = 372,["751"] = 373,["753"] = 360,["754"] = 374,["755"] = 374,["756"] = 374,["758"] = 374,["760"] = 360,["761"] = 358,["762"] = 376,["763"] = 377,["764"] = 377,["765"] = 378,["766"] = 378,["767"] = 378,["768"] = 379,["769"] = 380,["770"] = 380,["772"] = 381,["773"] = 381,["775"] = 378,["776"] = 382,["777"] = 382,["778"] = 382,["780"] = 382,["782"] = 378,["783"] = 376,["784"] = 384,["785"] = 385,["788"] = 386,["789"] = 387,["790"] = 388,["793"] = 392,["794"] = 393,["795"] = 393,["797"] = 393,["800"] = 384,["801"] = 396,["802"] = 397,["803"] = 398,["804"] = 399,["805"] = 400,["808"] = 401,["811"] = 402,["812"] = 403,["813"] = 404,["814"] = 405,["815"] = 396,["816"] = 408,["817"] = 409,["818"] = 410,["819"] = 411,["820"] = 412,["823"] = 413,["824"] = 414,["825"] = 415,["826"] = 415,["829"] = 417,["830"] = 417,["831"] = 417,["832"] = 418,["833"] = 419,["836"] = 420,["837"] = 420,["839"] = 421,["840"] = 422,["841"] = 422,["843"] = 417,["844"] = 417,["845"] = 408,["846"] = 425,["847"] = 426,["848"] = 426,["849"] = 426,["850"] = 426,["851"] = 427,["852"] = 428,["855"] = 429,["856"] = 430,["857"] = 430,["859"] = 431,["860"] = 431,["861"] = 431,["862"] = 431,["863"] = 431,["864"] = 431,["867"] = 425,["868"] = 433,["869"] = 434,["870"] = 435,["871"] = 435,["873"] = 436,["874"] = 437,["875"] = 437,["877"] = 438,["878"] = 439,["879"] = 440,["881"] = 443,["882"] = 443,["884"] = 444,["885"] = 445,["886"] = 445,["887"] = 445,["888"] = 445,["889"] = 446,["891"] = 447,["893"] = 448,["894"] = 449,["895"] = 433,["896"] = 454,["897"] = 455,["898"] = 455,["899"] = 455,["900"] = 455,["901"] = 455,["903"] = 456,["904"] = 454,["905"] = 458,["906"] = 459,["907"] = 458,["908"] = 461,["909"] = 462,["910"] = 462,["911"] = 462,["912"] = 462,["913"] = 462,["914"] = 462,["915"] = 461,["916"] = 464,["917"] = 465,["918"] = 464,["919"] = 467,["920"] = 468,["921"] = 468,["922"] = 468,["923"] = 468,["924"] = 467,["925"] = 470,["926"] = 471,["927"] = 472,["928"] = 472,["930"] = 473,["931"] = 474,["932"] = 476,["933"] = 477,["934"] = 478,["936"] = 480,["937"] = 481,["938"] = 482,["939"] = 483,["940"] = 484,["941"] = 485,["942"] = 486,["943"] = 487,["944"] = 488,["945"] = 489,["947"] = 492,["948"] = 493,["950"] = 493,["951"] = 493,["953"] = 493,["954"] = 494,["955"] = 495,["957"] = 497,["958"] = 498,["959"] = 499,["960"] = 499,["962"] = 500,["963"] = 501,["964"] = 502,["965"] = 503,["968"] = 507,["969"] = 507,["971"] = 508,["972"] = 509,["973"] = 510,["974"] = 510,["975"] = 510,["976"] = 510,["977"] = 510,["978"] = 510,["979"] = 511,["980"] = 511,["981"] = 511,["982"] = 511,["983"] = 511,["984"] = 511,["985"] = 511,["986"] = 511,["987"] = 512,["988"] = 513,["989"] = 513,["990"] = 513,["991"] = 513,["992"] = 513,["993"] = 514,["994"] = 515,["995"] = 515,["996"] = 516,["997"] = 517,["1002"] = 521,["1003"] = 521,["1004"] = 521,["1005"] = 521,["1006"] = 470,["1007"] = 524,["1008"] = 525,["1009"] = 525,["1010"] = 525,["1011"] = 525,["1012"] = 525,["1013"] = 525,["1014"] = 525,["1015"] = 525,["1016"] = 525,["1017"] = 525,["1018"] = 525,["1019"] = 527,["1021"] = 528,["1022"] = 528,["1023"] = 528,["1024"] = 528,["1025"] = 528,["1027"] = 529,["1028"] = 529,["1029"] = 529,["1030"] = 529,["1031"] = 529,["1036"] = 531,["1037"] = 531,["1039"] = 524,["1040"] = 534,["1041"] = 535,["1042"] = 536,["1043"] = 534,["1044"] = 538,["1045"] = 539,["1046"] = 540,["1047"] = 541,["1048"] = 542,["1049"] = 538,["1050"] = 544,["1051"] = 545,["1052"] = 546,["1055"] = 547,["1056"] = 547,["1057"] = 547,["1058"] = 547,["1059"] = 547,["1060"] = 544,["1061"] = 550,["1062"] = 551,["1063"] = 552,["1066"] = 553,["1067"] = 553,["1069"] = 554,["1070"] = 555,["1071"] = 556,["1072"] = 557,["1075"] = 558,["1076"] = 559,["1077"] = 559,["1078"] = 559,["1079"] = 559,["1080"] = 559,["1081"] = 550,["1082"] = 561,["1083"] = 563,["1084"] = 563,["1085"] = 563,["1086"] = 564,["1087"] = 564,["1088"] = 564,["1090"] = 564,["1092"] = 564,["1093"] = 565,["1094"] = 565,["1095"] = 565,["1096"] = 565,["1097"] = 565,["1098"] = 565,["1100"] = 563,["1101"] = 563,["1102"] = 561,["1103"] = 568,["1104"] = 569,["1105"] = 570,["1106"] = 571,["1107"] = 572,["1108"] = 573,["1109"] = 574,["1110"] = 575,["1111"] = 575,["1112"] = 576,["1113"] = 576,["1114"] = 576,["1115"] = 576,["1116"] = 576,["1117"] = 577,["1118"] = 577,["1122"] = 579,["1124"] = 580,["1125"] = 582,["1126"] = 582,["1128"] = 583,["1129"] = 583,["1131"] = 584,["1132"] = 585,["1133"] = 586,["1134"] = 587,["1135"] = 588,["1136"] = 589,["1137"] = 589,["1138"] = 589,["1139"] = 589,["1140"] = 589,["1142"] = 591,["1143"] = 592,["1148"] = 568,["1149"] = 596,["1150"] = 597,["1151"] = 598,["1152"] = 599,["1154"] = 600,["1155"] = 600,["1157"] = 601,["1158"] = 602,["1159"] = 603,["1160"] = 603,["1161"] = 603,["1162"] = 603,["1163"] = 603,["1164"] = 603,["1165"] = 603,["1166"] = 603,["1167"] = 603,["1168"] = 603,["1169"] = 603,["1170"] = 603,["1171"] = 604,["1172"] = 604,["1174"] = 605,["1175"] = 606,["1176"] = 607,["1177"] = 608,["1178"] = 609,["1179"] = 610,["1180"] = 611,["1181"] = 612,["1182"] = 613,["1183"] = 614,["1184"] = 615,["1185"] = 615,["1187"] = 615,["1190"] = 616,["1191"] = 616,["1194"] = 600,["1197"] = 619,["1198"] = 619,["1200"] = 596,["1201"] = 621,["1202"] = 622,["1203"] = 623,["1204"] = 624,["1205"] = 624,["1207"] = 625,["1208"] = 626,["1209"] = 627,["1210"] = 628,["1211"] = 629,["1212"] = 629,["1213"] = 629,["1214"] = 629,["1215"] = 629,["1216"] = 629,["1217"] = 629,["1219"] = 630,["1220"] = 630,["1221"] = 630,["1222"] = 630,["1223"] = 630,["1224"] = 630,["1227"] = 633,["1228"] = 633,["1230"] = 634,["1231"] = 635,["1232"] = 635,["1234"] = 637,["1235"] = 637,["1236"] = 637,["1239"] = 638,["1240"] = 638,["1242"] = 639,["1244"] = 640,["1245"] = 640,["1247"] = 641,["1248"] = 641,["1249"] = 641,["1250"] = 641,["1251"] = 641,["1252"] = 641,["1253"] = 643,["1254"] = 644,["1255"] = 644,["1256"] = 644,["1257"] = 644,["1258"] = 644,["1260"] = 646,["1261"] = 647,["1262"] = 647,["1268"] = 650,["1269"] = 651,["1270"] = 651,["1272"] = 652,["1273"] = 652,["1274"] = 652,["1275"] = 652,["1276"] = 652,["1278"] = 621,["1279"] = 655,["1280"] = 656,["1281"] = 657,["1282"] = 657,["1284"] = 658,["1285"] = 659,["1286"] = 659,["1287"] = 659,["1288"] = 659,["1289"] = 659,["1290"] = 659,["1291"] = 659,["1292"] = 660,["1296"] = 662,["1299"] = 663,["1300"] = 664,["1302"] = 665,["1305"] = 666,["1306"] = 666,["1308"] = 667,["1309"] = 667,["1311"] = 668,["1312"] = 669,["1313"] = 669,["1315"] = 670,["1316"] = 671,["1320"] = 655,["1321"] = 675,["1322"] = 676,["1323"] = 677,["1324"] = 678,["1325"] = 679,["1326"] = 680,["1327"] = 680,["1328"] = 680,["1329"] = 680,["1330"] = 680,["1331"] = 681,["1332"] = 682,["1333"] = 683,["1334"] = 684,["1336"] = 686,["1337"] = 687,["1338"] = 688,["1339"] = 689,["1341"] = 691,["1342"] = 691,["1346"] = 694,["1347"] = 675,["1348"] = 697,["1349"] = 698,["1350"] = 699,["1353"] = 700,["1354"] = 701,["1355"] = 702,["1359"] = 703,["1360"] = 703,["1362"] = 704,["1363"] = 705,["1364"] = 705,["1365"] = 705,["1366"] = 705,["1367"] = 705,["1368"] = 705,["1369"] = 705,["1370"] = 705,["1372"] = 706,["1373"] = 707,["1374"] = 707,["1376"] = 708,["1377"] = 708,["1378"] = 709,["1379"] = 710,["1380"] = 710,["1384"] = 703,["1387"] = 697,["1388"] = 714,["1389"] = 715,["1390"] = 716,["1393"] = 717,["1394"] = 718,["1395"] = 719,["1396"] = 720,["1397"] = 720,["1399"] = 714,["1400"] = 723,["1401"] = 724,["1402"] = 724,["1403"] = 724,["1404"] = 725,["1405"] = 723,["1406"] = 728,["1407"] = 729,["1410"] = 730,["1411"] = 731,["1414"] = 732,["1415"] = 734,["1418"] = 735,["1419"] = 735,["1420"] = 735,["1421"] = 735,["1422"] = 736,["1425"] = 737,["1426"] = 738,["1427"] = 738,["1429"] = 739,["1433"] = 742,["1434"] = 742,["1435"] = 742,["1438"] = 728,["1439"] = 744,["1440"] = 745,["1441"] = 746,["1442"] = 747,["1443"] = 747,["1445"] = 749,["1446"] = 750,["1447"] = 750,["1448"] = 750,["1449"] = 750,["1450"] = 751,["1451"] = 751,["1453"] = 750,["1454"] = 750,["1456"] = 753,["1457"] = 744,["1458"] = 755,["1459"] = 756,["1460"] = 756,["1461"] = 756,["1462"] = 756,["1463"] = 756,["1464"] = 756,["1465"] = 757,["1466"] = 758,["1467"] = 759,["1468"] = 760,["1469"] = 755,["1470"] = 763,["1471"] = 764,["1472"] = 765,["1473"] = 766,["1474"] = 767,["1475"] = 768,["1476"] = 769,["1477"] = 769,["1478"] = 769,["1479"] = 770,["1480"] = 771,["1483"] = 772,["1484"] = 773,["1485"] = 774,["1486"] = 775,["1487"] = 776,["1488"] = 776,["1489"] = 776,["1490"] = 776,["1491"] = 776,["1492"] = 769,["1493"] = 769,["1496"] = 780,["1497"] = 780,["1498"] = 780,["1501"] = 781,["1502"] = 782,["1503"] = 783,["1504"] = 784,["1505"] = 785,["1506"] = 786,["1507"] = 787,["1508"] = 788,["1509"] = 789,["1510"] = 763,["1511"] = 791,["1512"] = 792,["1513"] = 793,["1516"] = 794,["1517"] = 795,["1518"] = 796,["1519"] = 797,["1520"] = 798,["1521"] = 798,["1523"] = 799,["1524"] = 799,["1525"] = 799,["1526"] = 799,["1527"] = 799,["1528"] = 799,["1529"] = 799,["1530"] = 800,["1531"] = 802,["1532"] = 803,["1533"] = 803,["1535"] = 804,["1536"] = 804,["1537"] = 804,["1538"] = 804,["1539"] = 804,["1540"] = 804,["1541"] = 804,["1542"] = 805,["1543"] = 806,["1545"] = 807,["1546"] = 808,["1547"] = 808,["1548"] = 808,["1549"] = 808,["1550"] = 809,["1551"] = 809,["1553"] = 810,["1554"] = 810,["1556"] = 811,["1560"] = 813,["1561"] = 814,["1562"] = 815,["1563"] = 816,["1564"] = 817,["1565"] = 791,["1566"] = 819,["1567"] = 820,["1568"] = 822,["1569"] = 822,["1570"] = 822,["1571"] = 822,["1572"] = 823,["1573"] = 823,["1574"] = 823,["1575"] = 823,["1576"] = 824,["1577"] = 824,["1578"] = 824,["1579"] = 824,["1580"] = 824,["1581"] = 824,["1582"] = 825,["1583"] = 826,["1584"] = 824,["1585"] = 824,["1586"] = 828,["1587"] = 828,["1588"] = 828,["1589"] = 828,["1590"] = 828,["1591"] = 828,["1593"] = 830,["1594"] = 832,["1595"] = 832,["1596"] = 832,["1597"] = 832,["1598"] = 833,["1599"] = 834,["1600"] = 835,["1601"] = 836,["1602"] = 838,["1603"] = 838,["1604"] = 838,["1605"] = 838,["1608"] = 841,["1609"] = 841,["1611"] = 842,["1612"] = 819,["1613"] = 844,["1614"] = 845,["1615"] = 845,["1616"] = 845,["1617"] = 845,["1618"] = 846,["1619"] = 846,["1620"] = 846,["1621"] = 847,["1623"] = 848,["1624"] = 848,["1625"] = 848,["1627"] = 848,["1629"] = 848,["1633"] = 849,["1634"] = 849,["1635"] = 849,["1637"] = 849,["1639"] = 849,["1642"] = 850,["1643"] = 850,["1645"] = 846,["1646"] = 846,["1647"] = 844,["1648"] = 855,["1649"] = 856,["1652"] = 857,["1653"] = 858,["1654"] = 858,["1655"] = 858,["1657"] = 858,["1659"] = 858,["1660"] = 859,["1661"] = 859,["1662"] = 859,["1664"] = 859,["1666"] = 859,["1667"] = 860,["1668"] = 861,["1669"] = 861,["1670"] = 861,["1671"] = 861,["1672"] = 861,["1673"] = 862,["1675"] = 863,["1676"] = 863,["1678"] = 864,["1679"] = 865,["1680"] = 866,["1681"] = 867,["1683"] = 869,["1684"] = 870,["1685"] = 871,["1690"] = 855,["1691"] = 875,["1692"] = 876,["1693"] = 876,["1694"] = 876,["1695"] = 876,["1696"] = 876,["1697"] = 876,["1698"] = 876,["1699"] = 876,["1700"] = 876,["1701"] = 876,["1702"] = 876,["1703"] = 876,["1704"] = 876,["1705"] = 876,["1706"] = 876,["1707"] = 876,["1708"] = 876,["1709"] = 876,["1710"] = 876,["1711"] = 876,["1712"] = 876,["1713"] = 876,["1714"] = 877,["1715"] = 877,["1716"] = 877,["1717"] = 877,["1718"] = 877,["1719"] = 877,["1720"] = 877,["1721"] = 878,["1723"] = 879,["1724"] = 879,["1726"] = 880,["1727"] = 881,["1728"] = 881,["1729"] = 881,["1730"] = 881,["1731"] = 881,["1732"] = 881,["1733"] = 881,["1734"] = 881,["1735"] = 881,["1736"] = 881,["1740"] = 875,["1741"] = 886,["1742"] = 887,["1743"] = 888,["1744"] = 889,["1747"] = 890,["1748"] = 892,["1749"] = 893,["1750"] = 894,["1751"] = 895,["1754"] = 898,["1757"] = 900,["1760"] = 901,["1761"] = 901,["1762"] = 901,["1763"] = 901,["1764"] = 901,["1765"] = 901,["1766"] = 901,["1767"] = 901,["1768"] = 902,["1771"] = 903,["1772"] = 904,["1773"] = 905,["1774"] = 886,["1775"] = 909,["1776"] = 910,["1777"] = 910,["1778"] = 910,["1779"] = 910,["1780"] = 909,["1781"] = 912,["1782"] = 912,["1783"] = 912,["1785"] = 913,["1786"] = 913,["1787"] = 913,["1789"] = 913,["1791"] = 913,["1792"] = 914,["1793"] = 914,["1795"] = 912,["1796"] = 916,["1797"] = 916,["1798"] = 916,["1800"] = 917,["1801"] = 916,["1802"] = 920,["1803"] = 921,["1804"] = 922,["1805"] = 922,["1806"] = 923,["1807"] = 923,["1809"] = 924,["1810"] = 925,["1811"] = 926,["1812"] = 927,["1813"] = 927,["1814"] = 927,["1816"] = 927,["1818"] = 927,["1819"] = 928,["1820"] = 928,["1821"] = 928,["1822"] = 928,["1824"] = 928,["1825"] = 928,["1826"] = 928,["1827"] = 928,["1828"] = 928,["1829"] = 928,["1830"] = 928,["1831"] = 929,["1832"] = 930,["1833"] = 930,["1836"] = 932,["1837"] = 933,["1838"] = 920,["1839"] = 935,["1840"] = 936,["1841"] = 937,["1842"] = 937,["1843"] = 938,["1844"] = 938,["1845"] = 938,["1846"] = 938,["1847"] = 938,["1848"] = 938,["1850"] = 937,["1851"] = 937,["1852"] = 937,["1853"] = 937,["1854"] = 937,["1855"] = 937,["1856"] = 937,["1857"] = 937,["1858"] = 937,["1859"] = 937,["1860"] = 937,["1861"] = 937,["1862"] = 939,["1863"] = 939,["1864"] = 939,["1865"] = 939,["1866"] = 939,["1867"] = 939,["1868"] = 937,["1869"] = 937,["1870"] = 937,["1871"] = 935,["1872"] = 942,["1873"] = 943,["1874"] = 944,["1875"] = 944,["1876"] = 944,["1877"] = 944,["1878"] = 945,["1879"] = 945,["1880"] = 945,["1881"] = 945,["1882"] = 945,["1885"] = 945,["1887"] = 943,["1888"] = 943,["1889"] = 943,["1890"] = 943,["1891"] = 943,["1892"] = 943,["1893"] = 943,["1894"] = 943,["1895"] = 943,["1896"] = 943,["1897"] = 943,["1898"] = 945,["1899"] = 945,["1900"] = 945,["1901"] = 943,["1902"] = 943,["1903"] = 943,["1904"] = 943,["1905"] = 943,["1906"] = 943,["1907"] = 946,["1908"] = 946,["1909"] = 946,["1910"] = 943,["1911"] = 943,["1912"] = 943,["1913"] = 948,["1914"] = 949,["1915"] = 949,["1916"] = 950,["1917"] = 950,["1918"] = 950,["1919"] = 950,["1920"] = 951,["1921"] = 951,["1922"] = 951,["1923"] = 951,["1924"] = 951,["1925"] = 951,["1926"] = 951,["1927"] = 951,["1928"] = 951,["1929"] = 951,["1930"] = 951,["1931"] = 949,["1932"] = 949,["1933"] = 949,["1934"] = 949,["1935"] = 949,["1936"] = 949,["1937"] = 949,["1938"] = 949,["1939"] = 949,["1940"] = 949,["1941"] = 949,["1942"] = 949,["1943"] = 949,["1944"] = 949,["1945"] = 949,["1946"] = 949,["1947"] = 949,["1948"] = 949,["1949"] = 949,["1950"] = 949,["1951"] = 949,["1952"] = 949,["1954"] = 942,["1955"] = 36,["1956"] = 37});
local ____exports = {}
local ____Arenas = require("Arenas")
local arenaCenter = ____Arenas.arenaCenter
local clearMap = ____Arenas.clearMap
local hubCenter = ____Arenas.hubCenter
local hubSpot = ____Arenas.hubSpot
local leash = ____Arenas.leash
local ownMap = ____Arenas.ownMap
local placeShops = ____Arenas.placeShops
local ARENA_HALF = ____Arenas.ARENA_HALF
local HUB_HALF = ____Arenas.HUB_HALF
local ____Bots = require("Bots")
local botBet = ____Bots.botBet
local botFight = ____Bots.botFight
local botLearn = ____Bots.botLearn
local BOT_NAMES = ____Bots.BOT_NAMES
local botPickDelay = ____Bots.botPickDelay
local botPrepare = ____Bots.botPrepare
local ____tstl_2Dutils = require("lib.tstl-utils")
local reloadable = ____tstl_2Dutils.reloadable
local ____config = require("logic.config")
local Config = ____config.Config
local ____neutral = require("logic.neutral")
local charmLevel = ____neutral.charmLevel
local readTiers = ____neutral.readTiers
local rollArtifacts = ____neutral.rollArtifacts
local rollCharms = ____neutral.rollCharms
local ____pool = require("logic.pool")
local ABILITY_POOL = ____pool.ABILITY_POOL
local HERO_POOL = ____pool.HERO_POOL
local LINKED = ____pool.LINKED
local OWN_EXTRA = ____pool.OWN_EXTRA
local ownerHero = ____pool.ownerHero
local ____rules = require("logic.rules")
local catchUpTomes = ____rules.catchUpTomes
local clampBet = ____rules.clampBet
local clearGold = ____rules.clearGold
local creepStats = ____rules.creepStats
local duelGold = ____rules.duelGold
local duelistStake = ____rules.duelistStake
local isDuelRound = ____rules.isDuelRound
local nextBossRound = ____rules.nextBossRound
local pickDuelists = ____rules.pickDuelists
local picksUnlocked = ____rules.picksUnlocked
local prepTime = ____rules.prepTime
local sample = ____rules.sample
local settleBets = ____rules.settleBets
local ____waves = require("logic.waves")
local ALL_WAVES = ____waves.ALL_WAVES
local BOSS_WAVE = ____waves.BOSS_WAVE
local rollWaves = ____waves.rollWaves
local ____modifier_ld = require("modifiers.modifier_ld")
local modifier_ld_enrage = ____modifier_ld.modifier_ld_enrage
local modifier_ld_rest = ____modifier_ld.modifier_ld_rest
local ____Player = require("Player")
local BotState = ____Player.BotState
local PlayerState = ____Player.PlayerState
local TEAMS = {
    DOTA_TEAM_GOODGUYS,
    DOTA_TEAM_BADGUYS,
    DOTA_TEAM_CUSTOM_1,
    DOTA_TEAM_CUSTOM_2,
    DOTA_TEAM_CUSTOM_3,
    DOTA_TEAM_CUSTOM_4,
    DOTA_TEAM_CUSTOM_5,
    DOTA_TEAM_CUSTOM_6
}
--- Герой-заготовка, пока игрок не выбрал своего.
local DUMMY = "npc_dota_hero_wisp"
local function rnd()
    return RandomFloat(0, 0.999999)
end
local function mark(____, kv, key)
    local ____tostring_3 = tostring
    local ____temp_2 = kv and kv[key]
    if ____temp_2 == nil then
        ____temp_2 = ""
    end
    return ____tostring_3(____temp_2) == "1"
end
--- Что остаётся у героя от него самого: таланты, врождённая и то, что открывают посох и осколок.
local function keepOwn(____, a)
    local kv = a:GetAbilityKeyValues()
    return __TS__StringStartsWith(
        a:GetAbilityName(),
        "special_bonus"
    ) or mark(nil, kv, "Innate") or mark(nil, kv, "IsGrantedByScepter") or mark(nil, kv, "IsGrantedByShard") or __TS__ArrayIncludes(
        OWN_EXTRA,
        a:GetAbilityName()
    )
end
local function flag(____, behavior, bit)
    return math.floor(behavior / bit) % 2 == 1
end
____exports.GameMode = __TS__Class()
local GameMode = ____exports.GameMode
GameMode.name = "GameMode"
function GameMode.prototype.____constructor(self)
    self.players = {}
    self.phase = "ban"
    self.round = 0
    self.endsAt = 0
    self.fightStart = 0
    self.betsOpen = false
    self.pool = ABILITY_POOL
    self.tiers = {}
    self.attrs = {}
    self.cleared = 0
    self.bannedHeroes = {}
    self.bannedAbilities = {}
    self.nextBoss = Config.firstBossRound
    self.winner = -1
    self.solo = false
    self.waves = {}
    self.started = false
    self.nextOrder = 0
    self.nextDamage = 0
    self.duelWin = -1
    self:configure()
    ListenToGameEvent(
        "game_rules_state_change",
        function() return self:OnStateChange() end,
        nil
    )
    ListenToGameEvent(
        "entity_killed",
        function(e) return self:OnKilled(e) end,
        nil
    )
    CustomGameEventManager:RegisterListener(
        "ld_choose",
        function(_, e) return self:Choose(e.PlayerID, e.index) end
    )
    CustomGameEventManager:RegisterListener(
        "ld_ban",
        function(_, e) return self:Ban(e.PlayerID, e.name) end
    )
    CustomGameEventManager:RegisterListener(
        "ld_swap",
        function(_, e) return self:Swap(e.PlayerID, e.a, e.b) end
    )
    CustomGameEventManager:RegisterListener(
        "ld_reroll",
        function(_, e) return self:Reroll(e.PlayerID) end
    )
    CustomGameEventManager:RegisterListener(
        "ld_bet",
        function(_, e) return self:PlaceBet(e.PlayerID, e.target, e.amount) end
    )
    CustomGameEventManager:RegisterListener(
        "ld_ready",
        function(_, e) return self:Ready(e.PlayerID) end
    )
    ListenToGameEvent(
        "entity_hurt",
        function(e) return self:OnHurt(e) end,
        nil
    )
end
function GameMode.Precache(context)
    PrecacheUnitByNameSync(DUMMY, context)
    local ____array_4 = __TS__SparseArrayNew(unpack(ALL_WAVES))
    __TS__SparseArrayPush(____array_4, BOSS_WAVE)
    for ____, w in ipairs({__TS__SparseArraySpread(____array_4)}) do
        PrecacheUnitByNameSync(w.unit, context)
        for ____, a in ipairs(w.abilities) do
            PrecacheItemByNameSync(a, context)
        end
    end
end
function GameMode.Activate()
    GameRules.Addon = __TS__New(____exports.GameMode)
end
function GameMode.prototype.configure(self)
    for ____, t in ipairs(TEAMS) do
        GameRules:SetCustomGameTeamMaxPlayers(t, 1)
    end
    local mode = GameRules:GetGameModeEntity()
    mode:SetCustomGameForceHero(DUMMY)
    mode:SetBuybackEnabled(false)
    mode:SetUseCustomHeroLevels(true)
    local xp = {}
    do
        local i = 1
        while i <= Config.maxHeroLevel do
            xp[i] = (i - 1) * 100
            i = i + 1
        end
    end
    mode:SetCustomXPRequiredToReachNextLevel(xp)
    mode:SetFreeCourierModeEnabled(false)
    mode:SetDaynightCycleDisabled(true)
    mode:SetFogOfWarDisabled(true)
    GameRules:SetUseUniversalShopMode(true)
    GameRules:SetSameHeroSelectionEnabled(true)
    GameRules:SetHeroSelectionTime(0)
    GameRules:SetStrategyTime(0)
    GameRules:SetShowcaseTime(0)
    GameRules:SetPreGameTime(5)
    GameRules:SetPostGameTime(60)
    GameRules:SetGoldPerTick(0)
    GameRules:SetStartingGold(Config.startGold)
    GameRules:SetHeroRespawnEnabled(false)
end
function GameMode.prototype.OnStateChange(self)
    local s = GameRules:State_Get()
    if s == DOTA_GAMERULES_STATE_CUSTOM_GAME_SETUP and IsInToolsMode() then
        Timers:CreateTimer(
            1,
            function() return GameRules:FinishCustomGameSetup() end
        )
    end
    if s == DOTA_GAMERULES_STATE_PRE_GAME then
        clearMap(nil)
        placeShops(nil)
        GameRules:SetTimeOfDay(0.4)
    end
    if s == DOTA_GAMERULES_STATE_GAME_IN_PROGRESS and not self.started then
        self:Start()
    end
end
function GameMode.prototype.Reload(self)
end
function GameMode.prototype.Start(self)
    self.started = true
    do
        local i = 0
        while i < DOTA_MAX_TEAM_PLAYERS do
            local id = i
            if PlayerResource:IsValidPlayer(id) and #self.players < Config.maxPlayers then
                local ____self_players_5 = self.players
                ____self_players_5[#____self_players_5 + 1] = __TS__New(PlayerState, id, #self.players)
            end
            i = i + 1
        end
    end
    if Config.botsWhenAlone and #self.players == 1 then
        self:AddBots()
    end
    self.solo = #self.players < 2
    local real = __TS__ArrayFilter(
        ABILITY_POOL,
        function(____, n)
            local kv = GetAbilityKeyValuesByName(n)
            return kv ~= nil and (next(kv)) ~= nil
        end
    )
    if #real > 200 then
        self.pool = real
    end
    for ____, t in ipairs(TEAMS) do
        GameRules:SetItemStockCount(1, t, "item_aghanims_shard", -1)
    end
    local function ups(____, n)
        local kv = GetAbilityKeyValuesByName(n)
        return (mark(nil, kv, "HasScepterUpgrade") and 1 or 0) + (mark(nil, kv, "HasShardUpgrade") and 2 or 0)
    end
    do
        local i = 0
        while i * 50 < #self.pool do
            local part = __TS__ArraySlice(self.pool, i * 50, i * 50 + 50)
            CustomNetTables:SetTableValue(
                "ld_pool",
                tostring(i),
                {
                    names = table.concat(part, ","),
                    ups = table.concat(
                        __TS__ArrayMap(part, ups),
                        ""
                    )
                }
            )
            i = i + 1
        end
    end
    self:ShareHeroes()
    for ____, p in ipairs(self.players) do
        self:Ask(p, "ban")
    end
    self:SetPhase("ban", Config.banTime)
    Timers:CreateTimer(function()
        self:Think()
        local ____temp_6
        if self.phase == "over" then
            ____temp_6 = nil
        else
            ____temp_6 = 0.25
        end
        return ____temp_6
    end)
end
function GameMode.prototype.ShareHeroes(self)
    local all = LoadKeyValues("scripts/npc/npc_heroes.txt")
    self.tiers = readTiers(
        nil,
        LoadKeyValues("scripts/npc/neutral_items.txt")
    )
    local base = all and all.npc_dota_hero_base
    for ____, name in ipairs(HERO_POOL) do
        local ____temp_13 = all and all[name]
        if ____temp_13 == nil then
            local ____opt_11 = LoadKeyValues(("scripts/npc/heroes/" .. name) .. ".txt")
            ____temp_13 = ____opt_11 and ____opt_11[name]
        end
        local h = ____temp_13
        local function n(____, key)
            return tonumber(h and h[key] or base and base[key] or 0) or 0
        end
        local attr = tostring(h and h.AttributePrimary or "")
        self.attrs[name] = __TS__StringIncludes(attr, "STRENGTH") and "strength" or (__TS__StringIncludes(attr, "AGILITY") and "agility" or (__TS__StringIncludes(attr, "INTELLECT") and "intelligence" or "all"))
        CustomNetTables:SetTableValue(
            "ld_heroes",
            name,
            {
                attr = self.attrs[name],
                str = n(nil, "AttributeBaseStrength"),
                strUp = n(nil, "AttributeStrengthGain"),
                agi = n(nil, "AttributeBaseAgility"),
                agiUp = n(nil, "AttributeAgilityGain"),
                int = n(nil, "AttributeBaseIntelligence"),
                intUp = n(nil, "AttributeIntelligenceGain"),
                speed = n(nil, "MovementSpeed"),
                range = n(nil, "AttackRange")
            }
        )
    end
end
function GameMode.prototype.Ban(self, id, name)
    local p = self:Get(id)
    local ____temp_22 = p == nil
    if not ____temp_22 then
        local ____opt_20 = p.choice
        ____temp_22 = (____opt_20 and ____opt_20.kind) ~= "ban"
    end
    if ____temp_22 then
        return
    end
    if __TS__ArrayIncludes(HERO_POOL, name) then
        if p.banHero ~= "" or __TS__ArrayIncludes(self.bannedHeroes, name) then
            return
        end
        p.banHero = name
        local ____self_bannedHeroes_23 = self.bannedHeroes
        ____self_bannedHeroes_23[#____self_bannedHeroes_23 + 1] = name
    elseif __TS__ArrayIncludes(self.pool, name) then
        if p.banAbility ~= "" or __TS__ArrayIncludes(self.bannedAbilities, name) then
            return
        end
        p.banAbility = name
        local ____self_bannedAbilities_24 = self.bannedAbilities
        ____self_bannedAbilities_24[#____self_bannedAbilities_24 + 1] = name
    else
        return
    end
    if p.banHero ~= "" and p.banAbility ~= "" then
        p.choice = nil
    end
    self:SyncChoice(p)
    self:Sync()
end
function GameMode.prototype.AddBots(self)
    local busy = __TS__ArrayMap(
        self.players,
        function(____, p) return p:team() end
    )
    local free = __TS__ArrayFilter(
        TEAMS,
        function(____, t) return not __TS__ArrayIncludes(busy, t) end
    )
    do
        local i = 0
        while #self.players < Config.maxPlayers do
            local ____self_players_25 = self.players
            ____self_players_25[#____self_players_25 + 1] = __TS__New(
                BotState,
                100 + i,
                #self.players,
                BOT_NAMES[i + 1],
                free[i + 1]
            )
            i = i + 1
        end
    end
end
function GameMode.prototype.Bots(self)
    return __TS__ArrayFilter(
        self.players,
        function(____, p) return p.bot and p.alive end
    )
end
function GameMode.prototype.ThinkBots(self, now)
    for ____, p in ipairs(self:Bots()) do
        if p.choice ~= nil then
            if p.pickAt == 0 then
                p.pickAt = now + botPickDelay(nil)
            elseif now >= p.pickAt then
                p.pickAt = 0
                if p.choice.kind == "ban" then
                    self:Ban(
                        p.id,
                        HERO_POOL[RandomInt(0, #HERO_POOL - 1) + 1]
                    )
                    self:Ban(
                        p.id,
                        self.pool[RandomInt(0, #self.pool - 1) + 1]
                    )
                else
                    self:Choose(
                        p.id,
                        RandomInt(0, #p.choice.options - 1)
                    )
                end
            end
        end
        local d = self.duel
        if self.phase == "prep" then
            if d ~= nil and self.betsOpen and p.bet == 0 and p.betAt > 0 and now >= p.betAt then
                p.betAt = 0
                local on, sum = unpack(botBet(nil, p, d.a, d.b))
                self:PlaceBet(p.id, on.id, sum)
            end
        elseif self.phase == "fight" and not p.done then
            local ____temp_26
            if d ~= nil and not d.over then
                ____temp_26 = p == d.a and d.b or (p == d.b and d.a or nil)
            else
                ____temp_26 = nil
            end
            local foe = ____temp_26
            botFight(nil, p, foe ~= nil and (foe.unit ~= nil and ({foe.unit}) or ({})) or p.creeps)
        end
    end
end
function GameMode.prototype.Ready(self, id)
    local p = self:Get(id)
    if p == nil or not p.alive or self.phase ~= "prep" then
        return
    end
    p.ready = not p.ready
    local now = GameRules:GetGameTime()
    if __TS__ArrayEvery(
        self:Alive(),
        function(____, x) return x.bot or x.ready or PlayerResource:GetConnectionState(x.id) ~= DOTA_CONNECTION_STATE_CONNECTED end
    ) then
        self.endsAt = math.min(self.endsAt, now + Config.readyCountdown)
    end
    self:Sync()
end
function GameMode.prototype.SetPhase(self, phase, time)
    self.phase = phase
    self.endsAt = GameRules:GetGameTime() + time
    self:Sync()
end
function GameMode.prototype.Think(self)
    local now = GameRules:GetGameTime()
    self:ThinkBots(now)
    if now >= self.nextDamage then
        self.nextDamage = now + 1
        self:SyncDamage()
    end
    if self.phase == "ban" then
        if now >= self.endsAt or __TS__ArrayEvery(
            self.players,
            function(____, p) return p.choice == nil end
        ) then
            for ____, p in ipairs(self.players) do
                p.choice = nil
                p.queue = {}
                self:Ask(p, "hero")
            end
            self:SetPhase("hero", Config.heroTime)
        end
    elseif self.phase == "hero" then
        if now >= self.endsAt then
            for ____, p in ipairs(self.players) do
                if p.choice ~= nil then
                    self:Choose(p.id, 0)
                end
            end
        end
        if __TS__ArrayEvery(
            self.players,
            function(____, p) return p.hero ~= "" end
        ) then
            self:Prepare()
        end
    elseif self.phase == "prep" then
        if self.betsOpen and now >= self.endsAt - 2 then
            self.betsOpen = false
            self:Sync()
        end
        local look = now >= self.nextOrder
        if look then
            self.nextOrder = now + 1
        end
        for ____, p in ipairs(self:Alive()) do
            if look then
                self:Aghanim(p)
            end
            local ____opt_27 = p.unit
            if ____opt_27 and ____opt_27:IsAlive() then
                leash(
                    nil,
                    p.unit,
                    hubCenter(nil),
                    HUB_HALF
                )
            end
        end
        if now >= self.endsAt then
            self:Fight()
        end
    elseif self.phase == "fight" then
        self:ThinkFight(now)
    end
end
function GameMode.prototype.Ask(self, p, kind)
    local ____p_queue_29 = p.queue
    ____p_queue_29[#____p_queue_29 + 1] = kind
    self:NextChoice(p)
end
function GameMode.prototype.NextChoice(self, p)
    while p.choice == nil and #p.queue > 0 do
        do
            local kind = table.remove(p.queue, 1)
            local options = {}
            if kind == "ban" then
                options = {"*"}
            end
            if kind == "hero" then
                local ____sample_32 = sample
                local ____HERO_POOL_31 = HERO_POOL
                local ____array_30 = __TS__SparseArrayNew(unpack(self.bannedHeroes))
                __TS__SparseArrayPush(
                    ____array_30,
                    unpack(self:TakenHeroes())
                )
                options = ____sample_32(
                    nil,
                    ____HERO_POOL_31,
                    {__TS__SparseArraySpread(____array_30)},
                    Config.heroChoices,
                    rnd
                )
            end
            if kind == "ability" then
                if #p.abilities >= p.slots then
                    goto __continue104
                end
                local ____array_33 = __TS__SparseArrayNew(unpack(p.abilities))
                __TS__SparseArrayPush(
                    ____array_33,
                    unpack(self.bannedAbilities)
                )
                local used = {__TS__SparseArraySpread(____array_33)}
                local own = sample(
                    nil,
                    __TS__ArrayFilter(
                        self.pool,
                        function(____, a) return ownerHero(nil, a) == p.hero end
                    ),
                    used,
                    1,
                    rnd
                )
                local ____array_37 = __TS__SparseArrayNew(unpack(own))
                local ____sample_36 = sample
                local ____self_pool_35 = self.pool
                local ____array_34 = __TS__SparseArrayNew(unpack(used))
                __TS__SparseArrayPush(
                    ____array_34,
                    unpack(own)
                )
                __TS__SparseArrayPush(
                    ____array_37,
                    unpack(____sample_36(
                        nil,
                        ____self_pool_35,
                        {__TS__SparseArraySpread(____array_34)},
                        Config.abilityChoices - #own,
                        rnd
                    ))
                )
                options = {__TS__SparseArraySpread(____array_37)}
            end
            local tier = self.tiers[p.crafts + 1]
            if kind == "craft" and tier ~= nil then
                local things = rollArtifacts(nil, tier, rnd)
                local ____p_40 = p
                local ____kind_39 = kind
                local ____array_38 = __TS__SparseArrayNew(unpack(things))
                __TS__SparseArrayPush(
                    ____array_38,
                    unpack(rollCharms(nil, tier, self.attrs[p.hero] or "all", rnd))
                )
                ____p_40.choice = {
                    kind = ____kind_39,
                    options = {__TS__SparseArraySpread(____array_38)},
                    reroll = false,
                    split = #things,
                    picked = {"", ""}
                }
                goto __continue104
            end
            if kind == "remove" then
                options = {unpack(p.abilities)}
            end
            if #options > 0 then
                p.choice = {kind = kind, options = options, reroll = kind == "hero"}
            end
        end
        ::__continue104::
    end
    self:SyncChoice(p)
end
function GameMode.prototype.TakenHeroes(self)
    local out = {}
    for ____, p in ipairs(self.players) do
        if p.hero ~= "" then
            out[#out + 1] = p.hero
        end
        local ____opt_41 = p.choice
        if (____opt_41 and ____opt_41.kind) == "hero" then
            __TS__ArrayPushArray(out, p.choice.options)
        end
    end
    return out
end
function GameMode.prototype.Choose(self, id, index)
    local p = self:Get(id)
    local c = p and p.choice
    local name = c and c.options[index + 1]
    if p == nil or c == nil or name == nil or c.kind == "ban" then
        return
    end
    if c.picked ~= nil then
        c.picked[(index < (c.split or 0) and 0 or 1) + 1] = name
        if c.picked[1] == "" or c.picked[2] == "" then
            self:SyncChoice(p)
            return
        end
    end
    p.choice = nil
    if c.kind == "hero" then
        self:GiveHero(p, name)
    end
    if c.kind == "ability" then
        self:GiveAbility(p, name)
    end
    if c.picked ~= nil then
        self:GiveNeutral(p, c.picked[1], c.picked[2])
    end
    if c.kind == "remove" then
        self:TakeAbility(p, name)
        __TS__ArrayUnshift(p.queue, "ability")
    end
    self:NextChoice(p)
    self:Sync()
end
function GameMode.prototype.Reroll(self, id)
    local p = self:Get(id)
    local c = p and p.choice
    if p == nil or c == nil or not c.reroll then
        return
    end
    c.reroll = false
    local keep = c.options[1]
    local ____sample_51 = sample
    local ____HERO_POOL_50 = HERO_POOL
    local ____array_49 = __TS__SparseArrayNew(unpack(self.bannedHeroes))
    __TS__SparseArrayPush(
        ____array_49,
        unpack(self:TakenHeroes())
    )
    __TS__SparseArrayPush(
        ____array_49,
        unpack(c.options)
    )
    c.options = {
        keep,
        unpack(____sample_51(
            nil,
            ____HERO_POOL_50,
            {__TS__SparseArraySpread(____array_49)},
            Config.heroChoices - 1,
            rnd
        ))
    }
    self:SyncChoice(p)
end
function GameMode.prototype.GiveHero(self, p, name)
    p.hero = name
    local ____PrecacheUnitByNameAsync_55 = PrecacheUnitByNameAsync
    local ____name_53 = name
    local function ____temp_54()
        local hero = p:swapHero(name)
        p.atHub = false
        do
            local i = hero:GetAbilityCount() - 1
            while i >= 0 do
                do
                    local a = hero:GetAbilityByIndex(i)
                    if a == nil or keepOwn(nil, a) then
                        goto __continue130
                    end
                    hero:RemoveAbility(a:GetAbilityName())
                end
                ::__continue130::
                i = i - 1
            end
        end
        hero:SetAbilityPoints(1)
        for ____, a in ipairs(p.abilities) do
            self:AttachAbility(hero, a)
        end
        if p.bot then
            botLearn(nil, p)
        end
        if self.phase == "fight" and not p.done then
            self:ToArena(p)
        else
            self:ToHub(p)
        end
    end
    local ____p_bot_52
    if p.bot then
        ____p_bot_52 = nil
    else
        ____p_bot_52 = p.id
    end
    ____PrecacheUnitByNameAsync_55(____name_53, ____temp_54, ____p_bot_52)
end
function GameMode.prototype.GiveAbility(self, p, name)
    local ____p_abilities_56 = p.abilities
    ____p_abilities_56[#____p_abilities_56 + 1] = name
    local ____PrecacheUnitByNameAsync_60 = PrecacheUnitByNameAsync
    local ____temp_58 = ownerHero(nil, name) or DUMMY
    local function ____temp_59()
        local h = p.unit
        if h ~= nil and h:GetUnitName() == p.hero and __TS__ArrayIncludes(p.abilities, name) then
            self:AttachAbility(h, name)
        end
        if p.bot then
            botLearn(nil, p)
        end
    end
    local ____p_bot_57
    if p.bot then
        ____p_bot_57 = nil
    else
        ____p_bot_57 = p.id
    end
    ____PrecacheUnitByNameAsync_60(____temp_58, ____temp_59, ____p_bot_57)
end
function GameMode.prototype.AttachAbility(self, hero, name)
    if hero:HasAbility(name) then
        return
    end
    local a = hero:AddAbility(name)
    if a == nil then
        print("[last_draft] нет способности: " .. name)
        return
    end
    a:SetHidden(false)
    for ____, extra in ipairs(LINKED[name] or ({})) do
        local ____opt_61 = hero:AddAbility(extra)
        if ____opt_61 ~= nil then
            ____opt_61:SetLevel(1)
        end
    end
end
function GameMode.prototype.Swap(self, id, a, b)
    local p = self:Get(id)
    local h = p and p.unit
    local x, y = p and p.abilities[a + 1], p and p.abilities[b + 1]
    if p == nil or h == nil or x == nil or y == nil or x == y then
        return
    end
    if self.phase ~= "prep" or not h:HasAbility(x) or not h:HasAbility(y) then
        return
    end
    h:SwapAbilities(x, y, true, true)
    p.abilities[a + 1] = y
    p.abilities[b + 1] = x
    self:Sync()
end
function GameMode.prototype.GiveNeutral(self, p, artifact, charm)
    local tier = self.tiers[p.crafts + 1]
    p.crafts = p.crafts + 1
    local h = p.unit
    if h == nil or tier == nil then
        return
    end
    for ____, slot in ipairs({16, 17}) do
        local old = h:GetItemInSlot(slot)
        if old ~= nil then
            h:RemoveItem(old)
        end
    end
    __TS__ArrayForEach(
        {artifact, charm},
        function(____, name, i)
            local item = h:AddItemByName(name)
            if item == nil then
                return
            end
            if i == 1 then
                item:SetLevel(charmLevel(nil, tier, charm))
            end
            local at = item:GetItemSlot()
            if at >= 0 and at ~= 16 + i then
                h:SwapItems(at, 16 + i)
            end
        end
    )
end
function GameMode.prototype.TakeAbility(self, p, name)
    p.abilities = __TS__ArrayFilter(
        p.abilities,
        function(____, a) return a ~= name end
    )
    local h = p.unit
    if h == nil then
        return
    end
    local a = h:FindAbilityByName(name)
    if a ~= nil then
        h:SetAbilityPoints(h:GetAbilityPoints() + a:GetLevel())
    end
    for ____, n in ipairs({
        name,
        unpack(LINKED[name] or ({}))
    }) do
        if h:HasAbility(n) then
            h:RemoveAbility(n)
        end
    end
end
function GameMode.prototype.UseTome(self, id, kind)
    local p = self:Get(id)
    if p == nil or not p.alive then
        return false
    end
    if kind == "slot" then
        if p.slots >= Config.maxAbilitySlots then
            return false
        end
        p.slots = p.slots + 1
        self:Ask(p, "ability")
        return true
    end
    if #p.abilities == 0 or p.choice ~= nil then
        return false
    end
    if kind == "random" then
        self:TakeAbility(
            p,
            p.abilities[RandomInt(0, #p.abilities - 1) + 1]
        )
        self:Ask(p, "ability")
    else
        self:Ask(p, "remove")
    end
    self:Sync()
    return true
end
function GameMode.prototype.WaveOf(self, round)
    while #self.waves < math.max(1, round) do
        __TS__ArrayPushArray(
            self.waves,
            rollWaves(nil, rnd)
        )
    end
    return self.waves[math.max(1, round)]
end
function GameMode.prototype.CurrentWave(self)
    return self:IsBoss() and BOSS_WAVE or self:WaveOf(self.round)
end
function GameMode.prototype.Stats(self)
    return creepStats(
        nil,
        math.max(1, self.round),
        self:IsBoss(),
        self:CurrentWave().crowd
    )
end
function GameMode.prototype.IsBoss(self)
    return self.round == self.nextBoss
end
function GameMode.prototype.Alive(self)
    return __TS__ArrayFilter(
        self.players,
        function(____, p) return p.alive end
    )
end
function GameMode.prototype.Prepare(self)
    self.round = self.round + 1
    if self.round > self.nextBoss then
        self.nextBoss = nextBossRound(nil, self.nextBoss, rnd)
    end
    local alive = self:Alive()
    self:Sweep()
    for ____, p in ipairs(self.players) do
        p.bet = 0
        p.betOn = -1
    end
    for ____, p in ipairs(alive) do
        p.done = false
        p.ready = false
        p.dealt = {}
        p.taken = {}
        p.hurt = true
        local want = picksUnlocked(nil, self.round)
        while p.granted < want do
            p.granted = p.granted + 1
            self:Ask(p, "ability")
        end
        local cost = Config.shardCost[p.crafts + 1]
        local ____temp_71 = cost ~= nil and self.tiers[p.crafts + 1] ~= nil and p.shards >= cost and not __TS__ArrayIncludes(p.queue, "craft")
        if ____temp_71 then
            local ____opt_69 = p.choice
            ____temp_71 = (____opt_69 and ____opt_69.kind) ~= "craft"
        end
        if ____temp_71 then
            p.shards = p.shards - cost
            self:Ask(p, "craft")
        end
        self:ToHub(p)
        local h = p.unit
        if h ~= nil and self.round > 1 and h:GetLevel() < Config.maxHeroLevel then
            h:HeroLevelUp(false)
        end
        if p.bot then
            local b = p
            b.betAt = GameRules:GetGameTime() + RandomFloat(3, 12)
            botPrepare(nil, b)
        end
    end
    if ownMap(nil) then
        GridNav:RegrowAllTrees()
    end
    self.duel = nil
    self.duelWin = -1
    if isDuelRound(
        nil,
        self.round,
        #alive,
        self:IsBoss()
    ) then
        local pair = pickDuelists(
            nil,
            __TS__ArrayMap(
                alive,
                function(____, p) return {id = p.id, duels = p.duels} end
            ),
            rnd
        )
        if pair ~= nil then
            self.duel = {
                a = self:Get(pair[1]),
                b = self:Get(pair[2]),
                over = false
            }
            self.betsOpen = #alive > 2
            if self.betsOpen then
                for ____, p in ipairs({self.duel.a, self.duel.b}) do
                    p.bet = duelistStake(nil, self.round)
                    p.betOn = p.id
                end
            end
        end
    end
    self:SetPhase(
        "prep",
        prepTime(nil, self.round)
    )
end
function GameMode.prototype.Sweep(self)
    local all = FindUnitsInRadius(
        DOTA_TEAM_NEUTRALS,
        Vector(0, 0, 0),
        nil,
        -1,
        DOTA_UNIT_TARGET_TEAM_BOTH,
        DOTA_UNIT_TARGET_ALL,
        DOTA_UNIT_TARGET_FLAG_INVULNERABLE + DOTA_UNIT_TARGET_FLAG_OUT_OF_WORLD + DOTA_UNIT_TARGET_FLAG_MAGIC_IMMUNE_ENEMIES,
        FIND_ANY_ORDER,
        false
    )
    for ____, u in ipairs(all) do
        do
            if u:IsNull() or u:IsRealHero() and __TS__ArraySome(
                self.players,
                function(____, p) return p.unit == u end
            ) or u:IsCourier() then
                goto __continue197
            end
            if u:IsIllusion() or u:IsSummoned() or u:IsDominated() or __TS__StringStartsWith(
                u:GetUnitName(),
                "npc_ld_"
            ) then
                UTIL_Remove(u)
            end
        end
        ::__continue197::
    end
    for ____, p in ipairs(self.players) do
        p.creeps = {}
    end
end
function GameMode.prototype.Shield(self, h, duration)
    h:RemoveModifierByName(modifier_ld_rest.name)
    modifier_ld_rest:apply(h, h, nil, duration == nil and ({}) or ({duration = duration}))
end
function GameMode.prototype.Move(self, p, h, to)
    h:Stop()
    ProjectileManager:ProjectileDodge(h)
    FindClearSpaceForUnit(h, to, true)
    self:Look(p, h)
end
function GameMode.prototype.ToArena(self, p)
    local h = p.unit
    if h == nil or p.hero == "" then
        return
    end
    self:Move(
        p,
        h,
        arenaCenter(nil, p.arena)
    )
end
function GameMode.prototype.ToHub(self, p)
    local h = p.unit
    if h == nil or p.hero == "" then
        return
    end
    if not h:IsAlive() then
        h:RespawnHero(false, false)
    end
    h:SetHealth(h:GetMaxHealth())
    h:SetMana(h:GetMaxMana())
    self:Shield(h)
    if p.atHub then
        return
    end
    p.atHub = true
    self:Move(
        p,
        h,
        hubSpot(nil, p.arena)
    )
end
function GameMode.prototype.Look(self, p, h)
    Timers:CreateTimer(
        0.1,
        function()
            local ____p_bot_72
            if p.bot then
                ____p_bot_72 = nil
            else
                ____p_bot_72 = PlayerResource:GetPlayer(p.id)
            end
            local pl = ____p_bot_72
            if pl ~= nil and not h:IsNull() then
                CustomGameEventManager:Send_ServerToPlayer(
                    pl,
                    "ld_look",
                    {ent = h:entindex()}
                )
            end
        end
    )
end
function GameMode.prototype.Fight(self)
    self.betsOpen = false
    self.cleared = 0
    self.fightStart = GameRules:GetGameTime()
    self.nextOrder = 0
    self:SetPhase("fight", Config.enrageAfter)
    local d = self.duel
    if d ~= nil then
        for ____, x in ipairs({d.a, d.b}) do
            local sum = __TS__ArrayReduce(
                self.players,
                function(____, n, p) return n + (p.betOn == x.id and p.bet or 0) end,
                0
            )
            if sum > 0 then
                self:ToastAll("staked", sum, x.hero)
            end
        end
    end
    for ____, p in ipairs(self:Alive()) do
        do
            local h = p.unit
            if h == nil then
                p.done = true
            end
            if h == nil then
                goto __continue221
            end
            h:RemoveModifierByName(modifier_ld_rest.name)
            p.atHub = false
            if d ~= nil and (p == d.a or p == d.b) then
                p.duels = p.duels + 1
                local side = p == d.a and -1 or 1
                self:Move(
                    p,
                    h,
                    arenaCenter(nil, d.a.arena) + Vector(side * 450, 0, 0)
                )
            else
                self:ToArena(p)
                self:Spawn(p)
            end
        end
        ::__continue221::
    end
end
function GameMode.prototype.Spawn(self, p)
    local wave = self:CurrentWave()
    local st = self:Stats()
    local c = arenaCenter(nil, p.arena)
    do
        local i = 0
        while i < st.count do
            do
                local a = i / st.count * 2 * math.pi
                local r = ARENA_HALF * 0.8
                local u = CreateUnitByName(
                    wave.unit,
                    c + Vector(
                        math.cos(a) * r,
                        math.sin(a) * r,
                        0
                    ),
                    true,
                    nil,
                    nil,
                    DOTA_TEAM_NEUTRALS
                )
                if u == nil then
                    goto __continue228
                end
                u:SetBaseMaxHealth(st.health)
                u:SetMaxHealth(st.health)
                u:SetHealth(st.health)
                u:SetBaseDamageMin(math.floor(st.damage * 0.9))
                u:SetBaseDamageMax(math.ceil(st.damage * 1.1))
                u:SetPhysicalArmorBaseValue(st.armor)
                u:SetMinimumGoldBounty(0)
                u:SetMaximumGoldBounty(0)
                u:SetDeathXP(0)
                u:SetAcquisitionRange(3000)
                for ____, n in ipairs(wave.abilities) do
                    local ____opt_73 = u:FindAbilityByName(n) or u:AddAbility(n)
                    if ____opt_73 ~= nil then
                        ____opt_73:SetLevel(1)
                    end
                end
                local ____p_creeps_75 = p.creeps
                ____p_creeps_75[#____p_creeps_75 + 1] = u
            end
            ::__continue228::
            i = i + 1
        end
    end
    if #p.creeps == 0 then
        self:WinRound(p)
    end
end
function GameMode.prototype.ThinkFight(self, now)
    local elapsed = now - self.fightStart
    local reorder = now >= self.nextOrder
    if reorder then
        self.nextOrder = now + 1
    end
    for ____, p in ipairs(self:Alive()) do
        local h = p.unit
        local inDuel = self.duel ~= nil and not self.duel.over and (p == self.duel.a or p == self.duel.b)
        if h ~= nil and h:IsAlive() then
            if p.done then
                leash(
                    nil,
                    h,
                    hubCenter(nil),
                    HUB_HALF
                )
            else
                leash(
                    nil,
                    h,
                    arenaCenter(nil, inDuel and self.duel.a.arena or p.arena),
                    ARENA_HALF
                )
            end
        end
        if h ~= nil then
            h:RemoveModifierByName("modifier_fountain_invulnerability")
        end
        local fighting = h ~= nil and h:IsAlive() and not p.done and not inDuel
        if reorder then
            self:Aghanim(p)
        end
        for ____, u in ipairs({unpack(p.creeps)}) do
            if u:IsNull() or u:GetTeamNumber() ~= DOTA_TEAM_NEUTRALS then
                self:CreepDown(p, u)
            end
        end
        if reorder and fighting and #p.creeps > 0 then
            self:CreepSkills(p, h, elapsed)
        end
        for ____, u in ipairs(p.creeps) do
            do
                if u:IsNull() or not u:IsAlive() then
                    goto __continue244
                end
                leash(
                    nil,
                    u,
                    arenaCenter(nil, p.arena),
                    ARENA_HALF
                )
                if reorder and h ~= nil and h:IsAlive() and not u:IsAttacking() and u:GetAggroTarget() == nil then
                    ExecuteOrderFromTable({
                        UnitIndex = u:entindex(),
                        OrderType = DOTA_UNIT_ORDER_ATTACK_MOVE,
                        Position = h:GetAbsOrigin()
                    })
                end
                local rage = math.floor(elapsed - Config.enrageAfter)
                if rage > 0 then
                    modifier_ld_enrage:apply(u, u):SetStackCount(rage)
                end
            end
            ::__continue244::
        end
    end
    local d = self.duel
    if d ~= nil and not d.over and elapsed > Config.duelLimit then
        self:DuelTimeout(d.a, d.b)
    end
    if __TS__ArrayEvery(
        self:Alive(),
        function(____, p) return p.done end
    ) then
        self:EndRound()
    end
end
function GameMode.prototype.CreepSkills(self, p, h, elapsed)
    local lead = p.creeps[1]
    if self.round >= Config.trueSightRound then
        h:AddNewModifier(lead, nil, "modifier_truesight", {duration = 1.5})
    end
    if elapsed > Config.burnAfter then
        ApplyDamage({
            victim = h,
            attacker = lead,
            damage = h:GetMaxHealth() * Config.burnShare,
            damage_type = DAMAGE_TYPE_PURE,
            damage_flags = DOTA_DAMAGE_FLAG_BYPASSES_INVULNERABILITY + DOTA_DAMAGE_FLAG_HPLOSS + DOTA_DAMAGE_FLAG_NO_SPELL_AMPLIFICATION
        })
        if not h:IsAlive() then
            return
        end
    end
    if h:IsInvulnerable() then
        return
    end
    local casts = 0
    for ____, u in ipairs(p.creeps) do
        do
            if casts >= 2 then
                return
            end
            if u:IsNull() or not u:IsAlive() or u:IsStunned() or u:IsSilenced() or RandomInt(1, 100) > 30 then
                goto __continue258
            end
            if (u:GetAbsOrigin() - h:GetAbsOrigin()):Length2D() > 600 then
                goto __continue258
            end
            local order = self:CreepOrder(u, h)
            if order == nil then
                goto __continue258
            end
            ExecuteOrderFromTable(order)
            casts = casts + 1
        end
        ::__continue258::
    end
end
function GameMode.prototype.CreepOrder(self, u, h)
    for ____, n in ipairs(self:CurrentWave().abilities) do
        local a = u:FindAbilityByName(n)
        local b = a ~= nil and a:IsFullyCastable() and a:GetBehaviorInt() or DOTA_ABILITY_BEHAVIOR_PASSIVE
        if a ~= nil and not flag(nil, b, DOTA_ABILITY_BEHAVIOR_PASSIVE) then
            local order = {
                UnitIndex = u:entindex(),
                OrderType = DOTA_UNIT_ORDER_CAST_NO_TARGET,
                AbilityIndex = a:entindex()
            }
            if flag(nil, b, DOTA_ABILITY_BEHAVIOR_POINT) then
                order.OrderType = DOTA_UNIT_ORDER_CAST_POSITION
                order.Position = h:GetAbsOrigin()
                return order
            end
            if flag(nil, b, DOTA_ABILITY_BEHAVIOR_UNIT_TARGET) then
                order.OrderType = DOTA_UNIT_ORDER_CAST_TARGET
                order.TargetIndex = h:entindex()
                return order
            end
            if (u:GetAbsOrigin() - h:GetAbsOrigin()):Length2D() <= 250 then
                return order
            end
        end
    end
    return nil
end
function GameMode.prototype.Aghanim(self, p)
    local h = p.unit
    if h == nil or p.hero == "" then
        return
    end
    local scepter = h:HasScepter()
    local shard = h:HasModifier("modifier_item_aghanims_shard")
    if not scepter and not shard then
        return
    end
    do
        local i = 0
        while i < h:GetAbilityCount() do
            do
                local a = h:GetAbilityByIndex(i)
                if a == nil or __TS__ArrayIncludes(
                    p.opened,
                    a:GetAbilityName()
                ) or __TS__ArrayIncludes(
                    p.abilities,
                    a:GetAbilityName()
                ) then
                    goto __continue274
                end
                local kv = a:GetAbilityKeyValues()
                if not (scepter and mark(nil, kv, "IsGrantedByScepter")) and not (shard and mark(nil, kv, "IsGrantedByShard")) then
                    goto __continue274
                end
                local ____p_opened_78 = p.opened
                ____p_opened_78[#____p_opened_78 + 1] = a:GetAbilityName()
                a:SetHidden(false)
                if a:GetLevel() < 1 then
                    a:SetLevel(1)
                end
            end
            ::__continue274::
            i = i + 1
        end
    end
end
function GameMode.prototype.CreepDown(self, p, u)
    local i = __TS__ArrayIndexOf(p.creeps, u)
    if i < 0 then
        return
    end
    __TS__ArraySplice(p.creeps, i, 1)
    p:giveGold(self:Stats().bounty)
    self:Sync()
    if #p.creeps == 0 and not p.done then
        self:WinRound(p)
    end
end
function GameMode.prototype.DuelTimeout(self, a, b)
    local function share(____, p)
        return p.unit ~= nil and p.unit:IsAlive() and p.unit:GetHealthPercent() or 0
    end
    self:EndDuel(share(nil, a) >= share(nil, b) and a or b)
end
function GameMode.prototype.OnKilled(self, e)
    if self.phase ~= "fight" then
        return
    end
    local dead = EntIndexToHScript(e.entindex_killed)
    if dead == nil then
        return
    end
    if dead:IsRealHero() then
        if dead:IsReincarnating() then
            return
        end
        local p = __TS__ArrayFind(
            self.players,
            function(____, x) return x.unit == dead end
        )
        if p == nil or p.done or not p.alive or p.unit ~= dead then
            return
        end
        local d = self.duel
        if d ~= nil and not d.over and (p == d.a or p == d.b) then
            self:EndDuel(p == d.a and d.b or d.a)
        else
            self:FailRound(p)
        end
        return
    end
    for ____, p in ipairs(self.players) do
        if __TS__ArrayIncludes(p.creeps, dead) then
            return self:CreepDown(p, dead)
        end
    end
end
function GameMode.prototype.Rest(self, p)
    p.done = true
    local h = p.unit
    if h ~= nil and h:IsAlive() then
        self:Shield(h)
    end
    local round = self.round
    if p.alive then
        Timers:CreateTimer(
            1.5,
            function()
                if self.round == round and self.phase == "fight" and p.done and p.alive then
                    self:ToHub(p)
                end
            end
        )
    end
    self:Sync()
end
function GameMode.prototype.WinRound(self, p)
    local ____clearGold_83 = clearGold
    local ____self_round_82 = self.round
    local ____self_79, ____cleared_80 = self, "cleared"
    local ____self_cleared_81 = ____self_79[____cleared_80]
    ____self_79[____cleared_80] = ____self_cleared_81 + 1
    local g = ____clearGold_83(nil, ____self_round_82, ____self_cleared_81)
    p:giveGold(g)
    p.shards = p.shards + Config.shardsPerWave
    self:ToastAll("clear", g, "", p.id)
    self:Rest(p)
end
function GameMode.prototype.FailRound(self, p)
    p.aegis = p.aegis - 1
    if p.aegis >= 0 then
        self:Toast(p, "life", p.aegis)
        self:Sync()
        local round = self.round
        Timers:CreateTimer(
            Config.aegisDelay,
            function()
                local h = p.unit
                if h == nil or self.round ~= round or self.phase ~= "fight" or p.done or not p.alive or h:IsAlive() then
                    return
                end
                h:RespawnHero(false, false)
                h:SetHealth(h:GetMaxHealth())
                h:SetMana(h:GetMaxMana())
                self:Shield(h, Config.aegisShield)
                self:Move(
                    p,
                    h,
                    arenaCenter(nil, p.arena)
                )
            end
        )
        return
    end
    for ____, u in ipairs(p.creeps) do
        if not u:IsNull() then
            UTIL_Remove(u)
        end
    end
    p.creeps = {}
    p.place = #self:Alive()
    p.alive = false
    p.done = true
    p.choice = nil
    p.queue = {}
    self:SyncChoice(p)
    self:ToastAll("out", p.place, p.hero)
    self:Rest(p)
end
function GameMode.prototype.EndDuel(self, win)
    local d = self.duel
    if d == nil or d.over then
        return
    end
    d.over = true
    self.duelWin = win.id
    local lose = win == d.a and d.b or d.a
    local pool = 0
    for ____, p in ipairs(self.players) do
        pool = pool + p.bet
    end
    local g = duelGold(
        nil,
        self.round,
        win:worth(),
        lose:worth(),
        pool
    )
    win:giveGold(g)
    local wh = win.unit
    if wh ~= nil and wh:GetLevel() < Config.maxHeroLevel then
        wh:HeroLevelUp(true)
    end
    local bets = __TS__ArrayMap(
        __TS__ArrayFilter(
            self.players,
            function(____, p) return p.bet > 0 end
        ),
        function(____, p) return {player = p.id, target = p.betOn, amount = p.bet} end
    )
    local paid = settleBets(nil, bets, win.id, self.round)
    for ____, b in ipairs(bets) do
        do
            local p = self:Get(b.player)
            local won = __TS__ArrayFind(
                paid,
                function(____, x) return x.player == b.player end
            )
            if won ~= nil then
                p:giveGold(won.amount)
            end
            if p == d.a or p == d.b then
                goto __continue315
            end
            self:Toast(p, won ~= nil and "bet_win" or "bet_lose", won ~= nil and won.amount or b.amount)
        end
        ::__continue315::
    end
    self:ToastAll("duel", g, win.hero)
    win.shards = win.shards + Config.shardsPerWave
    lose.shards = lose.shards + Config.shardsPerWave
    self:Rest(win)
    self:Rest(lose)
end
function GameMode.prototype.EndRound(self)
    local alive = self:Alive()
    local people = #__TS__ArrayFilter(
        alive,
        function(____, p) return not p.bot end
    )
    if people == 0 and #alive > 1 and __TS__ArraySome(
        self.players,
        function(____, p) return p.bot end
    ) then
        __TS__ArrayForEach(
            __TS__ArraySort(
                {unpack(alive)},
                function(____, a, b) return b:worth() - a:worth() end
            ),
            function(____, p, i)
                p.place = i + 1
                p.alive = i == 0
            end
        )
        __TS__ArraySplice(
            alive,
            0,
            #alive,
            unpack(self:Alive())
        )
    end
    if #alive == 0 or not self.solo and #alive == 1 then
        local best = alive[1] or __TS__ArrayReduce(
            self.players,
            function(____, a, b) return b.place <= a.place and b or a end
        )
        best.place = 1
        self.winner = best.id
        self.phase = "over"
        self:Sync()
        Timers:CreateTimer(
            Config.resultsTime,
            function() return GameRules:SetGameWinner(best:team()) end
        )
        return
    end
    if self.round % Config.tomesEvery == 0 then
        self:CatchUp(alive)
    end
    self:Prepare()
end
function GameMode.prototype.CatchUp(self, alive)
    local order = __TS__ArraySort(
        {unpack(alive)},
        function(____, a, b) return b:worth() - a:worth() end
    )
    __TS__ArrayForEach(
        order,
        function(____, p, i)
            local t = catchUpTomes(nil, i + 1, #order)
            do
                local k = 0
                while k < t.random do
                    local ____opt_84 = p.unit
                    if ____opt_84 ~= nil then
                        ____opt_84:AddItemByName("item_ld_tome_random")
                    end
                    k = k + 1
                end
            end
            do
                local k = 0
                while k < t.chosen do
                    local ____opt_86 = p.unit
                    if ____opt_86 ~= nil then
                        ____opt_86:AddItemByName("item_ld_tome_chosen")
                    end
                    k = k + 1
                end
            end
            if t.random + t.chosen > 0 then
                self:Toast(p, "tomes", t.random + t.chosen)
            end
        end
    )
end
function GameMode.prototype.OnHurt(self, e)
    if self.phase ~= "fight" or e.damage <= 0 then
        return
    end
    local victim = EntIndexToHScript(e.entindex_killed)
    local ____temp_88
    if e.entindex_attacker ~= nil then
        ____temp_88 = EntIndexToHScript(e.entindex_attacker)
    else
        ____temp_88 = nil
    end
    local attacker = ____temp_88
    local ____temp_89
    if e.entindex_inflictor ~= nil then
        ____temp_89 = EntIndexToHScript(e.entindex_inflictor)
    else
        ____temp_89 = nil
    end
    local source = ____temp_89
    local name = source ~= nil and source.GetAbilityName ~= nil and source:GetAbilityName() or "attack"
    local function add(____, t)
        local ____temp_90 = (t[name] or 0) + e.damage
        t[name] = ____temp_90
        return ____temp_90
    end
    for ____, p in ipairs(self.players) do
        do
            if p.bot then
                goto __continue339
            end
            local mine = attacker ~= nil and (attacker == p.unit or attacker.GetPlayerOwnerID ~= nil and attacker:GetPlayerOwnerID() == p.id)
            if mine and victim ~= p.unit then
                add(nil, p.dealt)
                p.hurt = true
            end
            if victim ~= nil and victim == p.unit then
                add(nil, p.taken)
                p.hurt = true
            end
        end
        ::__continue339::
    end
end
function GameMode.prototype.SyncDamage(self)
    local function pack(____, t)
        return table.concat(
            __TS__ArrayMap(
                __TS__ArraySlice(
                    __TS__ArraySort(
                        __TS__ObjectEntries(t),
                        function(____, a, b) return b[2] - a[2] end
                    ),
                    0,
                    7
                ),
                function(____, ____bindingPattern0)
                    local v
                    local k
                    k = ____bindingPattern0[1]
                    v = ____bindingPattern0[2]
                    return (k .. ":") .. tostring(math.floor(v))
                end
            ),
            ","
        )
    end
    local function sum(____, t)
        return math.floor(__TS__ArrayReduce(
            __TS__ObjectValues(t),
            function(____, a, b) return a + b end,
            0
        ))
    end
    for ____, p in ipairs(self.players) do
        do
            if p.bot or not p.hurt then
                goto __continue350
            end
            p.hurt = false
            CustomNetTables:SetTableValue(
                "ld_damage",
                tostring(p.id),
                {
                    dealt = pack(nil, p.dealt),
                    taken = pack(nil, p.taken),
                    dealtSum = sum(nil, p.dealt),
                    takenSum = sum(nil, p.taken)
                }
            )
        end
        ::__continue350::
    end
end
function GameMode.prototype.PlaceBet(self, id, target, amount)
    local p = self:Get(id)
    local d = self.duel
    if p == nil or d == nil or not self.betsOpen or not p.alive or p == d.a or p == d.b then
        return
    end
    if amount == 0 then
        p:giveGold(p.bet)
        p.bet = 0
        p.betOn = -1
        self:Sync()
        return
    end
    if target ~= d.a.id and target ~= d.b.id then
        return
    end
    if p.bet > 0 and p.betOn ~= target then
        return
    end
    local sum = math.min(
        math.floor(amount),
        clampBet(
            nil,
            p:getGold() + p.bet,
            1000000000
        ) - p.bet
    )
    if sum <= 0 or not p:spend(sum) then
        return
    end
    p.bet = p.bet + sum
    p.betOn = target
    self:Sync()
end
function GameMode.prototype.Get(self, id)
    return __TS__ArrayFind(
        self.players,
        function(____, p) return p.id == id end
    )
end
function GameMode.prototype.Toast(self, p, text, value, name)
    if name == nil then
        name = ""
    end
    local ____p_bot_91
    if p.bot then
        ____p_bot_91 = nil
    else
        ____p_bot_91 = PlayerResource:GetPlayer(p.id)
    end
    local pl = ____p_bot_91
    if pl ~= nil then
        CustomGameEventManager:Send_ServerToPlayer(pl, "ld_toast", {text = text, value = value, name = name, who = p.id})
    end
end
function GameMode.prototype.ToastAll(self, text, value, name, who)
    if who == nil then
        who = -1
    end
    CustomGameEventManager:Send_ServerToAllClients("ld_toast", {text = text, value = value, name = name, who = who})
end
function GameMode.prototype.CharmStats(self, p, name)
    local tier = self.tiers[p.crafts + 1]
    local ____opt_92 = GetAbilityKeyValuesByName(name)
    local values = ____opt_92 and ____opt_92.AbilityValues
    if tier == nil or values == nil then
        return ""
    end
    local level = charmLevel(nil, tier, name)
    local out = {}
    for key, raw in pairs(values) do
        local ____temp_94
        if type(raw) == "table" then
            ____temp_94 = raw.value
        else
            ____temp_94 = raw
        end
        local v = ____temp_94
        local ____tostring_96 = tostring
        local ____v_95 = v
        if ____v_95 == nil then
            ____v_95 = ""
        end
        local steps = __TS__ArrayFilter(
            __TS__StringSplit(
                ____tostring_96(____v_95),
                " "
            ),
            function(____, x) return x ~= "" end
        )
        local n = tonumber(steps[math.min(level, #steps)])
        if n ~= nil and n ~= 0 then
            out[#out + 1] = (key .. "=") .. tostring(math.floor(n * 100 + 0.5) / 100)
        end
    end
    __TS__ArraySort(out)
    return table.concat(out, ";")
end
function GameMode.prototype.SyncChoice(self, p)
    local c = p.choice
    local ____CustomNetTables_SetTableValue_116 = CustomNetTables.SetTableValue
    local ____tostring_result_115 = tostring(p.id)
    local ____temp_112 = c and c.kind or "none"
    local ____temp_113 = (c and c.kind) == "ban" and (p.banHero .. ",") .. p.banAbility or table.concat(c and c.options or ({}), ",")
    local ____temp_114 = #p.queue
    local ____temp_105 = c and c.reroll
    if ____temp_105 == nil then
        ____temp_105 = false
    end
    ____CustomNetTables_SetTableValue_116(
        CustomNetTables,
        "ld_choice",
        ____tostring_result_115,
        {
            kind = ____temp_112,
            options = ____temp_113,
            left = ____temp_114,
            reroll = ____temp_105,
            tier = p.crafts + 1,
            split = c and c.split or 0,
            picked = __TS__ArrayJoin(c and c.picked or ({}), ","),
            stats = (c and c.split) ~= nil and table.concat(
                __TS__ArrayMap(
                    __TS__ArraySlice(c.options, c.split),
                    function(____, n) return self:CharmStats(p, n) end
                ),
                "|"
            ) or ""
        }
    )
end
function GameMode.prototype.Sync(self)
    local ____CustomNetTables_SetTableValue_128 = CustomNetTables.SetTableValue
    local ____self_phase_122 = self.phase
    local ____self_round_123 = self.round
    local ____self_endsAt_124 = self.endsAt
    local ____temp_125 = self:IsBoss() and "boss" or "creeps"
    local ____opt_117 = self.duel
    local ____temp_126 = ____opt_117 and ____opt_117.a.id or -1
    local ____opt_119 = self.duel
    local ____temp_127 = ____opt_119 and ____opt_119.b.id or -1
    local ____array_121 = __TS__SparseArrayNew(unpack(self.bannedHeroes))
    __TS__SparseArrayPush(
        ____array_121,
        unpack(self.bannedAbilities)
    )
    ____CustomNetTables_SetTableValue_128(
        CustomNetTables,
        "ld_game",
        "state",
        {
            phase = ____self_phase_122,
            round = ____self_round_123,
            endsAt = ____self_endsAt_124,
            kind = ____temp_125,
            duelA = ____temp_126,
            duelB = ____temp_127,
            bans = table.concat(
                {__TS__SparseArraySpread(____array_121)},
                ","
            ),
            betsOpen = self.betsOpen,
            winner = self.winner,
            duelWin = self.duelWin,
            wave = self:CurrentWave().unit,
            waveSize = self:Stats().count,
            waveSkills = table.concat(
                self:CurrentWave().abilities,
                ","
            )
        }
    )
    for ____, p in ipairs(self.players) do
        local ____CustomNetTables_SetTableValue_146 = CustomNetTables.SetTableValue
        local ____tostring_result_145 = tostring(p.id)
        local ____p_alive_131 = p.alive
        local ____math_max_result_132 = math.max(0, p.aegis)
        local ____p_place_133 = p.place
        local ____temp_134 = p:worth()
        local ____p_done_135 = p.done
        local ____p_hero_136 = p.hero
        local ____table_concat_result_137 = table.concat(p.abilities, ",")
        local ____p_bet_138 = p.bet
        local ____p_betOn_139 = p.betOn
        local ____temp_140 = p:name()
        local ____temp_141 = p.ready or p.bot
        local ____p_shards_142 = p.shards
        local ____temp_143 = self.tiers[p.crafts + 1] ~= nil and (Config.shardCost[p.crafts + 1] or 0) or 0
        local ____temp_144 = #p.creeps
        local ____opt_129 = p.unit
        ____CustomNetTables_SetTableValue_146(
            CustomNetTables,
            "ld_players",
            ____tostring_result_145,
            {
                alive = ____p_alive_131,
                aegis = ____math_max_result_132,
                place = ____p_place_133,
                worth = ____temp_134,
                done = ____p_done_135,
                hero = ____p_hero_136,
                abilities = ____table_concat_result_137,
                bet = ____p_bet_138,
                betOn = ____p_betOn_139,
                name = ____temp_140,
                ready = ____temp_141,
                shards = ____p_shards_142,
                shardCost = ____temp_143,
                creeps = ____temp_144,
                ent = ____opt_129 and ____opt_129:entindex() or -1
            }
        )
    end
end
GameMode = __TS__Decorate(GameMode, GameMode, {reloadable}, {kind = "class", name = "GameMode"})
____exports.GameMode = GameMode
return ____exports
