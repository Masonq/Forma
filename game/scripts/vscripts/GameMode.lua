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
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["31"] = 1,["32"] = 1,["33"] = 1,["34"] = 1,["35"] = 1,["36"] = 1,["37"] = 1,["38"] = 1,["39"] = 1,["40"] = 1,["41"] = 2,["42"] = 2,["43"] = 2,["44"] = 2,["45"] = 2,["46"] = 2,["47"] = 2,["48"] = 3,["49"] = 3,["50"] = 4,["51"] = 4,["52"] = 5,["53"] = 5,["54"] = 5,["55"] = 5,["56"] = 5,["57"] = 6,["58"] = 6,["59"] = 6,["60"] = 6,["61"] = 6,["62"] = 6,["63"] = 7,["64"] = 8,["65"] = 8,["66"] = 8,["67"] = 8,["68"] = 8,["69"] = 8,["70"] = 8,["71"] = 8,["72"] = 8,["73"] = 8,["74"] = 8,["75"] = 8,["76"] = 8,["77"] = 10,["78"] = 10,["79"] = 10,["80"] = 10,["81"] = 11,["82"] = 11,["83"] = 11,["84"] = 12,["85"] = 12,["86"] = 12,["87"] = 20,["88"] = 20,["89"] = 20,["90"] = 20,["91"] = 20,["92"] = 20,["93"] = 20,["94"] = 20,["95"] = 20,["96"] = 20,["98"] = 25,["99"] = 26,["100"] = 26,["101"] = 26,["102"] = 28,["103"] = 28,["104"] = 28,["105"] = 28,["106"] = 28,["108"] = 28,["109"] = 28,["111"] = 30,["112"] = 31,["113"] = 32,["114"] = 32,["115"] = 32,["116"] = 32,["117"] = 32,["118"] = 32,["119"] = 32,["120"] = 30,["121"] = 34,["122"] = 34,["123"] = 34,["124"] = 36,["125"] = 37,["126"] = 36,["128"] = 38,["129"] = 39,["130"] = 40,["131"] = 41,["132"] = 42,["133"] = 44,["134"] = 45,["135"] = 46,["136"] = 47,["137"] = 49,["138"] = 50,["139"] = 51,["140"] = 52,["141"] = 53,["142"] = 54,["143"] = 55,["144"] = 56,["145"] = 57,["146"] = 58,["147"] = 60,["148"] = 75,["149"] = 76,["150"] = 76,["151"] = 76,["152"] = 76,["153"] = 76,["154"] = 77,["155"] = 77,["156"] = 77,["157"] = 77,["158"] = 77,["159"] = 78,["160"] = 78,["161"] = 78,["162"] = 78,["163"] = 79,["164"] = 79,["165"] = 79,["166"] = 79,["167"] = 80,["168"] = 80,["169"] = 80,["170"] = 80,["171"] = 81,["172"] = 81,["173"] = 81,["174"] = 81,["175"] = 82,["176"] = 82,["177"] = 82,["178"] = 82,["179"] = 83,["180"] = 83,["181"] = 83,["182"] = 83,["183"] = 84,["184"] = 84,["185"] = 84,["186"] = 84,["187"] = 84,["188"] = 74,["189"] = 62,["190"] = 63,["191"] = 64,["192"] = 64,["193"] = 64,["194"] = 65,["195"] = 67,["196"] = 67,["199"] = 62,["200"] = 70,["201"] = 71,["202"] = 70,["203"] = 87,["204"] = 88,["205"] = 88,["207"] = 89,["208"] = 90,["209"] = 91,["210"] = 92,["211"] = 93,["213"] = 94,["214"] = 94,["215"] = 94,["216"] = 94,["219"] = 95,["220"] = 96,["221"] = 97,["222"] = 98,["223"] = 99,["224"] = 100,["225"] = 101,["226"] = 102,["227"] = 103,["228"] = 104,["229"] = 105,["230"] = 106,["231"] = 107,["232"] = 108,["233"] = 87,["234"] = 111,["235"] = 112,["236"] = 113,["237"] = 114,["238"] = 114,["239"] = 114,["240"] = 114,["242"] = 116,["243"] = 117,["244"] = 118,["245"] = 119,["247"] = 121,["248"] = 121,["250"] = 111,["251"] = 123,["252"] = 123,["253"] = 126,["254"] = 127,["256"] = 128,["257"] = 128,["258"] = 129,["259"] = 130,["260"] = 131,["261"] = 131,["263"] = 128,["266"] = 134,["267"] = 134,["269"] = 135,["270"] = 137,["271"] = 137,["272"] = 137,["273"] = 138,["274"] = 139,["275"] = 137,["276"] = 137,["277"] = 141,["278"] = 141,["280"] = 142,["281"] = 142,["283"] = 145,["284"] = 146,["285"] = 147,["286"] = 145,["288"] = 149,["289"] = 149,["290"] = 150,["291"] = 151,["292"] = 151,["293"] = 151,["294"] = 151,["295"] = 151,["296"] = 151,["297"] = 151,["298"] = 151,["299"] = 151,["300"] = 151,["301"] = 151,["302"] = 149,["305"] = 153,["306"] = 154,["307"] = 154,["309"] = 155,["310"] = 156,["311"] = 157,["312"] = 158,["313"] = 158,["314"] = 158,["316"] = 158,["318"] = 158,["319"] = 156,["320"] = 126,["321"] = 163,["322"] = 164,["323"] = 165,["324"] = 165,["325"] = 165,["326"] = 165,["327"] = 166,["328"] = 167,["329"] = 169,["330"] = 169,["331"] = 169,["332"] = 169,["334"] = 169,["335"] = 170,["336"] = 170,["337"] = 170,["338"] = 171,["339"] = 172,["340"] = 173,["341"] = 174,["342"] = 176,["343"] = 177,["344"] = 177,["345"] = 177,["346"] = 178,["347"] = 178,["348"] = 178,["349"] = 178,["350"] = 178,["351"] = 179,["352"] = 179,["353"] = 179,["354"] = 178,["355"] = 180,["356"] = 180,["357"] = 180,["358"] = 178,["359"] = 178,["360"] = 178,["361"] = 181,["362"] = 181,["363"] = 181,["364"] = 178,["365"] = 178,["366"] = 182,["367"] = 182,["368"] = 182,["369"] = 178,["370"] = 178,["371"] = 178,["372"] = 178,["373"] = 178,["374"] = 178,["375"] = 178,["376"] = 178,["377"] = 178,["378"] = 178,["379"] = 178,["380"] = 178,["382"] = 163,["383"] = 190,["384"] = 191,["385"] = 192,["387"] = 192,["388"] = 192,["390"] = 192,["393"] = 193,["394"] = 194,["397"] = 195,["398"] = 196,["399"] = 196,["400"] = 197,["401"] = 198,["404"] = 199,["405"] = 200,["406"] = 200,["410"] = 202,["411"] = 202,["413"] = 203,["414"] = 204,["415"] = 190,["416"] = 207,["417"] = 208,["418"] = 208,["419"] = 208,["420"] = 208,["421"] = 209,["422"] = 209,["423"] = 209,["424"] = 209,["426"] = 210,["427"] = 210,["428"] = 212,["429"] = 212,["430"] = 212,["431"] = 212,["432"] = 212,["433"] = 212,["434"] = 212,["435"] = 212,["436"] = 210,["439"] = 207,["440"] = 215,["441"] = 216,["442"] = 216,["443"] = 216,["444"] = 216,["445"] = 215,["446"] = 218,["447"] = 219,["448"] = 220,["449"] = 221,["450"] = 221,["451"] = 222,["452"] = 223,["453"] = 224,["454"] = 225,["455"] = 225,["456"] = 225,["457"] = 225,["458"] = 226,["459"] = 226,["460"] = 226,["461"] = 226,["463"] = 227,["464"] = 227,["465"] = 227,["466"] = 227,["470"] = 230,["471"] = 231,["472"] = 232,["473"] = 233,["474"] = 234,["475"] = 235,["477"] = 237,["478"] = 238,["479"] = 238,["480"] = 238,["482"] = 238,["484"] = 238,["485"] = 239,["488"] = 218,["489"] = 244,["490"] = 245,["491"] = 246,["494"] = 247,["495"] = 248,["496"] = 249,["497"] = 249,["498"] = 249,["499"] = 249,["500"] = 249,["502"] = 250,["503"] = 244,["504"] = 253,["505"] = 254,["506"] = 255,["507"] = 256,["508"] = 253,["509"] = 259,["510"] = 260,["511"] = 261,["512"] = 262,["513"] = 263,["514"] = 264,["516"] = 266,["517"] = 267,["518"] = 267,["519"] = 267,["520"] = 267,["521"] = 268,["522"] = 269,["523"] = 270,["524"] = 271,["526"] = 273,["528"] = 275,["529"] = 276,["530"] = 276,["531"] = 276,["532"] = 276,["536"] = 277,["537"] = 277,["538"] = 277,["539"] = 277,["540"] = 277,["542"] = 278,["543"] = 279,["544"] = 280,["545"] = 281,["547"] = 283,["548"] = 284,["549"] = 284,["551"] = 285,["552"] = 286,["553"] = 286,["555"] = 287,["556"] = 287,["557"] = 287,["558"] = 287,["559"] = 287,["560"] = 287,["561"] = 287,["562"] = 287,["565"] = 289,["566"] = 289,["568"] = 290,["569"] = 291,["571"] = 259,["572"] = 296,["573"] = 297,["574"] = 297,["575"] = 298,["576"] = 296,["577"] = 300,["578"] = 301,["580"] = 302,["581"] = 303,["582"] = 304,["583"] = 304,["585"] = 305,["586"] = 305,["587"] = 305,["588"] = 305,["591"] = 305,["593"] = 305,["594"] = 305,["595"] = 305,["596"] = 305,["597"] = 305,["598"] = 305,["599"] = 305,["601"] = 306,["602"] = 307,["603"] = 307,["605"] = 308,["608"] = 308,["610"] = 308,["611"] = 310,["612"] = 310,["613"] = 310,["614"] = 310,["615"] = 310,["616"] = 310,["617"] = 310,["618"] = 310,["619"] = 310,["620"] = 310,["621"] = 311,["622"] = 311,["623"] = 311,["624"] = 311,["627"] = 311,["631"] = 311,["632"] = 311,["633"] = 311,["634"] = 311,["635"] = 311,["636"] = 311,["637"] = 311,["639"] = 311,["641"] = 313,["642"] = 314,["643"] = 315,["644"] = 316,["645"] = 316,["646"] = 316,["649"] = 316,["651"] = 316,["652"] = 316,["653"] = 316,["654"] = 316,["655"] = 316,["656"] = 316,["657"] = 316,["658"] = 317,["660"] = 319,["661"] = 319,["663"] = 320,["664"] = 320,["669"] = 322,["670"] = 300,["671"] = 325,["672"] = 326,["673"] = 327,["674"] = 328,["675"] = 328,["677"] = 329,["678"] = 329,["679"] = 329,["682"] = 331,["683"] = 325,["684"] = 333,["685"] = 334,["686"] = 335,["687"] = 336,["688"] = 337,["691"] = 338,["692"] = 340,["693"] = 341,["694"] = 342,["698"] = 346,["699"] = 347,["700"] = 347,["702"] = 348,["703"] = 348,["705"] = 349,["706"] = 349,["708"] = 350,["709"] = 351,["710"] = 352,["712"] = 354,["713"] = 355,["714"] = 333,["715"] = 358,["716"] = 359,["717"] = 360,["718"] = 361,["721"] = 362,["722"] = 363,["723"] = 364,["724"] = 364,["725"] = 364,["728"] = 364,["732"] = 364,["734"] = 364,["735"] = 364,["736"] = 364,["737"] = 364,["738"] = 364,["739"] = 364,["740"] = 364,["741"] = 364,["742"] = 364,["743"] = 364,["744"] = 365,["745"] = 358,["746"] = 367,["747"] = 368,["748"] = 369,["749"] = 369,["750"] = 369,["751"] = 370,["752"] = 371,["754"] = 373,["755"] = 373,["757"] = 374,["758"] = 375,["759"] = 375,["761"] = 376,["764"] = 373,["767"] = 378,["768"] = 379,["769"] = 379,["771"] = 380,["772"] = 380,["774"] = 381,["775"] = 381,["777"] = 382,["779"] = 369,["780"] = 383,["781"] = 383,["782"] = 383,["784"] = 383,["786"] = 369,["787"] = 367,["788"] = 385,["789"] = 386,["790"] = 386,["791"] = 387,["792"] = 387,["793"] = 387,["794"] = 388,["795"] = 389,["796"] = 389,["798"] = 390,["799"] = 390,["801"] = 387,["802"] = 391,["803"] = 391,["804"] = 391,["806"] = 391,["808"] = 387,["809"] = 385,["810"] = 393,["811"] = 394,["814"] = 395,["815"] = 396,["816"] = 397,["819"] = 401,["820"] = 402,["821"] = 402,["823"] = 402,["826"] = 393,["827"] = 405,["828"] = 406,["829"] = 407,["830"] = 408,["831"] = 409,["834"] = 410,["837"] = 411,["838"] = 412,["839"] = 413,["840"] = 414,["841"] = 405,["842"] = 417,["843"] = 418,["844"] = 419,["845"] = 420,["846"] = 421,["849"] = 422,["850"] = 423,["851"] = 424,["852"] = 424,["855"] = 426,["856"] = 426,["857"] = 426,["858"] = 427,["859"] = 428,["862"] = 429,["863"] = 429,["865"] = 430,["866"] = 431,["867"] = 431,["869"] = 426,["870"] = 426,["871"] = 417,["872"] = 434,["873"] = 435,["874"] = 435,["875"] = 435,["876"] = 435,["877"] = 436,["878"] = 437,["881"] = 438,["882"] = 439,["883"] = 439,["885"] = 440,["886"] = 440,["887"] = 440,["888"] = 440,["889"] = 440,["890"] = 440,["893"] = 434,["894"] = 442,["895"] = 443,["896"] = 444,["897"] = 444,["899"] = 445,["900"] = 446,["901"] = 446,["903"] = 447,["904"] = 448,["905"] = 449,["907"] = 452,["908"] = 452,["910"] = 453,["911"] = 454,["912"] = 454,["913"] = 454,["914"] = 454,["915"] = 455,["917"] = 456,["919"] = 457,["920"] = 458,["921"] = 442,["922"] = 463,["923"] = 464,["924"] = 464,["925"] = 464,["926"] = 464,["927"] = 464,["929"] = 465,["930"] = 463,["931"] = 467,["932"] = 468,["933"] = 467,["934"] = 470,["935"] = 471,["936"] = 471,["937"] = 471,["938"] = 471,["939"] = 471,["940"] = 471,["941"] = 470,["942"] = 473,["943"] = 474,["944"] = 473,["945"] = 476,["946"] = 477,["947"] = 477,["948"] = 477,["949"] = 477,["950"] = 476,["951"] = 479,["952"] = 480,["953"] = 481,["954"] = 481,["956"] = 482,["957"] = 483,["958"] = 485,["959"] = 486,["960"] = 487,["962"] = 489,["963"] = 490,["964"] = 491,["965"] = 492,["966"] = 493,["967"] = 494,["968"] = 495,["969"] = 496,["970"] = 497,["971"] = 498,["973"] = 501,["974"] = 502,["976"] = 502,["977"] = 502,["979"] = 502,["980"] = 503,["981"] = 504,["983"] = 506,["984"] = 507,["985"] = 508,["986"] = 508,["988"] = 509,["989"] = 510,["990"] = 511,["991"] = 512,["994"] = 516,["995"] = 516,["997"] = 517,["998"] = 518,["999"] = 519,["1000"] = 519,["1001"] = 519,["1002"] = 519,["1003"] = 519,["1004"] = 519,["1005"] = 520,["1006"] = 520,["1007"] = 520,["1008"] = 520,["1009"] = 520,["1010"] = 520,["1011"] = 520,["1012"] = 520,["1013"] = 521,["1014"] = 522,["1015"] = 522,["1016"] = 522,["1017"] = 522,["1018"] = 522,["1019"] = 523,["1020"] = 524,["1021"] = 524,["1022"] = 525,["1023"] = 526,["1028"] = 530,["1029"] = 530,["1030"] = 530,["1031"] = 530,["1032"] = 479,["1033"] = 533,["1034"] = 534,["1035"] = 534,["1036"] = 534,["1037"] = 534,["1038"] = 534,["1039"] = 534,["1040"] = 534,["1041"] = 534,["1042"] = 534,["1043"] = 534,["1044"] = 534,["1045"] = 536,["1047"] = 537,["1048"] = 537,["1049"] = 537,["1050"] = 537,["1051"] = 537,["1053"] = 538,["1054"] = 538,["1055"] = 538,["1056"] = 538,["1057"] = 538,["1062"] = 540,["1063"] = 540,["1065"] = 533,["1066"] = 543,["1067"] = 544,["1068"] = 545,["1069"] = 543,["1070"] = 547,["1071"] = 548,["1072"] = 549,["1073"] = 550,["1074"] = 551,["1075"] = 547,["1076"] = 553,["1077"] = 554,["1078"] = 555,["1081"] = 556,["1082"] = 556,["1083"] = 556,["1084"] = 556,["1085"] = 556,["1086"] = 553,["1087"] = 559,["1088"] = 560,["1089"] = 561,["1092"] = 562,["1093"] = 562,["1095"] = 563,["1096"] = 564,["1097"] = 565,["1098"] = 566,["1101"] = 567,["1102"] = 568,["1103"] = 568,["1104"] = 568,["1105"] = 568,["1106"] = 568,["1107"] = 559,["1108"] = 570,["1109"] = 572,["1110"] = 572,["1111"] = 572,["1112"] = 573,["1113"] = 573,["1114"] = 573,["1116"] = 573,["1118"] = 573,["1119"] = 574,["1120"] = 574,["1121"] = 574,["1122"] = 574,["1123"] = 574,["1124"] = 574,["1126"] = 572,["1127"] = 572,["1128"] = 570,["1129"] = 577,["1130"] = 578,["1131"] = 579,["1132"] = 580,["1133"] = 581,["1134"] = 582,["1135"] = 583,["1136"] = 584,["1137"] = 584,["1138"] = 585,["1139"] = 585,["1140"] = 585,["1141"] = 585,["1142"] = 585,["1143"] = 586,["1144"] = 586,["1148"] = 588,["1150"] = 589,["1151"] = 591,["1152"] = 591,["1154"] = 592,["1155"] = 592,["1157"] = 593,["1158"] = 594,["1159"] = 595,["1160"] = 596,["1161"] = 597,["1162"] = 598,["1163"] = 598,["1164"] = 598,["1165"] = 598,["1166"] = 598,["1168"] = 600,["1169"] = 601,["1174"] = 577,["1175"] = 605,["1176"] = 606,["1177"] = 607,["1178"] = 608,["1180"] = 609,["1181"] = 609,["1183"] = 610,["1184"] = 611,["1185"] = 612,["1186"] = 612,["1187"] = 612,["1188"] = 612,["1189"] = 612,["1190"] = 612,["1191"] = 612,["1192"] = 612,["1193"] = 612,["1194"] = 612,["1195"] = 612,["1196"] = 612,["1197"] = 613,["1198"] = 613,["1200"] = 614,["1201"] = 615,["1202"] = 616,["1203"] = 617,["1204"] = 618,["1205"] = 619,["1206"] = 620,["1207"] = 621,["1208"] = 622,["1209"] = 623,["1210"] = 624,["1211"] = 624,["1213"] = 624,["1216"] = 625,["1217"] = 625,["1220"] = 609,["1223"] = 628,["1224"] = 628,["1226"] = 605,["1227"] = 630,["1228"] = 631,["1229"] = 632,["1230"] = 633,["1231"] = 633,["1233"] = 634,["1234"] = 635,["1235"] = 636,["1236"] = 637,["1237"] = 638,["1238"] = 638,["1239"] = 638,["1240"] = 638,["1241"] = 638,["1242"] = 638,["1243"] = 638,["1245"] = 639,["1246"] = 639,["1247"] = 639,["1248"] = 639,["1249"] = 639,["1250"] = 639,["1253"] = 642,["1254"] = 642,["1256"] = 643,["1257"] = 644,["1258"] = 644,["1260"] = 646,["1261"] = 646,["1262"] = 646,["1265"] = 647,["1266"] = 647,["1268"] = 648,["1270"] = 649,["1271"] = 649,["1273"] = 650,["1274"] = 650,["1275"] = 650,["1276"] = 650,["1277"] = 650,["1278"] = 650,["1279"] = 652,["1280"] = 653,["1281"] = 653,["1282"] = 653,["1283"] = 653,["1284"] = 653,["1286"] = 655,["1287"] = 656,["1288"] = 656,["1294"] = 659,["1295"] = 660,["1296"] = 660,["1298"] = 661,["1299"] = 661,["1300"] = 661,["1301"] = 661,["1302"] = 661,["1304"] = 630,["1305"] = 664,["1306"] = 665,["1307"] = 666,["1308"] = 666,["1310"] = 667,["1311"] = 668,["1312"] = 668,["1313"] = 668,["1314"] = 668,["1315"] = 668,["1316"] = 668,["1317"] = 668,["1318"] = 669,["1322"] = 671,["1325"] = 672,["1326"] = 673,["1328"] = 674,["1331"] = 675,["1332"] = 675,["1334"] = 676,["1335"] = 676,["1337"] = 677,["1338"] = 678,["1339"] = 678,["1341"] = 679,["1342"] = 680,["1346"] = 664,["1347"] = 684,["1348"] = 685,["1349"] = 686,["1350"] = 687,["1351"] = 688,["1352"] = 689,["1353"] = 689,["1354"] = 689,["1355"] = 689,["1356"] = 689,["1357"] = 690,["1358"] = 691,["1359"] = 692,["1360"] = 693,["1362"] = 695,["1363"] = 696,["1364"] = 697,["1365"] = 698,["1367"] = 700,["1368"] = 700,["1372"] = 703,["1373"] = 684,["1374"] = 706,["1375"] = 707,["1376"] = 708,["1379"] = 709,["1380"] = 710,["1381"] = 711,["1385"] = 712,["1386"] = 712,["1388"] = 713,["1389"] = 714,["1390"] = 714,["1391"] = 714,["1392"] = 714,["1393"] = 714,["1394"] = 714,["1395"] = 714,["1396"] = 714,["1398"] = 715,["1399"] = 716,["1400"] = 716,["1402"] = 717,["1403"] = 717,["1404"] = 718,["1405"] = 719,["1406"] = 719,["1410"] = 712,["1413"] = 706,["1414"] = 723,["1415"] = 724,["1416"] = 725,["1419"] = 726,["1420"] = 727,["1421"] = 728,["1422"] = 729,["1423"] = 729,["1425"] = 723,["1426"] = 732,["1427"] = 733,["1428"] = 733,["1429"] = 733,["1430"] = 734,["1431"] = 732,["1432"] = 737,["1433"] = 738,["1436"] = 739,["1437"] = 740,["1440"] = 741,["1441"] = 743,["1444"] = 744,["1445"] = 744,["1446"] = 744,["1447"] = 744,["1448"] = 745,["1451"] = 746,["1452"] = 747,["1453"] = 747,["1455"] = 748,["1459"] = 751,["1460"] = 751,["1461"] = 751,["1464"] = 737,["1465"] = 753,["1466"] = 754,["1467"] = 755,["1468"] = 756,["1469"] = 756,["1471"] = 758,["1472"] = 759,["1473"] = 759,["1474"] = 759,["1475"] = 759,["1476"] = 760,["1477"] = 760,["1479"] = 759,["1480"] = 759,["1482"] = 762,["1483"] = 753,["1484"] = 764,["1485"] = 765,["1486"] = 765,["1487"] = 765,["1488"] = 765,["1489"] = 765,["1490"] = 765,["1491"] = 766,["1492"] = 767,["1493"] = 768,["1494"] = 769,["1495"] = 764,["1496"] = 772,["1497"] = 773,["1498"] = 774,["1499"] = 775,["1500"] = 776,["1501"] = 777,["1502"] = 778,["1503"] = 778,["1504"] = 778,["1505"] = 779,["1506"] = 780,["1509"] = 781,["1510"] = 782,["1511"] = 783,["1512"] = 784,["1513"] = 785,["1514"] = 785,["1515"] = 785,["1516"] = 785,["1517"] = 785,["1518"] = 778,["1519"] = 778,["1522"] = 789,["1523"] = 789,["1524"] = 789,["1527"] = 790,["1528"] = 791,["1529"] = 792,["1530"] = 793,["1531"] = 794,["1532"] = 795,["1533"] = 796,["1534"] = 797,["1535"] = 798,["1536"] = 772,["1537"] = 800,["1538"] = 801,["1539"] = 802,["1542"] = 803,["1543"] = 804,["1544"] = 805,["1545"] = 806,["1546"] = 807,["1547"] = 807,["1549"] = 808,["1550"] = 808,["1551"] = 808,["1552"] = 808,["1553"] = 808,["1554"] = 808,["1555"] = 808,["1556"] = 809,["1557"] = 811,["1558"] = 812,["1559"] = 812,["1561"] = 813,["1562"] = 813,["1563"] = 813,["1564"] = 813,["1565"] = 813,["1566"] = 813,["1567"] = 813,["1568"] = 814,["1569"] = 815,["1571"] = 816,["1572"] = 817,["1573"] = 817,["1574"] = 817,["1575"] = 817,["1576"] = 818,["1577"] = 818,["1579"] = 819,["1580"] = 819,["1582"] = 820,["1586"] = 822,["1587"] = 823,["1588"] = 824,["1589"] = 825,["1590"] = 826,["1591"] = 800,["1592"] = 828,["1593"] = 829,["1594"] = 831,["1595"] = 831,["1596"] = 831,["1597"] = 831,["1598"] = 832,["1599"] = 832,["1600"] = 832,["1601"] = 832,["1602"] = 833,["1603"] = 833,["1604"] = 833,["1605"] = 833,["1606"] = 833,["1607"] = 833,["1608"] = 834,["1609"] = 835,["1610"] = 833,["1611"] = 833,["1612"] = 837,["1613"] = 837,["1614"] = 837,["1615"] = 837,["1616"] = 837,["1617"] = 837,["1619"] = 839,["1620"] = 841,["1621"] = 841,["1622"] = 841,["1623"] = 841,["1624"] = 842,["1625"] = 843,["1626"] = 844,["1627"] = 845,["1628"] = 847,["1629"] = 847,["1630"] = 847,["1631"] = 847,["1634"] = 850,["1635"] = 850,["1637"] = 851,["1638"] = 828,["1639"] = 853,["1640"] = 854,["1641"] = 854,["1642"] = 854,["1643"] = 854,["1644"] = 855,["1645"] = 855,["1646"] = 855,["1647"] = 856,["1649"] = 857,["1650"] = 857,["1651"] = 857,["1653"] = 857,["1655"] = 857,["1659"] = 858,["1660"] = 858,["1661"] = 858,["1663"] = 858,["1665"] = 858,["1668"] = 859,["1669"] = 859,["1671"] = 855,["1672"] = 855,["1673"] = 853,["1674"] = 864,["1675"] = 865,["1678"] = 866,["1679"] = 867,["1680"] = 867,["1681"] = 867,["1683"] = 867,["1685"] = 867,["1686"] = 868,["1687"] = 868,["1688"] = 868,["1690"] = 868,["1692"] = 868,["1693"] = 869,["1694"] = 870,["1695"] = 870,["1696"] = 870,["1697"] = 870,["1698"] = 870,["1699"] = 871,["1701"] = 872,["1702"] = 872,["1704"] = 873,["1705"] = 874,["1706"] = 875,["1707"] = 876,["1709"] = 878,["1710"] = 879,["1711"] = 880,["1716"] = 864,["1717"] = 884,["1718"] = 885,["1719"] = 885,["1720"] = 885,["1721"] = 885,["1722"] = 885,["1723"] = 885,["1724"] = 885,["1725"] = 885,["1726"] = 885,["1727"] = 885,["1728"] = 885,["1729"] = 885,["1730"] = 885,["1731"] = 885,["1732"] = 885,["1733"] = 885,["1734"] = 885,["1735"] = 885,["1736"] = 885,["1737"] = 885,["1738"] = 885,["1739"] = 885,["1740"] = 886,["1741"] = 886,["1742"] = 886,["1743"] = 886,["1744"] = 886,["1745"] = 886,["1746"] = 886,["1747"] = 887,["1749"] = 888,["1750"] = 888,["1752"] = 889,["1753"] = 890,["1754"] = 890,["1755"] = 890,["1756"] = 890,["1757"] = 890,["1758"] = 890,["1759"] = 890,["1760"] = 890,["1761"] = 890,["1762"] = 890,["1766"] = 884,["1767"] = 895,["1768"] = 896,["1769"] = 897,["1770"] = 898,["1773"] = 899,["1774"] = 901,["1775"] = 902,["1776"] = 903,["1777"] = 904,["1780"] = 907,["1783"] = 909,["1786"] = 910,["1787"] = 910,["1788"] = 910,["1789"] = 910,["1790"] = 910,["1791"] = 910,["1792"] = 910,["1793"] = 910,["1794"] = 911,["1797"] = 912,["1798"] = 913,["1799"] = 914,["1800"] = 895,["1801"] = 918,["1802"] = 919,["1803"] = 919,["1804"] = 919,["1805"] = 919,["1806"] = 918,["1807"] = 921,["1808"] = 921,["1809"] = 921,["1811"] = 922,["1812"] = 922,["1813"] = 922,["1815"] = 922,["1817"] = 922,["1818"] = 923,["1819"] = 923,["1821"] = 921,["1822"] = 925,["1823"] = 925,["1824"] = 925,["1826"] = 926,["1827"] = 925,["1828"] = 929,["1829"] = 930,["1830"] = 931,["1831"] = 931,["1832"] = 932,["1833"] = 932,["1835"] = 933,["1836"] = 934,["1837"] = 935,["1838"] = 936,["1839"] = 936,["1840"] = 936,["1842"] = 936,["1844"] = 936,["1845"] = 937,["1846"] = 937,["1847"] = 937,["1848"] = 937,["1850"] = 937,["1851"] = 937,["1852"] = 937,["1853"] = 937,["1854"] = 937,["1855"] = 937,["1856"] = 937,["1857"] = 938,["1858"] = 939,["1859"] = 939,["1862"] = 941,["1863"] = 942,["1864"] = 929,["1865"] = 944,["1866"] = 945,["1867"] = 946,["1868"] = 946,["1869"] = 947,["1870"] = 947,["1871"] = 947,["1872"] = 947,["1873"] = 947,["1874"] = 947,["1876"] = 946,["1877"] = 946,["1878"] = 946,["1879"] = 946,["1880"] = 946,["1881"] = 946,["1882"] = 946,["1883"] = 946,["1884"] = 946,["1885"] = 946,["1886"] = 946,["1887"] = 946,["1888"] = 948,["1889"] = 948,["1890"] = 948,["1891"] = 948,["1892"] = 948,["1893"] = 948,["1894"] = 946,["1895"] = 946,["1896"] = 946,["1897"] = 944,["1898"] = 951,["1899"] = 952,["1900"] = 953,["1901"] = 953,["1902"] = 953,["1903"] = 953,["1904"] = 954,["1905"] = 954,["1906"] = 954,["1907"] = 954,["1908"] = 954,["1911"] = 954,["1913"] = 952,["1914"] = 952,["1915"] = 952,["1916"] = 952,["1917"] = 952,["1918"] = 952,["1919"] = 952,["1920"] = 952,["1921"] = 952,["1922"] = 952,["1923"] = 952,["1924"] = 954,["1925"] = 954,["1926"] = 954,["1927"] = 952,["1928"] = 952,["1929"] = 952,["1930"] = 952,["1931"] = 952,["1932"] = 952,["1933"] = 955,["1934"] = 955,["1935"] = 955,["1936"] = 952,["1937"] = 952,["1938"] = 952,["1939"] = 957,["1940"] = 958,["1941"] = 958,["1942"] = 959,["1943"] = 959,["1944"] = 959,["1945"] = 959,["1946"] = 960,["1947"] = 960,["1948"] = 960,["1949"] = 960,["1950"] = 960,["1951"] = 960,["1952"] = 960,["1953"] = 960,["1954"] = 960,["1955"] = 960,["1956"] = 960,["1957"] = 958,["1958"] = 958,["1959"] = 958,["1960"] = 958,["1961"] = 958,["1962"] = 958,["1963"] = 958,["1964"] = 958,["1965"] = 958,["1966"] = 958,["1967"] = 958,["1968"] = 958,["1969"] = 958,["1970"] = 958,["1971"] = 958,["1972"] = 958,["1973"] = 958,["1974"] = 958,["1975"] = 958,["1976"] = 958,["1977"] = 958,["1978"] = 958,["1980"] = 951,["1981"] = 36,["1982"] = 37});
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
        local str, agi, int = n(nil, "AttributeBaseStrength"), n(nil, "AttributeBaseAgility"), n(nil, "AttributeBaseIntelligence")
        local main = self.attrs[name]
        local bonus = main == "strength" and str or (main == "agility" and agi or (main == "intelligence" and int or (str + agi + int) * 0.45))
        local function round(____, v)
            return math.floor(v * 10 + 0.5) / 10
        end
        CustomNetTables:SetTableValue(
            "ld_heroes",
            name,
            {
                damage = math.floor((n(nil, "AttackDamageMin") + n(nil, "AttackDamageMax")) / 2 + bonus),
                armor = round(
                    nil,
                    n(nil, "ArmorPhysical") + agi / 6
                ),
                rate = round(
                    nil,
                    n(nil, "AttackRate")
                ),
                haste = math.floor((n(nil, "BaseAttackSpeed") or 100) + agi),
                hp = math.floor((n(nil, "StatusHealth") or 120) + str * 22),
                hpRegen = round(
                    nil,
                    n(nil, "StatusHealthRegen") + str * 0.1
                ),
                mp = math.floor((n(nil, "StatusMana") or 75) + int * 12),
                mpRegen = round(
                    nil,
                    n(nil, "StatusManaRegen") + int * 0.05
                ),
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
                    goto __continue105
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
                goto __continue105
            end
            if kind == "remove" then
                options = {unpack(p.abilities)}
            end
            if #options > 0 then
                p.choice = {kind = kind, options = options, reroll = kind == "hero"}
            end
        end
        ::__continue105::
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
                        goto __continue131
                    end
                    hero:RemoveAbility(a:GetAbilityName())
                end
                ::__continue131::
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
                goto __continue198
            end
            if u:IsIllusion() or u:IsSummoned() or u:IsDominated() or __TS__StringStartsWith(
                u:GetUnitName(),
                "npc_ld_"
            ) then
                UTIL_Remove(u)
            end
        end
        ::__continue198::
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
                goto __continue222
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
        ::__continue222::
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
                    goto __continue229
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
            ::__continue229::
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
                    goto __continue245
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
            ::__continue245::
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
                goto __continue259
            end
            if (u:GetAbsOrigin() - h:GetAbsOrigin()):Length2D() > 600 then
                goto __continue259
            end
            local order = self:CreepOrder(u, h)
            if order == nil then
                goto __continue259
            end
            ExecuteOrderFromTable(order)
            casts = casts + 1
        end
        ::__continue259::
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
                    goto __continue275
                end
                local kv = a:GetAbilityKeyValues()
                if not (scepter and mark(nil, kv, "IsGrantedByScepter")) and not (shard and mark(nil, kv, "IsGrantedByShard")) then
                    goto __continue275
                end
                local ____p_opened_78 = p.opened
                ____p_opened_78[#____p_opened_78 + 1] = a:GetAbilityName()
                a:SetHidden(false)
                if a:GetLevel() < 1 then
                    a:SetLevel(1)
                end
            end
            ::__continue275::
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
                goto __continue316
            end
            self:Toast(p, won ~= nil and "bet_win" or "bet_lose", won ~= nil and won.amount or b.amount)
        end
        ::__continue316::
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
                goto __continue340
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
        ::__continue340::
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
                goto __continue351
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
        ::__continue351::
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
