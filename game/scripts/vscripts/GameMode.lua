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
local __TS__Decorate = ____lualib.__TS__Decorate
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["29"] = 1,["30"] = 1,["31"] = 1,["32"] = 1,["33"] = 1,["34"] = 1,["35"] = 1,["36"] = 1,["37"] = 1,["38"] = 1,["39"] = 2,["40"] = 2,["41"] = 2,["42"] = 2,["43"] = 2,["44"] = 2,["45"] = 2,["46"] = 3,["47"] = 3,["48"] = 4,["49"] = 4,["50"] = 5,["51"] = 5,["52"] = 5,["53"] = 5,["54"] = 5,["55"] = 6,["56"] = 6,["57"] = 6,["58"] = 6,["59"] = 6,["60"] = 6,["61"] = 7,["62"] = 8,["63"] = 8,["64"] = 8,["65"] = 8,["66"] = 8,["67"] = 8,["68"] = 8,["69"] = 8,["70"] = 8,["71"] = 8,["72"] = 8,["73"] = 8,["74"] = 8,["75"] = 10,["76"] = 10,["77"] = 10,["78"] = 10,["79"] = 11,["80"] = 11,["81"] = 11,["82"] = 12,["83"] = 12,["84"] = 12,["85"] = 20,["86"] = 20,["87"] = 20,["88"] = 20,["89"] = 20,["90"] = 20,["91"] = 20,["92"] = 20,["93"] = 20,["94"] = 20,["96"] = 25,["97"] = 26,["98"] = 26,["99"] = 26,["100"] = 28,["101"] = 28,["102"] = 28,["103"] = 28,["104"] = 28,["106"] = 28,["107"] = 28,["109"] = 30,["110"] = 31,["111"] = 32,["112"] = 32,["113"] = 32,["114"] = 32,["115"] = 32,["116"] = 32,["117"] = 32,["118"] = 30,["119"] = 34,["120"] = 34,["121"] = 34,["122"] = 36,["123"] = 37,["124"] = 36,["126"] = 38,["127"] = 39,["128"] = 40,["129"] = 41,["130"] = 42,["131"] = 44,["132"] = 45,["133"] = 46,["134"] = 47,["135"] = 49,["136"] = 50,["137"] = 51,["138"] = 52,["139"] = 53,["140"] = 54,["141"] = 55,["142"] = 56,["143"] = 57,["144"] = 58,["145"] = 60,["146"] = 75,["147"] = 76,["148"] = 76,["149"] = 76,["150"] = 76,["151"] = 76,["152"] = 77,["153"] = 77,["154"] = 77,["155"] = 77,["156"] = 77,["157"] = 78,["158"] = 78,["159"] = 78,["160"] = 78,["161"] = 79,["162"] = 79,["163"] = 79,["164"] = 79,["165"] = 80,["166"] = 80,["167"] = 80,["168"] = 80,["169"] = 81,["170"] = 81,["171"] = 81,["172"] = 81,["173"] = 82,["174"] = 82,["175"] = 82,["176"] = 82,["177"] = 83,["178"] = 83,["179"] = 83,["180"] = 83,["181"] = 84,["182"] = 84,["183"] = 84,["184"] = 84,["185"] = 84,["186"] = 74,["187"] = 62,["188"] = 63,["189"] = 64,["190"] = 64,["191"] = 64,["192"] = 65,["193"] = 67,["194"] = 67,["197"] = 62,["198"] = 70,["199"] = 71,["200"] = 70,["201"] = 87,["202"] = 88,["203"] = 88,["205"] = 89,["206"] = 90,["207"] = 91,["208"] = 92,["209"] = 93,["211"] = 94,["212"] = 94,["213"] = 94,["214"] = 94,["217"] = 95,["218"] = 96,["219"] = 97,["220"] = 98,["221"] = 99,["222"] = 100,["223"] = 101,["224"] = 102,["225"] = 103,["226"] = 104,["227"] = 105,["228"] = 106,["229"] = 107,["230"] = 108,["231"] = 87,["232"] = 111,["233"] = 112,["234"] = 113,["235"] = 114,["236"] = 114,["237"] = 114,["238"] = 114,["240"] = 116,["241"] = 117,["242"] = 118,["243"] = 119,["245"] = 121,["246"] = 121,["248"] = 111,["249"] = 123,["250"] = 123,["251"] = 126,["252"] = 127,["254"] = 128,["255"] = 128,["256"] = 129,["257"] = 130,["258"] = 131,["259"] = 131,["261"] = 128,["264"] = 134,["265"] = 134,["267"] = 135,["268"] = 137,["269"] = 137,["270"] = 137,["271"] = 138,["272"] = 139,["273"] = 137,["274"] = 137,["275"] = 141,["276"] = 141,["278"] = 142,["279"] = 142,["281"] = 145,["282"] = 146,["283"] = 147,["284"] = 145,["286"] = 149,["287"] = 149,["288"] = 150,["289"] = 151,["290"] = 151,["291"] = 151,["292"] = 151,["293"] = 151,["294"] = 151,["295"] = 151,["296"] = 151,["297"] = 151,["298"] = 151,["299"] = 151,["300"] = 149,["303"] = 153,["304"] = 154,["305"] = 154,["307"] = 155,["308"] = 156,["309"] = 157,["310"] = 158,["311"] = 158,["312"] = 158,["314"] = 158,["316"] = 158,["317"] = 156,["318"] = 126,["319"] = 163,["320"] = 164,["321"] = 165,["322"] = 165,["323"] = 165,["324"] = 165,["325"] = 166,["326"] = 167,["327"] = 169,["328"] = 169,["329"] = 169,["330"] = 169,["332"] = 169,["333"] = 170,["334"] = 170,["335"] = 170,["336"] = 171,["337"] = 172,["338"] = 173,["339"] = 173,["340"] = 173,["341"] = 173,["342"] = 173,["343"] = 173,["344"] = 173,["345"] = 173,["346"] = 173,["347"] = 173,["348"] = 173,["349"] = 173,["350"] = 173,["351"] = 173,["352"] = 173,["354"] = 163,["355"] = 181,["356"] = 182,["357"] = 183,["359"] = 183,["360"] = 183,["362"] = 183,["365"] = 184,["366"] = 185,["369"] = 186,["370"] = 187,["371"] = 187,["372"] = 188,["373"] = 189,["376"] = 190,["377"] = 191,["378"] = 191,["382"] = 193,["383"] = 193,["385"] = 194,["386"] = 195,["387"] = 181,["388"] = 198,["389"] = 199,["390"] = 199,["391"] = 199,["392"] = 199,["393"] = 200,["394"] = 200,["395"] = 200,["396"] = 200,["398"] = 201,["399"] = 201,["400"] = 203,["401"] = 203,["402"] = 203,["403"] = 203,["404"] = 203,["405"] = 203,["406"] = 203,["407"] = 203,["408"] = 201,["411"] = 198,["412"] = 206,["413"] = 207,["414"] = 207,["415"] = 207,["416"] = 207,["417"] = 206,["418"] = 209,["419"] = 210,["420"] = 211,["421"] = 212,["422"] = 212,["423"] = 213,["424"] = 214,["425"] = 215,["426"] = 216,["427"] = 216,["428"] = 216,["429"] = 216,["430"] = 217,["431"] = 217,["432"] = 217,["433"] = 217,["435"] = 218,["436"] = 218,["437"] = 218,["438"] = 218,["442"] = 221,["443"] = 222,["444"] = 223,["445"] = 224,["446"] = 225,["447"] = 226,["449"] = 228,["450"] = 229,["451"] = 229,["452"] = 229,["454"] = 229,["456"] = 229,["457"] = 230,["460"] = 209,["461"] = 235,["462"] = 236,["463"] = 237,["466"] = 238,["467"] = 239,["468"] = 240,["469"] = 240,["470"] = 240,["471"] = 240,["472"] = 240,["474"] = 241,["475"] = 235,["476"] = 244,["477"] = 245,["478"] = 246,["479"] = 247,["480"] = 244,["481"] = 250,["482"] = 251,["483"] = 252,["484"] = 253,["485"] = 254,["486"] = 255,["488"] = 257,["489"] = 258,["490"] = 258,["491"] = 258,["492"] = 258,["493"] = 259,["494"] = 260,["495"] = 261,["496"] = 262,["498"] = 264,["500"] = 266,["501"] = 267,["502"] = 267,["503"] = 267,["504"] = 267,["508"] = 268,["509"] = 268,["510"] = 268,["511"] = 268,["512"] = 268,["514"] = 269,["515"] = 270,["516"] = 271,["517"] = 272,["519"] = 274,["520"] = 275,["521"] = 275,["523"] = 276,["524"] = 277,["525"] = 277,["527"] = 278,["528"] = 278,["529"] = 278,["530"] = 278,["531"] = 278,["532"] = 278,["533"] = 278,["534"] = 278,["537"] = 280,["538"] = 280,["540"] = 281,["541"] = 282,["543"] = 250,["544"] = 287,["545"] = 288,["546"] = 288,["547"] = 289,["548"] = 287,["549"] = 291,["550"] = 292,["552"] = 293,["553"] = 294,["554"] = 295,["555"] = 295,["557"] = 296,["558"] = 296,["559"] = 296,["560"] = 296,["563"] = 296,["565"] = 296,["566"] = 296,["567"] = 296,["568"] = 296,["569"] = 296,["570"] = 296,["571"] = 296,["573"] = 297,["574"] = 298,["575"] = 298,["577"] = 299,["580"] = 299,["582"] = 299,["583"] = 301,["584"] = 301,["585"] = 301,["586"] = 301,["587"] = 301,["588"] = 301,["589"] = 301,["590"] = 301,["591"] = 301,["592"] = 301,["593"] = 302,["594"] = 302,["595"] = 302,["596"] = 302,["599"] = 302,["603"] = 302,["604"] = 302,["605"] = 302,["606"] = 302,["607"] = 302,["608"] = 302,["609"] = 302,["611"] = 302,["613"] = 304,["614"] = 305,["615"] = 305,["617"] = 306,["618"] = 306,["620"] = 307,["621"] = 307,["623"] = 308,["624"] = 308,["629"] = 310,["630"] = 291,["631"] = 313,["632"] = 314,["633"] = 315,["634"] = 316,["635"] = 316,["637"] = 317,["638"] = 317,["639"] = 317,["642"] = 319,["643"] = 313,["644"] = 321,["645"] = 322,["646"] = 323,["647"] = 324,["648"] = 325,["651"] = 326,["652"] = 327,["653"] = 327,["655"] = 328,["656"] = 328,["658"] = 329,["659"] = 329,["661"] = 330,["662"] = 330,["664"] = 331,["665"] = 332,["666"] = 333,["668"] = 335,["669"] = 336,["670"] = 321,["671"] = 339,["672"] = 340,["673"] = 341,["674"] = 342,["677"] = 343,["678"] = 344,["679"] = 345,["680"] = 345,["681"] = 345,["684"] = 345,["688"] = 345,["690"] = 345,["691"] = 345,["692"] = 345,["693"] = 345,["694"] = 345,["695"] = 345,["696"] = 345,["697"] = 345,["698"] = 345,["699"] = 345,["700"] = 346,["701"] = 339,["702"] = 348,["703"] = 349,["704"] = 350,["705"] = 350,["706"] = 350,["707"] = 351,["708"] = 352,["710"] = 354,["711"] = 354,["713"] = 355,["714"] = 356,["715"] = 356,["717"] = 357,["720"] = 354,["723"] = 359,["724"] = 360,["725"] = 360,["727"] = 361,["728"] = 361,["730"] = 362,["731"] = 362,["733"] = 363,["735"] = 350,["736"] = 364,["737"] = 364,["738"] = 364,["740"] = 364,["742"] = 350,["743"] = 348,["744"] = 366,["745"] = 367,["746"] = 367,["747"] = 368,["748"] = 368,["749"] = 368,["750"] = 369,["751"] = 370,["752"] = 370,["754"] = 371,["755"] = 371,["757"] = 368,["758"] = 372,["759"] = 372,["760"] = 372,["762"] = 372,["764"] = 368,["765"] = 366,["766"] = 374,["767"] = 375,["770"] = 376,["771"] = 377,["772"] = 378,["775"] = 382,["776"] = 383,["777"] = 383,["779"] = 383,["782"] = 374,["783"] = 386,["784"] = 387,["785"] = 388,["786"] = 389,["787"] = 390,["790"] = 391,["793"] = 392,["794"] = 393,["795"] = 394,["796"] = 395,["797"] = 386,["798"] = 398,["799"] = 399,["800"] = 400,["801"] = 401,["802"] = 402,["805"] = 403,["806"] = 404,["807"] = 405,["808"] = 405,["811"] = 407,["812"] = 407,["813"] = 407,["814"] = 408,["815"] = 409,["818"] = 410,["819"] = 410,["821"] = 411,["822"] = 412,["823"] = 412,["825"] = 407,["826"] = 407,["827"] = 398,["828"] = 415,["829"] = 416,["830"] = 416,["831"] = 416,["832"] = 416,["833"] = 417,["834"] = 418,["837"] = 419,["838"] = 420,["839"] = 420,["841"] = 421,["842"] = 421,["843"] = 421,["844"] = 421,["845"] = 421,["846"] = 421,["849"] = 415,["850"] = 423,["851"] = 424,["852"] = 425,["853"] = 425,["855"] = 426,["856"] = 427,["857"] = 427,["859"] = 428,["860"] = 429,["861"] = 430,["863"] = 433,["864"] = 433,["866"] = 434,["867"] = 435,["868"] = 435,["869"] = 435,["870"] = 435,["871"] = 436,["873"] = 437,["875"] = 438,["876"] = 439,["877"] = 423,["878"] = 444,["879"] = 445,["880"] = 445,["881"] = 445,["882"] = 445,["883"] = 445,["885"] = 446,["886"] = 444,["887"] = 448,["888"] = 449,["889"] = 448,["890"] = 451,["891"] = 452,["892"] = 452,["893"] = 452,["894"] = 452,["895"] = 452,["896"] = 452,["897"] = 451,["898"] = 454,["899"] = 455,["900"] = 454,["901"] = 457,["902"] = 458,["903"] = 458,["904"] = 458,["905"] = 458,["906"] = 457,["907"] = 460,["908"] = 461,["909"] = 462,["910"] = 462,["912"] = 463,["913"] = 464,["914"] = 466,["915"] = 467,["916"] = 468,["918"] = 470,["919"] = 471,["920"] = 472,["921"] = 473,["922"] = 474,["923"] = 475,["924"] = 476,["925"] = 477,["926"] = 478,["927"] = 479,["929"] = 482,["930"] = 483,["932"] = 483,["933"] = 483,["935"] = 483,["936"] = 484,["937"] = 485,["938"] = 486,["940"] = 488,["941"] = 489,["942"] = 490,["943"] = 490,["945"] = 491,["946"] = 492,["947"] = 493,["948"] = 494,["951"] = 498,["952"] = 498,["954"] = 499,["955"] = 500,["956"] = 501,["957"] = 501,["958"] = 501,["959"] = 501,["960"] = 501,["961"] = 501,["962"] = 502,["963"] = 502,["964"] = 502,["965"] = 502,["966"] = 502,["967"] = 502,["968"] = 502,["969"] = 502,["970"] = 503,["971"] = 504,["972"] = 504,["973"] = 504,["974"] = 504,["975"] = 504,["976"] = 505,["977"] = 506,["978"] = 506,["979"] = 507,["980"] = 508,["985"] = 512,["986"] = 512,["987"] = 512,["988"] = 512,["989"] = 460,["990"] = 515,["991"] = 516,["992"] = 516,["993"] = 516,["994"] = 516,["995"] = 516,["996"] = 516,["997"] = 516,["998"] = 516,["999"] = 516,["1000"] = 516,["1001"] = 516,["1002"] = 518,["1004"] = 519,["1005"] = 519,["1006"] = 519,["1007"] = 519,["1008"] = 519,["1010"] = 520,["1011"] = 520,["1012"] = 520,["1013"] = 520,["1014"] = 520,["1019"] = 522,["1020"] = 522,["1022"] = 515,["1023"] = 525,["1024"] = 526,["1025"] = 527,["1026"] = 525,["1027"] = 529,["1028"] = 530,["1029"] = 531,["1030"] = 532,["1031"] = 533,["1032"] = 529,["1033"] = 535,["1034"] = 536,["1035"] = 537,["1038"] = 538,["1039"] = 538,["1040"] = 538,["1041"] = 538,["1042"] = 538,["1043"] = 535,["1044"] = 541,["1045"] = 542,["1046"] = 543,["1049"] = 544,["1050"] = 544,["1052"] = 545,["1053"] = 546,["1054"] = 547,["1055"] = 548,["1058"] = 549,["1059"] = 550,["1060"] = 550,["1061"] = 550,["1062"] = 550,["1063"] = 550,["1064"] = 541,["1065"] = 552,["1066"] = 554,["1067"] = 554,["1068"] = 554,["1069"] = 555,["1070"] = 555,["1071"] = 555,["1073"] = 555,["1075"] = 555,["1076"] = 556,["1077"] = 556,["1078"] = 556,["1079"] = 556,["1080"] = 556,["1081"] = 556,["1083"] = 554,["1084"] = 554,["1085"] = 552,["1086"] = 559,["1087"] = 560,["1088"] = 561,["1089"] = 562,["1090"] = 563,["1091"] = 564,["1092"] = 565,["1093"] = 566,["1094"] = 566,["1095"] = 567,["1096"] = 567,["1097"] = 567,["1098"] = 567,["1099"] = 567,["1100"] = 568,["1101"] = 568,["1105"] = 570,["1107"] = 571,["1108"] = 573,["1109"] = 573,["1111"] = 574,["1112"] = 574,["1114"] = 575,["1115"] = 576,["1116"] = 577,["1117"] = 578,["1118"] = 579,["1119"] = 580,["1120"] = 580,["1121"] = 580,["1122"] = 580,["1123"] = 580,["1125"] = 582,["1126"] = 583,["1131"] = 559,["1132"] = 587,["1133"] = 588,["1134"] = 589,["1135"] = 590,["1137"] = 591,["1138"] = 591,["1140"] = 592,["1141"] = 593,["1142"] = 594,["1143"] = 594,["1144"] = 594,["1145"] = 594,["1146"] = 594,["1147"] = 594,["1148"] = 594,["1149"] = 594,["1150"] = 594,["1151"] = 594,["1152"] = 594,["1153"] = 594,["1154"] = 595,["1155"] = 595,["1157"] = 596,["1158"] = 597,["1159"] = 598,["1160"] = 599,["1161"] = 600,["1162"] = 601,["1163"] = 602,["1164"] = 603,["1165"] = 604,["1166"] = 605,["1167"] = 606,["1168"] = 606,["1170"] = 606,["1173"] = 607,["1174"] = 607,["1177"] = 591,["1180"] = 610,["1181"] = 610,["1183"] = 587,["1184"] = 612,["1185"] = 613,["1186"] = 614,["1187"] = 615,["1188"] = 615,["1190"] = 616,["1191"] = 617,["1192"] = 618,["1193"] = 619,["1194"] = 620,["1195"] = 620,["1196"] = 620,["1197"] = 620,["1198"] = 620,["1199"] = 620,["1200"] = 620,["1202"] = 621,["1203"] = 621,["1204"] = 621,["1205"] = 621,["1206"] = 621,["1207"] = 621,["1210"] = 623,["1211"] = 624,["1212"] = 624,["1214"] = 626,["1215"] = 626,["1216"] = 626,["1219"] = 627,["1220"] = 627,["1222"] = 628,["1224"] = 629,["1225"] = 629,["1227"] = 630,["1228"] = 630,["1229"] = 630,["1230"] = 630,["1231"] = 630,["1232"] = 630,["1233"] = 632,["1234"] = 633,["1235"] = 633,["1236"] = 633,["1237"] = 633,["1238"] = 633,["1240"] = 635,["1241"] = 636,["1242"] = 636,["1248"] = 639,["1249"] = 640,["1250"] = 640,["1252"] = 641,["1253"] = 641,["1254"] = 641,["1255"] = 641,["1256"] = 641,["1258"] = 612,["1259"] = 644,["1260"] = 645,["1261"] = 646,["1262"] = 646,["1264"] = 647,["1265"] = 648,["1266"] = 648,["1267"] = 648,["1268"] = 648,["1269"] = 648,["1270"] = 648,["1271"] = 648,["1272"] = 649,["1276"] = 651,["1279"] = 652,["1280"] = 653,["1282"] = 654,["1285"] = 655,["1286"] = 655,["1288"] = 656,["1289"] = 656,["1291"] = 657,["1292"] = 658,["1293"] = 658,["1295"] = 659,["1296"] = 660,["1300"] = 644,["1301"] = 664,["1302"] = 665,["1303"] = 666,["1304"] = 667,["1305"] = 668,["1306"] = 669,["1307"] = 669,["1308"] = 669,["1309"] = 669,["1310"] = 669,["1311"] = 670,["1312"] = 671,["1313"] = 672,["1314"] = 673,["1316"] = 675,["1317"] = 676,["1318"] = 677,["1319"] = 678,["1321"] = 680,["1322"] = 680,["1326"] = 683,["1327"] = 664,["1328"] = 686,["1329"] = 687,["1330"] = 688,["1333"] = 689,["1334"] = 690,["1335"] = 691,["1339"] = 692,["1340"] = 692,["1342"] = 693,["1343"] = 694,["1344"] = 694,["1345"] = 694,["1346"] = 694,["1347"] = 694,["1348"] = 694,["1349"] = 694,["1350"] = 694,["1352"] = 695,["1353"] = 696,["1354"] = 696,["1356"] = 697,["1357"] = 697,["1358"] = 698,["1359"] = 699,["1360"] = 699,["1364"] = 692,["1367"] = 686,["1368"] = 703,["1369"] = 704,["1370"] = 705,["1373"] = 706,["1374"] = 707,["1375"] = 708,["1376"] = 709,["1377"] = 709,["1379"] = 703,["1380"] = 712,["1381"] = 713,["1382"] = 713,["1383"] = 713,["1384"] = 714,["1385"] = 712,["1386"] = 717,["1387"] = 718,["1390"] = 719,["1391"] = 720,["1394"] = 721,["1395"] = 723,["1398"] = 724,["1399"] = 724,["1400"] = 724,["1401"] = 724,["1402"] = 725,["1405"] = 726,["1406"] = 727,["1407"] = 727,["1409"] = 728,["1413"] = 731,["1414"] = 731,["1415"] = 731,["1418"] = 717,["1419"] = 733,["1420"] = 734,["1421"] = 735,["1422"] = 736,["1423"] = 736,["1425"] = 738,["1426"] = 739,["1427"] = 739,["1428"] = 739,["1429"] = 739,["1430"] = 740,["1431"] = 740,["1433"] = 739,["1434"] = 739,["1436"] = 742,["1437"] = 733,["1438"] = 744,["1439"] = 745,["1440"] = 745,["1441"] = 745,["1442"] = 745,["1443"] = 745,["1444"] = 745,["1445"] = 746,["1446"] = 747,["1447"] = 748,["1448"] = 749,["1449"] = 744,["1450"] = 752,["1451"] = 753,["1452"] = 754,["1453"] = 755,["1454"] = 756,["1455"] = 757,["1456"] = 758,["1457"] = 758,["1458"] = 758,["1459"] = 759,["1460"] = 760,["1463"] = 761,["1464"] = 762,["1465"] = 763,["1466"] = 764,["1467"] = 765,["1468"] = 765,["1469"] = 765,["1470"] = 765,["1471"] = 765,["1472"] = 758,["1473"] = 758,["1476"] = 769,["1477"] = 769,["1478"] = 769,["1481"] = 770,["1482"] = 771,["1483"] = 772,["1484"] = 773,["1485"] = 774,["1486"] = 775,["1487"] = 776,["1488"] = 777,["1489"] = 778,["1490"] = 752,["1491"] = 780,["1492"] = 781,["1493"] = 782,["1496"] = 783,["1497"] = 784,["1498"] = 785,["1499"] = 786,["1500"] = 787,["1501"] = 787,["1503"] = 788,["1504"] = 788,["1505"] = 788,["1506"] = 788,["1507"] = 788,["1508"] = 788,["1509"] = 788,["1510"] = 789,["1511"] = 791,["1512"] = 792,["1513"] = 792,["1515"] = 793,["1516"] = 793,["1517"] = 793,["1518"] = 793,["1519"] = 793,["1520"] = 793,["1521"] = 793,["1522"] = 794,["1523"] = 795,["1525"] = 796,["1526"] = 797,["1527"] = 797,["1528"] = 797,["1529"] = 797,["1530"] = 798,["1531"] = 798,["1533"] = 799,["1534"] = 799,["1536"] = 800,["1540"] = 802,["1541"] = 803,["1542"] = 804,["1543"] = 805,["1544"] = 806,["1545"] = 780,["1546"] = 808,["1547"] = 809,["1548"] = 811,["1549"] = 811,["1550"] = 811,["1551"] = 811,["1552"] = 812,["1553"] = 812,["1554"] = 812,["1555"] = 812,["1556"] = 813,["1557"] = 813,["1558"] = 813,["1559"] = 813,["1560"] = 813,["1561"] = 813,["1562"] = 814,["1563"] = 815,["1564"] = 813,["1565"] = 813,["1566"] = 817,["1567"] = 817,["1568"] = 817,["1569"] = 817,["1570"] = 817,["1571"] = 817,["1573"] = 819,["1574"] = 821,["1575"] = 821,["1576"] = 821,["1577"] = 821,["1578"] = 822,["1579"] = 823,["1580"] = 824,["1581"] = 825,["1582"] = 826,["1585"] = 829,["1586"] = 829,["1588"] = 830,["1589"] = 808,["1590"] = 832,["1591"] = 833,["1592"] = 833,["1593"] = 833,["1594"] = 833,["1595"] = 834,["1596"] = 834,["1597"] = 834,["1598"] = 835,["1600"] = 836,["1601"] = 836,["1602"] = 836,["1604"] = 836,["1606"] = 836,["1610"] = 837,["1611"] = 837,["1612"] = 837,["1614"] = 837,["1616"] = 837,["1619"] = 838,["1620"] = 838,["1622"] = 834,["1623"] = 834,["1624"] = 832,["1625"] = 843,["1626"] = 844,["1629"] = 845,["1630"] = 846,["1631"] = 846,["1632"] = 846,["1634"] = 846,["1636"] = 846,["1637"] = 847,["1638"] = 847,["1639"] = 847,["1641"] = 847,["1643"] = 847,["1644"] = 848,["1645"] = 849,["1646"] = 849,["1647"] = 849,["1648"] = 849,["1649"] = 849,["1650"] = 850,["1652"] = 851,["1653"] = 851,["1655"] = 852,["1656"] = 853,["1657"] = 854,["1658"] = 855,["1660"] = 857,["1661"] = 858,["1662"] = 859,["1667"] = 843,["1668"] = 863,["1669"] = 864,["1670"] = 864,["1671"] = 864,["1672"] = 864,["1673"] = 864,["1674"] = 864,["1675"] = 864,["1676"] = 864,["1677"] = 864,["1678"] = 864,["1679"] = 864,["1680"] = 864,["1681"] = 864,["1682"] = 864,["1683"] = 864,["1684"] = 864,["1685"] = 864,["1686"] = 864,["1687"] = 864,["1688"] = 864,["1689"] = 864,["1690"] = 864,["1691"] = 865,["1692"] = 865,["1693"] = 865,["1694"] = 865,["1695"] = 865,["1696"] = 865,["1697"] = 865,["1698"] = 866,["1700"] = 867,["1701"] = 867,["1703"] = 868,["1704"] = 869,["1705"] = 869,["1706"] = 869,["1707"] = 869,["1708"] = 869,["1709"] = 869,["1710"] = 869,["1711"] = 869,["1712"] = 869,["1713"] = 869,["1717"] = 863,["1718"] = 874,["1719"] = 875,["1720"] = 876,["1721"] = 877,["1724"] = 878,["1727"] = 879,["1728"] = 879,["1729"] = 879,["1730"] = 879,["1731"] = 879,["1732"] = 880,["1735"] = 881,["1736"] = 882,["1737"] = 883,["1738"] = 874,["1739"] = 887,["1740"] = 888,["1741"] = 888,["1742"] = 888,["1743"] = 888,["1744"] = 887,["1745"] = 890,["1746"] = 890,["1747"] = 890,["1749"] = 891,["1750"] = 891,["1751"] = 891,["1753"] = 891,["1755"] = 891,["1756"] = 892,["1757"] = 892,["1759"] = 890,["1760"] = 894,["1761"] = 894,["1762"] = 894,["1764"] = 895,["1765"] = 894,["1766"] = 897,["1767"] = 898,["1768"] = 899,["1769"] = 899,["1770"] = 900,["1771"] = 900,["1772"] = 900,["1773"] = 900,["1774"] = 900,["1775"] = 900,["1777"] = 899,["1778"] = 897,["1779"] = 903,["1780"] = 904,["1781"] = 905,["1782"] = 905,["1783"] = 905,["1784"] = 905,["1785"] = 906,["1786"] = 906,["1787"] = 906,["1788"] = 906,["1789"] = 906,["1792"] = 906,["1794"] = 904,["1795"] = 904,["1796"] = 904,["1797"] = 904,["1798"] = 904,["1799"] = 904,["1800"] = 904,["1801"] = 904,["1802"] = 904,["1803"] = 904,["1804"] = 904,["1805"] = 906,["1806"] = 906,["1807"] = 906,["1808"] = 904,["1809"] = 904,["1810"] = 904,["1811"] = 904,["1812"] = 904,["1813"] = 904,["1814"] = 907,["1815"] = 907,["1816"] = 907,["1817"] = 904,["1818"] = 904,["1819"] = 904,["1820"] = 909,["1821"] = 910,["1822"] = 910,["1823"] = 911,["1824"] = 911,["1825"] = 911,["1826"] = 911,["1827"] = 912,["1828"] = 912,["1829"] = 912,["1830"] = 912,["1831"] = 912,["1832"] = 912,["1833"] = 912,["1834"] = 912,["1835"] = 912,["1836"] = 912,["1837"] = 912,["1838"] = 910,["1839"] = 910,["1840"] = 910,["1841"] = 910,["1842"] = 910,["1843"] = 910,["1844"] = 910,["1845"] = 910,["1846"] = 910,["1847"] = 910,["1848"] = 910,["1849"] = 910,["1850"] = 910,["1851"] = 910,["1852"] = 910,["1853"] = 910,["1854"] = 910,["1855"] = 910,["1856"] = 910,["1857"] = 910,["1858"] = 910,["1859"] = 910,["1861"] = 903,["1862"] = 36,["1863"] = 37});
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
            if kind == "artifact" and tier ~= nil then
                options = rollArtifacts(nil, tier, rnd)
            end
            if kind == "charm" and tier ~= nil then
                options = rollCharms(nil, tier, self.attrs[p.hero] or "all", rnd)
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
        local ____opt_38 = p.choice
        if (____opt_38 and ____opt_38.kind) == "hero" then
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
    p.choice = nil
    if c.kind == "hero" then
        self:GiveHero(p, name)
    end
    if c.kind == "ability" then
        self:GiveAbility(p, name)
    end
    if c.kind == "artifact" then
        p.artifact = name
    end
    if c.kind == "charm" then
        self:GiveNeutral(p, name)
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
    local ____sample_48 = sample
    local ____HERO_POOL_47 = HERO_POOL
    local ____array_46 = __TS__SparseArrayNew(unpack(self.bannedHeroes))
    __TS__SparseArrayPush(
        ____array_46,
        unpack(self:TakenHeroes())
    )
    __TS__SparseArrayPush(
        ____array_46,
        unpack(c.options)
    )
    c.options = {
        keep,
        unpack(____sample_48(
            nil,
            ____HERO_POOL_47,
            {__TS__SparseArraySpread(____array_46)},
            Config.heroChoices - 1,
            rnd
        ))
    }
    self:SyncChoice(p)
