"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Language = "km" | "en";

export const translations = {
  km: {
    // Nav & Brand
    brandName: "រែកខ្មែរ",
    brandSub: "REK KHMER",
    navHome: "ទំព័រដើម",
    navPlay: "លេង",
    navRules: "របៀបលេង",
    navSettings: "ការកំណត់",
    navStats: "ស្ថិតិ",
    langName: "ភាសាខ្មែរ",
    footerTradition: "ល្បែងប្រពៃណី · Khmer tradition, shared across generations",

    // Home
    heroEyebrow: "ល្បែងយុទ្ធសាស្ត្រប្រពៃណីខ្មែរ",
    heroTitle1: "ចូលរួមលេង",
    heroTitle2: "រែកខ្មែរ",
    heroDesc: "គិតគូរគ្រប់ជំហាន រៀនពីក្បួនបុរាណ និងលេងជាមួយមិត្តភក្តិលើក្តាររែកឌីជីថល។",
    startPlaying: "ចាប់ផ្តើមលេង",
    learnRules: "ស្វែងយល់ពីច្បាប់",
    lobbyEyebrow: "ចាប់ផ្តើមដំណើររបស់អ្នក",
    lobbyTitle: "សូមស្វាគមន៍មកកាន់សង្វៀន",
    lobbySub: "ជ្រើសរើសចលនាបន្ទាប់របស់អ្នក",
    arenaTitle: "សង្វៀនលេង",
    arenaSub: "Play Arena · ជ្រើសរើសរបៀបលេងដែលសាកសមនឹងអ្នក។",
    modeOnline: "លេងអនឡាញ",
    modeOnlineSub: "Play Online",
    modeOnlineDesc: "បង្កើតបន្ទប់ ឬចូលរួមលេងជាមួយមិត្តភក្តិ។",
    modeAi: "លេងជាមួយ AI",
    modeAiSub: "Play with AI",
    modeAiDesc: "សាកល្បងយុទ្ធសាស្ត្រជាមួយគូប្រកួត AI ៣ កម្រិត (ងាយ, មធ្យម, ពិបាក)។",
    modeFriend: "លេងជាមួយមិត្ត",
    modeFriendSub: "Play with Friend",
    modeFriendDesc: "លេងពីរនាក់ប្ដូរវេន។ អ្នកលេងទាំងពីរអាចជ្រើស និងដើរកូនរបស់ខ្លួន។",
    enterGame: "ចូលលេង",
    cardRulesTitle: "របៀបលេង",
    cardRulesSub: "Rules",
    cardRulesDesc: "ស្វែងយល់ពីចលនា និងក្បួនចាប់កូន។",
    cardSettingsTitle: "ការកំណត់",
    cardSettingsSub: "Settings",
    cardSettingsDesc: "កែប្រែរូបរាងក្តារ និងបរិយាកាស។",
    cardStatsTitle: "ស្ថិតិ",
    cardStatsSub: "Stats",
    cardStatsDesc: "មើលលទ្ធផល និងសមិទ្ធផលរបស់អ្នក។",
    comingSoonTitle: "មកដល់ឆាប់ៗនេះ!",
    comingSoonDesc: "មុខងារនេះកំពុងស្ថិតក្នុងការអភិវឌ្ឍ និងនឹងមកដល់ឆាប់ៗនេះ។ សូមសាកល្បងលេងជាមួយ AI ជាមុនសិន!",
    comingSoonBadge: "មកដល់ឆាប់ៗ",
    closeBtn: "យល់ព្រម",
    playAiBtn: "លេងជាមួយ AI ជំនួសវិញ",

    // AI Selection
    aiSelectEyebrow: "លេងជាមួយបញ្ញាសិប្បនិម្មិត",
    aiSelectTitle: "ជ្រើសរើសកម្រិត AI",
    aiSelectDesc: "ជ្រើសរើសកម្រិតដែលសាកសម មុនចាប់ផ្តើមការប្រកួត",
    aiEasy: "កម្រិតងាយ",
    aiEasySub: "Easy",
    aiEasyDesc: "AI ដើរដោយចៃដន្យ · ល្អសម្រាប់អ្នកចាប់ផ្តើម",
    aiMedium: "កម្រិតមធ្យម",
    aiMediumSub: "Medium",
    aiMediumDesc: "AI ស្វែងរក 2 ជំហាន · ប្រកួតល្អ",
    aiHard: "កម្រិតពិបាក",
    aiHardSub: "Hard",
    aiHardDesc: "AI ស្វែងរក 3 ជំហាន + Alpha-Beta · ពិបាកណាស់",
    aiExpert: "កម្រិតជំនាញ",
    aiExpertSub: "Expert",
    aiExpertDesc: "AI ស្វែងរក 4 ជំហាន · សម្រាប់អ្នកលេងជំនាញ",
    aiSelectPick: "ជ្រើសរើស",
    backHome: "ត្រឡប់ទៅទំព័រដើម",

    // Board / Gameplay
    playWithAiTitle: "លេងជាមួយបញ្ញាសិប្បនិម្មិត",
    playWithFriendTitle: "លេងជាមួយមិត្តភក្តិ",
    rekBoardTitle: "ក្តាររែក",
    aiSuffix: "AI",
    twoPlayersSuffix: "២ នាក់",
    changeLevelBtn: "ប្តូរ Level",
    kingLockLabel: "មិនរែកចាញ់",
    kingLockSub: "King-Lock",
    winnerLabel: "អ្នកឈ្នះ៖",
    winnerP1: "អ្នកលេងទី ១",
    winnerP2: "អ្នកលេងទី ២",
    winnerAiSuffix: "ឈ្នះ!",
    aiThinking: "AI កំពុងគិត...",
    turnPlayer: "វេនអ្នកលេងទី",
    turnP1Red: "១ · ក្រហម",
    turnP2Blue: "២ · ខៀវ",
    rowLabel: "ជួរដេក",
    colLabel: "ជួរឈរ",
    pieceKing: "ស្តេច",
    pieceSoldier: "ទាហាន",
    redColor: "ក្រហម",
    blueColor: "ខៀវ",
    capturedLabel: "ចាប់បាន",
    piecesUnit: "កូន",
    player1Title: "អ្នកលេងទី ១",
    player1Sub: "ក្រហម · ចាប់ផ្តើមមុន",
    player2Title: "អ្នកលេងទី ២",
    aiPlayerTitle: "បញ្ញាសិប្បនិម្មិត",
    historyTitle: "ប្រវត្តិការដើរ",
    turnsUnit: "វេន",
    historyEmpty: "ការដើររបស់អ្នកនឹងបង្ហាញនៅទីនេះ។",
    hintTitle: "ច្បាប់ចាប់គូ",
    hintDesc: "ផ្លាស់ទីតាមជួរដេក ឬជួរឈរ។ កូនមិនអាចរំលងកូនផ្សេងបានទេ។",
    recommendTitle: "ជម្រើសដែលបានណែនាំ",
    recommendSub: "3 ជម្រើស",
    recommendPick: "ជ្រើសរើសការផ្លាស់ទីនេះ",
    gameMusicAutoplayBlocked: "កម្មវិធីរុករកបានរារាំងការចាក់ស្វ័យប្រវត្តិ។ ចុចកន្លែងណាមួយលើទំព័រដើម្បីចាប់ផ្តើមតន្ត្រី។",
    gameMusicLoadError: "មិនអាចផ្ទុកឯកសារចម្រៀងបានទេ។",
    gameOverEyebrow: "ចប់ការប្រកួត",
    gameOverKingLockWon: "ចាប់បានកូនសត្រូវ ២ ក្នុងពេលតែមួយ",
    gameOverKingCaptured: "ស្តេចរបស់គូប្រកួតត្រូវបានចាប់",
    playAgainBtn: "លេងម្ដងទៀត",
    gameLoading: "កំពុងស្តារការប្រកួតដែលបានរក្សាទុក...",
    gameSaveCorrupt: "ទិន្នន័យការប្រកួតដែលបានរក្សាទុកមិនត្រឹមត្រូវ។ ការប្រកួតថ្មីនឹងចាប់ផ្តើម។",
    gameSaveReadError: "មិនអាចអានការប្រកួតដែលបានរក្សាទុកបានទេ។",
    gameSaveWriteError: "មិនអាចរក្សាទុកការប្រកួតបានទេ។",
    exitMatchBtn: "ចេញពីការប្រកួត",
    exitMatchTitle: "តើអ្នកចង់ចេញពីការប្រកួតមែនទេ?",
    exitMatchDesc: "ការប្រកួតបច្ចុប្បន្ន និងការរក្សាទុករបស់វានឹងត្រូវបិទ។",
    exitMatchConfirm: "ចេញពីការប្រកួត",
    continuePlaying: "បន្តលេង",
    exitMatchError: "មិនអាចបិទការប្រកួតដែលបានរក្សាទុកបានទេ។",
    statsErrorWarning: "ស្ថិតិដែលបានរក្សាទុកមិនត្រឹមត្រូវ។ សូមចូលទៅទំព័រស្ថិតិដើម្បីកំណត់ឡើងវិញ។",
    statsErrorRead: "មិនអាចអានស្ថិតិដែលបានរក្សាទុកបានទេ។ សូមចូលទៅទំព័រស្ថិតិដើម្បីកំណត់ឡើងវិញ។",

    // Settings
    settingsEyebrow: "កែសម្រួលបទពិសោធន៍របស់អ្នក",
    settingsTitle: "ការកំណត់",
    settingsSub: "ជ្រើសរើសរូបរាង និងភាសាដែលអ្នកចូលចិត្ត។ ការកំណត់នឹងរក្សាទុកក្នុងឧបករណ៍នេះ។",
    musicSettingsTitle: "តន្ត្រីក្នុងហ្គេម",
    musicSettingsDesc: "ចាក់ចម្រៀងផ្ទៃខាងក្រោយដោយស្វ័យប្រវត្តិនៅទូទាំងគេហទំព័រ។",
    musicSettingsLabel: "បើកតន្ត្រី",
    musicSettingsHelp: "អាចបិទបានគ្រប់ពេល",
    musicPreferenceReadError: "មិនអាចអានការកំណត់តន្ត្រីបានទេ។",
    musicPreferenceSaveError: "មិនអាចរក្សាទុកការកំណត់តន្ត្រីបានទេ។",
    settingsLangTitle: "ភាសា",
    settingsLangSub: "Language",
    settingsLangDesc: "ជ្រើសរើសភាសាសម្រាប់ចំណុចប្រទាក់អ្នកប្រើប្រាស់។",
    settingsBoardThemeTitle: "ប្តូរក្តាររែក",
    settingsBoardThemeSub: "Board Theme",
    settingsBoardThemeDesc: "ផ្លាស់ប្តូរពណ៌ការ៉េ និងស៊ុមក្តារនៅទូទាំងគេហទំព័រ។",
    settingsBgThemeTitle: "ប្តូរ Theme Background",
    settingsBgThemeSub: "Background",
    settingsBgThemeDesc: "ជ្រើសរើសពណ៌ផ្ទៃខាងក្រោយដែលងាយស្រួលមើល។",
    previewTitle: "មើលជាមុន · Live Preview",
    previewSub: "គំរូក្តាររែករបស់អ្នក",
    previewNote: "ការផ្លាស់ប្តូររបស់អ្នកអនុវត្តភ្លាមៗទៅគ្រប់ទំព័រ។",
    themeWood: "ឈើបុរាណ",
    themeWoodEn: "Classic Wood",
    themeStone: "ថ្មភក់អង្គរ",
    themeStoneEn: "Angkor Stone",
    themeEmerald: "ត្បូងមរកត",
    themeEmeraldEn: "Emerald",
    themeRoyal: "រាជវង្ស",
    themeRoyalEn: "Royal Red-Gold",
    bgCream: "ពណ៌ពងមាន់",
    bgCreamEn: "Warm Cream",
    bgTemple: "ប្រាសាទបុរាណ",
    bgTempleEn: "Temple Sand",
    bgDark: "រាត្រី",
    bgDarkEn: "Dark Mode",

    // Stats
    statsEyebrow: "ដំណើររបស់អ្នក",
    statsTitle: "ស្ថិតិការប្រកួត",
    statsSub: "លទ្ធផលការលេងរបស់អ្នកត្រូវបានរក្សាទុកក្នុងឧបករណ៍នេះ។",
    statWins: "ឈ្នះ · Wins",
    statLosses: "ចាញ់ · Losses",
    statWinRate: "ភាគរយឈ្នះ · Win Rate",
    statCaptured: "កូនដែលចាប់បាន · Pieces Captured",
    statsTotalGames: "សរុបការប្រកួត៖",
    statsNote: "អត្រាឈ្នះគិតតាមលទ្ធផលប្រកួតជាមួយ AI និងមិត្តភក្តិ។",
    resetStatsBtn: "កំណត់ស្ថិតិឡើងវិញ",
    statsCorruptError: "ទិន្នន័យស្ថិតិមិនត្រឹមត្រូវ។ សូមកំណត់ឡើងវិញដើម្បីចាប់ផ្តើមថ្មី។",
    statsReadError: "មិនអាចអានទិន្នន័យស្ថិតិបានទេ។ សូមកំណត់ឡើងវិញដើម្បីចាប់ផ្តើមថ្មី។",

    // Rules
    rulesEyebrow: "សៀវភៅណែនាំ · GAME GUIDE",
    rulesTitle: "របៀបលេងរែកខ្មែរ",
    rulesSub: "ស្វែងយល់ពីចលនា និងក្បួនចាប់កូននៅលើក្តារ ៨ × ៨។",
    rule1Title: "ចលនាកូន",
    rule1Text1: "ស្តេច និងទាហានទាំងអស់ផ្លាស់ទីតាមជួរដេក ឬជួរឈរ តាមចំនួនការ៉េទំនេរដែលចង់បាន។ មិនអាចដើរទ្រេត ឬរំលងកូនផ្សេងបានទេ។",
    rule1Text2: "អ្នកលេងម្នាក់ៗមានស្តេច ១ និងទាហាន ១៥។ តាមការរៀបចំនេះ កូនខៀវនៅខាងលើ ស្តេចនៅជួរទី ២ ខាងស្ដាំ; កូនក្រហមនៅខាងក្រោម ស្តេចនៅជួរទី ៧ ខាងឆ្វេង។ ក្រហមដើរមុន។",
    rule2Title: "ការរែក · Custodian Capture",
    rule2Text: "នៅពេលកូនរបស់អ្នកទៅឈរចន្លោះកូនសត្រូវដែលនៅជាប់ភ្លាមៗសងខាង តាមទិសដេក ឬឈរ កូនសត្រូវទាំងពីរនោះត្រូវបានចាប់ចេញពីក្តារ។ ចាប់តែកូនពីរដែលអមសងខាងប៉ុណ្ណោះ មិនចាប់កូនដែលដើរ ឬកូនផ្សេងដែលនៅឆ្ងាយបន្តតាមជួរដេកទេ។",
    rule2Example: "កូនពណ៌ក្រហមឈរចន្លោះកូនពណ៌ខៀវទាំងពីរ។",
    rule3Title: "មិនស៊ីកូនដែលត្រូវគាប",
    rule3Text: "កូនសត្រូវដែលនៅចន្លោះកូនយើងពីរ មិនត្រូវបានស៊ីដោយសារតែការគាបទេ។ ការស៊ីកូនកើតឡើងតែពេលដើរកូនទៅចន្លោះកណ្តាលនៃកូនសត្រូវពីរដែលជាប់គ្នា ហើយស៊ីតែកូនសត្រូវទាំងពីរដែលនៅអមសងខាងនោះប៉ុណ្ណោះ។",
    rule3Example: "កូនខៀវនៅចន្លោះកូនក្រហមពីរ ប៉ុន្តែមិនត្រូវបានស៊ីទេ។",
    rule4Title: "ការបិទជិត និងការឈ្នះ",
    rule4Text1: "កូនត្រូវបានចាប់នៅពេលកូនសត្រូវបិទគ្រប់ច្រកដើរដែលជាប់លើក្តារ; កូនខ្លួនឯងមិនអាចបិទច្រកដើម្បីចាប់កូននោះបានទេ។ កូនសត្រូវច្រើនអាចត្រូវបានចាប់ក្នុងចលនាតែមួយ។ អ្នកឈ្នះគឺអ្នកដែលចាប់ស្តេចរបស់គូប្រកួតបាន។",
    rule4Text2: "ជម្រើស “មិនរែកចាញ់” កំណត់ស្តេចនៅកន្លែងដើម ហើយអ្នកឈ្នះត្រូវចាប់កូនសត្រូវយ៉ាងតិចពីរក្នុងចលនាតែមួយ។",
    rulesHistoryEyebrow: "បេតិកភណ្ឌខ្មែរ",
    rulesHistoryTitle: "ល្បែងដែលបន្តពីជំនាន់មួយទៅជំនាន់មួយ",
    rulesHistoryText: "រែកខ្មែរ គឺជាល្បែងយុទ្ធសាស្ត្រប្រពៃណីដែលត្រូវបានរៀន និងលេងក្នុងសហគមន៍ខ្មែរ។ ច្បាប់អាចមានភាពខុសគ្នាតាមតំបន់ និងតាមគ្រួសារ ដោយសារការបង្រៀនផ្ទាល់មាត់។ កំណែឌីជីថលនេះប្រើច្បាប់ដែលបានពិពណ៌នានៅខាងលើ ដើម្បីឱ្យអ្នកលេងងាយស្រួលសាកល្បង និងចែករំលែក។",

    // Online
    onlineEyebrow: "សង្វៀនអនឡាញ · ONLINE ARENA",
    onlineTitle: "លេងជាមួយគូប្រកួតពីគ្រប់ទីកន្លែង",
    onlineSub: "បង្កើតបន្ទប់ឯកជន ឬចូលរួមជាមួយលេខកូដដែលមិត្តភក្តិផ្ញើឱ្យ។",
    onlineCreateTitle: "បង្កើតបន្ទប់",
    onlineCreateDesc: "បង្កើតលេខកូដសម្រាប់អញ្ជើញមិត្តភក្តិចូលរួមប្រកួត។",
    onlineCreateBtn: "បង្កើតបន្ទប់ថ្មី",
    onlineRoomCodeLabel: "លេខកូដបន្ទប់",
    onlineCopyBtn: "ចម្លង",
    onlineJoinTitle: "ចូលរួមបន្ទប់",
    onlineJoinDesc: "បញ្ចូលលេខកូដ ៦ តួអក្សររបស់បន្ទប់ដែលអ្នកចង់ចូលរួម។",
    onlineJoinPlaceholder: "ឧ. ABC123",
    onlineJoinBtn: "ចូលរួម",
    onlineDemoCreated: "បន្ទប់សាកល្បងបានបង្កើត។ ការភ្ជាប់អ្នកលេងត្រូវការម៉ាស៊ីនមេ real-time។",
    onlineCodeError: "សូមបញ្ចូលលេខកូដបន្ទប់ ៦ តួអក្សរ។",
    onlineCodeSuccess: "ត្រឹមត្រូវ។ រង់ចាំការភ្ជាប់ម៉ាស៊ីនមេ real-time។",
    onlineCopied: "បានចម្លងលេខកូដបន្ទប់!",
    onlineCopyFailed: "មិនអាចចម្លងដោយស្វ័យប្រវត្តិបានទេ។ សូមជ្រើសរើសលេខកូដដើម្បីចម្លង។",
    onlineNote: "ចំណាំ៖ ចំណុចប្រទាក់បន្ទប់នេះរួចរាល់សម្រាប់ការភ្ជាប់ ប៉ុន្តែមុខងារសមកាលកម្មអ្នកលេងត្រូវការម៉ាស៊ីនមេ WebSocket ដែលមិនទាន់បានកំណត់។",
  },
  en: {
    // Nav & Brand
    brandName: "Rek Khmer",
    brandSub: "CAMBODIAN STRATEGY",
    navHome: "Home",
    navPlay: "Play",
    navRules: "Rules",
    navSettings: "Settings",
    navStats: "Stats",
    langName: "English",
    footerTradition: "Traditional Strategy Game · Khmer tradition, shared across generations",

    // Home
    heroEyebrow: "TRADITIONAL CAMBODIAN STRATEGY",
    heroTitle1: "Play",
    heroTitle2: "Rek Khmer",
    heroDesc: "Plan every move carefully, master ancient tactics, and play with friends or AI on a digital Rek board.",
    startPlaying: "Start Playing",
    learnRules: "Learn Rules",
    lobbyEyebrow: "BEGIN YOUR JOURNEY",
    lobbyTitle: "Welcome to the Arena",
    lobbySub: "Choose your next move",
    arenaTitle: "Play Arena",
    arenaSub: "Select a game mode that matches your style.",
    modeOnline: "Play Online",
    modeOnlineSub: "Play Online",
    modeOnlineDesc: "Create a private room or join friends online.",
    modeAi: "Play with AI",
    modeAiSub: "Play with AI",
    modeAiDesc: "Test your strategy against 3 AI levels (Easy, Medium, Hard).",
    modeFriend: "Play with Friend",
    modeFriendSub: "Pass & Play",
    modeFriendDesc: "2-player local mode on the same device. Take turns moving pieces.",
    enterGame: "Play Now",
    cardRulesTitle: "Game Rules",
    cardRulesSub: "Rules Guide",
    cardRulesDesc: "Learn piece movements and custodian capture tactics.",
    cardSettingsTitle: "Settings",
    cardSettingsSub: "Preferences",
    cardSettingsDesc: "Customize board themes, background, and language.",
    cardStatsTitle: "Statistics",
    cardStatsSub: "Match History",
    cardStatsDesc: "View your match records, win rates, and achievements.",
    comingSoonTitle: "Coming Soon!",
    comingSoonDesc: "This feature is currently under development and will be available soon. Try playing against the AI in the meantime!",
    comingSoonBadge: "Coming Soon",
    closeBtn: "Got it",
    playAiBtn: "Play with AI Instead",

    // AI Selection
    aiSelectEyebrow: "PLAY VS COMPUTER",
    aiSelectTitle: "Choose AI Level",
    aiSelectDesc: "Select an AI difficulty level before starting your match",
    aiEasy: "Easy",
    aiEasySub: "Beginner",
    aiEasyDesc: "Random moves & casual tactics · Great for learning the game",
    aiMedium: "Medium",
    aiMediumSub: "Balanced",
    aiMediumDesc: "2-ply minimax lookahead · Good challenge for casual players",
    aiHard: "Hard",
    aiHardSub: "Master",
    aiHardDesc: "3-ply Alpha-Beta search + tactical evaluation · Very tough",
    aiExpert: "Expert",
    aiExpertSub: "Elite",
    aiExpertDesc: "4-ply Alpha-Beta search · Designed for advanced players",
    aiSelectPick: "Select",
    backHome: "Back to Home",

    // Board / Gameplay
    playWithAiTitle: "Play with Artificial Intelligence",
    playWithFriendTitle: "Play with Friend",
    rekBoardTitle: "Rek Board",
    aiSuffix: "AI",
    twoPlayersSuffix: "2 Players",
    changeLevelBtn: "Change Level",
    kingLockLabel: "King-Lock Mode",
    kingLockSub: "King-Lock",
    winnerLabel: "Winner:",
    winnerP1: "Player 1",
    winnerP2: "Player 2",
    winnerAiSuffix: "Wins!",
    aiThinking: "AI is thinking...",
    turnPlayer: "Turn: Player",
    turnP1Red: "1 · Red",
    turnP2Blue: "2 · Blue",
    rowLabel: "Row",
    colLabel: "Col",
    pieceKing: "King",
    pieceSoldier: "Soldier",
    redColor: "Red",
    blueColor: "Blue",
    capturedLabel: "Captured",
    piecesUnit: "pieces",
    player1Title: "Player 1",
    player1Sub: "Red · Plays first",
    player2Title: "Player 2",
    aiPlayerTitle: "Artificial Intelligence",
    historyTitle: "Move History",
    turnsUnit: "moves",
    historyEmpty: "Your moves will appear here.",
    hintTitle: "Custodian Capture (Rek)",
    hintDesc: "Move along orthogonal lines. Moving between 2 enemy pieces captures both.",
    recommendTitle: "Recommended moves",
    recommendSub: "3 options",
    recommendPick: "Select this move",
    gameMusicAutoplayBlocked: "Your browser blocked autoplay. Click or tap anywhere on the page to start the music.",
    gameMusicLoadError: "Could not load the music file.",
    gameOverEyebrow: "GAME OVER",
    gameOverKingLockWon: "Captured 2 enemy pieces in a single move",
    gameOverKingCaptured: "Opponent's King has been captured",
    playAgainBtn: "Play Again",
    gameLoading: "Restoring your saved game...",
    gameSaveCorrupt: "Saved game data is invalid. A new game will start.",
    gameSaveReadError: "Could not read the saved game.",
    gameSaveWriteError: "Could not save the game.",
    exitMatchBtn: "Exit Match",
    exitMatchTitle: "Are you sure you want to exit the match?",
    exitMatchDesc: "The current match and its saved progress will be discarded.",
    exitMatchConfirm: "Exit Match",
    continuePlaying: "Continue Playing",
    exitMatchError: "Could not clear the saved match.",
    statsErrorWarning: "Stored statistics are corrupted. Please visit Stats page to reset.",
    statsErrorRead: "Could not read saved stats. Please visit Stats page to reset.",

    // Settings
    settingsEyebrow: "CUSTOMIZE YOUR EXPERIENCE",
    settingsTitle: "Settings",
    settingsSub: "Choose your favorite board appearance and language. Settings are saved locally.",
    musicSettingsTitle: "Game Music",
    musicSettingsDesc: "Automatically play background music throughout the website.",
    musicSettingsLabel: "Enable music",
    musicSettingsHelp: "You can turn it off anytime",
    musicPreferenceReadError: "Could not read the music setting.",
    musicPreferenceSaveError: "Could not save the music setting.",
    settingsLangTitle: "Language",
    settingsLangSub: "Language Options",
    settingsLangDesc: "Select your preferred user interface language.",
    settingsBoardThemeTitle: "Board Theme",
    settingsBoardThemeSub: "Board Colors",
    settingsBoardThemeDesc: "Change the board square colors and frame style.",
    settingsBgThemeTitle: "Background Theme",
    settingsBgThemeSub: "Display Mode",
    settingsBgThemeDesc: "Choose a background color theme that suits your eyes.",
    previewTitle: "Live Preview",
    previewSub: "Sample Rek board configuration",
    previewNote: "Changes apply immediately across all pages.",
    themeWood: "Classic Wood",
    themeWoodEn: "Traditional Wood",
    themeStone: "Angkor Stone",
    themeStoneEn: "Sandstone Finish",
    themeEmerald: "Emerald",
    themeEmeraldEn: "Green Jade",
    themeRoyal: "Royal Red-Gold",
    themeRoyalEn: "Palace Crimson",
    bgCream: "Warm Cream",
    bgCreamEn: "Light Amber",
    bgTemple: "Temple Sand",
    bgTempleEn: "Stone Warmth",
    bgDark: "Dark Mode",
    bgDarkEn: "Night Canvas",

    // Stats
    statsEyebrow: "YOUR PROGRESS",
    statsTitle: "Match Statistics",
    statsSub: "Your match history and performance are stored on this device.",
    statWins: "Wins",
    statLosses: "Losses",
    statWinRate: "Win Rate",
    statCaptured: "Pieces Captured",
    statsTotalGames: "Total Matches:",
    statsNote: "Win rate calculated from both AI and local friend matches.",
    resetStatsBtn: "Reset Statistics",
    statsCorruptError: "Statistics data is corrupted. Please reset to start fresh.",
    statsReadError: "Could not read statistics data. Please reset to start fresh.",

    // Rules
    rulesEyebrow: "GAME GUIDE & RULES",
    rulesTitle: "How to Play Rek Khmer",
    rulesSub: "Master piece movement and custodian captures on the 8 × 8 board.",
    rule1Title: "Piece Movement",
    rule1Text1: "Kings and soldiers move along orthogonal rows and columns across any number of unoccupied squares (like a Rook). Pieces cannot move diagonally or jump over other pieces.",
    rule1Text2: "Each player commands 1 King and 15 Soldiers. Blue starts at the top with its King on row 2 right; Red starts at the bottom with its King on row 7 left. Red moves first.",
    rule2Title: "Custodian Capture (Rek)",
    rule2Text: "When your piece moves directly between two adjacent enemy pieces horizontally or vertically ([Enemy, You, Enemy]), both enemy pieces are captured. Only the two directly flanking enemy pieces are captured.",
    rule2Example: "The Red piece moved directly between two Blue pieces.",
    rule3Title: "No Capture When Trapped Between Enemies",
    rule3Text: "An enemy piece caught between two of your pieces is not captured by sandwiching. Capture occurs ONLY when a piece actively moves between two enemy pieces, capturing both flanked pieces.",
    rule3Example: "Blue piece stands between two Red pieces, but is not captured.",
    rule4Title: "Surrounding & Victory",
    rule4Text1: "A piece is captured when enemy pieces block every on-board orthogonal escape. Friendly pieces do not count as capturers, and multiple trapped enemy pieces may be captured at once. You win by capturing the opponent's King.",
    rule4Text2: "In 'King-Lock' mode, kings cannot be moved, and victory is achieved by capturing at least 2 enemy pieces in a single move.",
    rulesHistoryEyebrow: "KHMER HERITAGE",
    rulesHistoryTitle: "A Tradition Passed Through Generations",
    rulesHistoryText: "Rek Khmer is a traditional strategy game cherished in Cambodian culture. While subtle regional variants exist through oral history, this digital edition adheres to classic tournament rules for easy learning and sharing.",

    // Online
    onlineEyebrow: "ONLINE MULTIPLAYER",
    onlineTitle: "Play Against Friends Anywhere",
    onlineSub: "Create a private game room or join with a 6-character room code.",
    onlineCreateTitle: "Create Room",
    onlineCreateDesc: "Generate a private room code to invite a friend to play.",
    onlineCreateBtn: "Create New Room",
    onlineRoomCodeLabel: "Room Code",
    onlineCopyBtn: "Copy",
    onlineJoinTitle: "Join Room",
    onlineJoinDesc: "Enter the 6-character room code shared by your friend.",
    onlineJoinPlaceholder: "e.g. ABC123",
    onlineJoinBtn: "Join Room",
    onlineDemoCreated: "Demo room created. Live multiplayer requires a WebSocket real-time server.",
    onlineCodeError: "Please enter a valid 6-character room code.",
    onlineCodeSuccess: "Valid code. Waiting for WebSocket server connection.",
    onlineCopied: "Room code copied to clipboard!",
    onlineCopyFailed: "Could not auto-copy. Please select and copy the code manually.",
    onlineNote: "Note: The room interface is ready, but player synchronization requires a WebSocket backend server.",
  },
} as const;

export type TranslationKey = keyof typeof translations.km;

type LanguageContextValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: (key: TranslationKey) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("km");
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("rek-lang") as Language | null;
    if (saved && (saved === "km" || saved === "en")) {
      setLangState(saved);
      document.documentElement.lang = saved;
    }
    setInitialized(true);
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    document.documentElement.lang = newLang;
    try {
      localStorage.setItem("rek-lang", newLang);
    } catch {
      // Ignore localStorage errors
    }
  };

  const toggleLang = () => {
    setLang(lang === "km" ? "en" : "km");
  };

  const t = useMemo(() => {
    return (key: TranslationKey): string => {
      const dict = translations[lang] || translations.km;
      return dict[key] || translations.km[key] || (key as string);
    };
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, toggleLang, t }),
    [lang, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