end
function GameMode.prototype.GiveHero(self, p, name)
    p.hero = name
    local ____PrecacheUnitByNameAsync_52 = PrecacheUnitByNameAsync
    local ____name_50 = name
    local function ____temp_51()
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
    local ____p_bot_49
    if p.bot then
        ____p_bot_49 = nil
    else
        ____p_bot_49 = p.id
    end
    ____PrecacheUnitByNameAsync_52(____name_50, ____temp_51, ____p_bot_49)
end
function GameMode.prototype.GiveAbility(self, p, name)
    local ____p_abilities_53 = p.abilities
    ____p_abilities_53[#____p_abilities_53 + 1] = name
    local ____PrecacheUnitByNameAsync_57 = PrecacheUnitByNameAsync
    local ____temp_55 = ownerHero(nil, name) or DUMMY
    local function ____temp_56()
        local h = p.unit
        if h ~= nil and h:GetUnitName() == p.hero and __TS__ArrayIncludes(p.abilities, name) then
            self:AttachAbility(h, name)
        end
        if p.bot then
            botLearn(nil, p)
        end
    end
    local ____p_bot_54
    if p.bot then
        ____p_bot_54 = nil
    else
        ____p_bot_54 = p.id
    end
    ____PrecacheUnitByNameAsync_57(____temp_55, ____temp_56, ____p_bot_54)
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
        local ____opt_58 = hero:AddAbility(extra)
        if ____opt_58 ~= nil then
            ____opt_58:SetLevel(1)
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
function GameMode.prototype.GiveNeutral(self, p, charm)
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
        {p.artifact, charm},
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
        local ____temp_68 = cost ~= nil and self.tiers[p.crafts + 1] ~= nil and p.shards >= cost and not __TS__ArrayIncludes(p.queue, "charm")
        if ____temp_68 then
            local ____opt_66 = p.choice
            ____temp_68 = (____opt_66 and ____opt_66.kind) ~= "charm"
        end
        if ____temp_68 then
            p.shards = p.shards - cost
            self:Ask(p, "artifact")
            self:Ask(p, "charm")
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
            local ____p_bot_69
            if p.bot then
                ____p_bot_69 = nil
            else
                ____p_bot_69 = PlayerResource:GetPlayer(p.id)
            end
            local pl = ____p_bot_69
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
                    local ____opt_70 = u:FindAbilityByName(n) or u:AddAbility(n)
                    if ____opt_70 ~= nil then
                        ____opt_70:SetLevel(1)
                    end
                end
                local ____p_creeps_72 = p.creeps
                ____p_creeps_72[#____p_creeps_72 + 1] = u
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
                local ____p_opened_73 = p.opened
                ____p_opened_73[#____p_opened_73 + 1] = a:GetAbilityName()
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
    local ____clearGold_78 = clearGold
    local ____self_round_77 = self.round
    local ____self_74, ____cleared_75 = self, "cleared"
    local ____self_cleared_76 = ____self_74[____cleared_75]
    ____self_74[____cleared_75] = ____self_cleared_76 + 1
    local g = ____clearGold_78(nil, ____self_round_77, ____self_cleared_76)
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
        GameRules:SetGameWinner(best:team())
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
                    local ____opt_79 = p.unit
                    if ____opt_79 ~= nil then
                        ____opt_79:AddItemByName("item_ld_tome_random")
                    end
                    k = k + 1
                end
            end
            do
                local k = 0
                while k < t.chosen do
                    local ____opt_81 = p.unit
                    if ____opt_81 ~= nil then
                        ____opt_81:AddItemByName("item_ld_tome_chosen")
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
    local ____temp_83
    if e.entindex_attacker ~= nil then
        ____temp_83 = EntIndexToHScript(e.entindex_attacker)
    else
        ____temp_83 = nil
    end
    local attacker = ____temp_83
    local ____temp_84
    if e.entindex_inflictor ~= nil then
        ____temp_84 = EntIndexToHScript(e.entindex_inflictor)
    else
        ____temp_84 = nil
    end
    local source = ____temp_84
    local name = source ~= nil and source.GetAbilityName ~= nil and source:GetAbilityName() or "attack"
    local function add(____, t)
        local ____temp_85 = (t[name] or 0) + e.damage
        t[name] = ____temp_85
        return ____temp_85
    end
    for ____, p in ipairs(self.players) do
        do
            if p.bot then
                goto __continue338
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
        ::__continue338::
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
                goto __continue349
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
        ::__continue349::
    end
end
function GameMode.prototype.PlaceBet(self, id, target, amount)
    local p = self:Get(id)
    local d = self.duel
    if p == nil or d == nil or not self.betsOpen or not p.alive or p.bet > 0 then
        return
    end
    if p == d.a or p == d.b or target ~= d.a.id and target ~= d.b.id then
        return
    end
    local sum = clampBet(
        nil,
        p:getGold(),
        amount
    )
    if sum <= 0 or not p:spend(sum) then
        return
    end
    p.bet = sum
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
    local ____p_bot_86
    if p.bot then
        ____p_bot_86 = nil
    else
        ____p_bot_86 = PlayerResource:GetPlayer(p.id)
    end
    local pl = ____p_bot_86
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
function GameMode.prototype.SyncChoice(self, p)
    local c = p.choice
    local ____CustomNetTables_SetTableValue_100 = CustomNetTables.SetTableValue
    local ____tostring_result_99 = tostring(p.id)
    local ____temp_96 = c and c.kind or "none"
    local ____temp_97 = (c and c.kind) == "ban" and (p.banHero .. ",") .. p.banAbility or table.concat(c and c.options or ({}), ",")
    local ____temp_98 = #p.queue
    local ____temp_95 = c and c.reroll
    if ____temp_95 == nil then
        ____temp_95 = false
    end
    ____CustomNetTables_SetTableValue_100(CustomNetTables, "ld_choice", ____tostring_result_99, {kind = ____temp_96, options = ____temp_97, left = ____temp_98, reroll = ____temp_95})
end
function GameMode.prototype.Sync(self)
    local ____CustomNetTables_SetTableValue_112 = CustomNetTables.SetTableValue
    local ____self_phase_106 = self.phase
    local ____self_round_107 = self.round
    local ____self_endsAt_108 = self.endsAt
    local ____temp_109 = self:IsBoss() and "boss" or "creeps"
    local ____opt_101 = self.duel
    local ____temp_110 = ____opt_101 and ____opt_101.a.id or -1
    local ____opt_103 = self.duel
    local ____temp_111 = ____opt_103 and ____opt_103.b.id or -1
    local ____array_105 = __TS__SparseArrayNew(unpack(self.bannedHeroes))
    __TS__SparseArrayPush(
        ____array_105,
        unpack(self.bannedAbilities)
    )
    ____CustomNetTables_SetTableValue_112(
        CustomNetTables,
        "ld_game",
        "state",
        {
            phase = ____self_phase_106,
            round = ____self_round_107,
            endsAt = ____self_endsAt_108,
            kind = ____temp_109,
            duelA = ____temp_110,
            duelB = ____temp_111,
            bans = table.concat(
                {__TS__SparseArraySpread(____array_105)},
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
        local ____CustomNetTables_SetTableValue_130 = CustomNetTables.SetTableValue
        local ____tostring_result_129 = tostring(p.id)
        local ____p_alive_115 = p.alive
        local ____math_max_result_116 = math.max(0, p.aegis)
        local ____p_place_117 = p.place
        local ____temp_118 = p:worth()
        local ____p_done_119 = p.done
        local ____p_hero_120 = p.hero
        local ____table_concat_result_121 = table.concat(p.abilities, ",")
        local ____p_bet_122 = p.bet
        local ____p_betOn_123 = p.betOn
        local ____temp_124 = p:name()
        local ____temp_125 = p.ready or p.bot
        local ____p_shards_126 = p.shards
        local ____temp_127 = self.tiers[p.crafts + 1] ~= nil and (Config.shardCost[p.crafts + 1] or 0) or 0
        local ____temp_128 = #p.creeps
        local ____opt_113 = p.unit
        ____CustomNetTables_SetTableValue_130(
            CustomNetTables,
            "ld_players",
            ____tostring_result_129,
            {
                alive = ____p_alive_115,
                aegis = ____math_max_result_116,
                place = ____p_place_117,
                worth = ____temp_118,
                done = ____p_done_119,
                hero = ____p_hero_120,
                abilities = ____table_concat_result_121,
                bet = ____p_bet_122,
                betOn = ____p_betOn_123,
                name = ____temp_124,
                ready = ____temp_125,
                shards = ____p_shards_126,
                shardCost = ____temp_127,
                creeps = ____temp_128,
                ent = ____opt_113 and ____opt_113:entindex() or -1
            }
        )
    end
end
GameMode = __TS__Decorate(GameMode, GameMode, {reloadable}, {kind = "class", name = "GameMode"})
____exports.GameMode = GameMode
return ____exports
