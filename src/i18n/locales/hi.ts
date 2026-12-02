const base = { translation: { greeting: "थोड़ी जिज्ञासा नई दुनिया खोलती है।", subtitle: "आपकी रोज़ की खोज यहीं से शुरू होती है।", daily: "आज की चुनौती", start: "आज का क्विज़ शुरू करें", continue: "अपनी लय बनाए रखें", categories: "अपनी रुचि से खोजें", seeAll: "सभी देखें", leaderboard: "वैश्विक लीडरबोर्ड", yourProgress: "आपकी प्रगति", streak: "लगातार दिन", points: "अंक", questions: "उत्तर दिए गए प्रश्न", home: "होम", discover: "खोजें", rankings: "रैंकिंग", profile: "प्रोफ़ाइल", question: "प्रश्न", of: "में से", next: "जारी रखें", check: "उत्तर जाँचें", correct: "शानदार! सही उत्तर।", incorrect: "अच्छी कोशिश! कुछ नया सीखें।", explanation: "मुख्य विचार", finish: "परिणाम देखें", playAgain: "एक और राउंड", back: "होम पर वापस", choose: "सबसे अच्छा उत्तर चुनें", languages: "भाषा", welcome: "वापस स्वागत है", level: "जिज्ञासु खोजकर्ता" }};
const additional = {
    heroDescriptionCompact: "आपका साथी तैयार है!",
    leaderboardCountPrefix: "अब तक",
    leaderboardCountSuffix: "लोग शामिल हुए हैं",
    winnerTrophyLabel: "प्रथम स्थान की ट्रॉफी",
    leaderboardTop10: "XP के आधार पर शीर्ष 10 सत्यापित Pi उपयोगकर्ता।",
    leaderboardLoading: "लाइव रैंकिंग लोड हो रही है…",
    leaderboardLoadError: "अभी रैंकिंग लोड नहीं हो सकी।",
    leaderboardRetry: "फिर कोशिश करें",
    leaderboardEmpty: "लीडरबोर्ड पर अभी तक कोई सत्यापित Pioneer नहीं है।",
    leaderboardPublicNote: "XP के आधार पर शीर्ष 10 सत्यापित Pi उपयोगकर्ता।",
    settings: "सेटिंग्स",
    audioSettingsTitle: "ऑडियो सेटिंग्स",
    soundEffectsSetting: "क्लिक और ध्वनि प्रभाव",
    backgroundMusicSetting: "बैकग्राउंड संगीत",
    musicVolumeSetting: "संगीत की आवाज़",
    quizLanguageHelp: "प्रश्नों की भाषा चुनें। यह सेटिंग इंटरफ़ेस की भाषा से स्वतंत्र है।",
    questionBankEmptyForLocale: "{{locale}} क्विज़ भाषा के लिए कोई स्वीकृत श्रेणी उपलब्ध नहीं है। इंटरफ़ेस और क्विज़ की भाषाएँ अलग हो सकती हैं।",
    switchQuizToEnglish: "प्रश्नों के लिए अंग्रेज़ी इस्तेमाल करें",
    questionBankExhausted: "आपने इस भाषा और क्विज़ पथ के सभी स्वीकृत प्रश्नों के उत्तर दे दिए हैं।",

    quizLanguage: "प्रश्नोत्तरी की भाषा",
demoTranslationUnavailable: 'कुछ डेमो प्रश्नों का अभी इस भाषा में अनुवाद नहीं हुआ है। इस राउंड के लिए मौजूदा भाषा बनाए रखें।',     openMenu: "मेनू खोलें", closeMenu: "मेनू बंद करें", chooseTheme: "थीम चुनें", themes: "थीम", chooseUniverse: "अपना ब्रह्मांड चुनें", personalizeAppearance: "दिखावट को अनुकूलित करें", close: "बंद करें", lightMode: "लाइट मोड", darkMode: "डार्क मोड", lightThemeTip: "उजले रूप के लिए लाइट थीम आज़माएँ।", reduceMotion: "गतिशीलता कम करें", on: "चालू", off: "बंद", muteSound: "आवाज़ बंद करें", enableSound: "आवाज़ चालू करें", soundOn: "आवाज़ चालू", soundOff: "आवाज़ बंद", openProfile: "प्रोफ़ाइल खोलें",
    brandHomeLabel: "BrainQuiz होम", cosmicQuiz: "कॉस्मिक क्विज़", liveQuest: "लाइव चुनौती", heroTitleLine1: "क्या आप खोजने के लिए तैयार हैं", heroTitleLine2: "जो असंभव लगता है?", heroDescription: "आपका जिज्ञासु साथी तैयार है। रोमांचक सवालों, रोचक तथ्यों और शानदार खोजों की दुनिया में कदम रखें।", coPilot: "आपका कॉस्मिक साथी", minutes: "5 मिनट", stageBasedQuiz: "चरण-आधारित क्विज़", keepSparkAlive: "अपनी जिज्ञासा की चिंगारी बनाए रखें", curiosityAddsUp: "आपकी जिज्ञासा बढ़ती जाती है", findNextSpark: "अपनी अगली चिंगारी खोजें", thisWeek: "इस सप्ताह", yourJourney: "आपकी यात्रा", accuracy: "सटीकता", keepExploring: "खोज जारी रखें!", firstAnswerProgress: "आपके पहले प्रश्न का उत्तर देने पर प्रगति की यात्रा शुरू होगी।",
    stageNumber: "चरण {{stage}}", questionCount: "{{count}} प्रश्न", readyWhen: "आप तैयार हों तो हम भी तैयार हैं!", niceWork: "बहुत बढ़िया!", savingAnswer: "उत्तर सहेजा जा रहा है…", loadingQuestion: "प्रश्न लोड हो रहा है…", dailyChallengeComplete: "दैनिक चुनौती पूरी हुई", resultHeadline: "जिज्ञासा आप पर खूब जँचती है।", resultDescription: "आपने कुछ नया खोजने के लिए समय निकाला। यह एक जीत है।", scoreOfQuestions: "{{total}} में से {{score}} सही", earnedToday: "आज अर्जित", streakProgress: "लगातार दिनों की प्रगति", worldOfIdeas: "विचारों की दुनिया", discoverLead: "एक सवाल का पीछा करें, नई रुचि खोजें और तलाश जारी रखें।", randomQuestions: "यादृच्छिक प्रश्न", approvedCategories: "सभी स्वीकृत श्रेणियाँ", globalCommunity: "वैश्विक समुदाय", communityLead: "रोज़ की जिज्ञासा का मिलकर उत्सव।", noScores: "अभी तक किसी Pioneer का स्कोर दर्ज नहीं हुआ है। यहाँ दिखने के लिए सर्वर क्विज़ पूरी करें।", completeQuizForRank: "यहाँ दिखने के लिए सर्वर क्विज़ पूरी करें।", liveLeaderboard: "सत्यापित Pi उपयोगकर्ताओं की लाइव Supabase रैंकिंग।", previewOnly: "केवल पूर्वावलोकन डेटा", signInForLeaderboard: "लाइव वैश्विक रैंकिंग लोड करने के लिए Pi से साइन इन करें।", yourSpace: "आपकी जगह", guestExplorer: "अतिथि खोजकर्ता", piIdentityVerified: "Pi Network पहचान सत्यापित", connectPiIdentity: "अपनी वैश्विक Pioneer प्रोफ़ाइल बनाने के लिए Pi पहचान जोड़ें।", verifiedWithPi: "PI NETWORK से सत्यापित", dayStreakLabel: "लगातार दिन", answeredLabel: "उत्तर दिए", connecting: "Pi से जुड़ रहा है…", signInWithPi: "Pi Network से साइन इन करें", openPiBrowser: "वास्तविक साइन-इन के लिए इस ऐप को Pi Browser या Pi Sandbox में खोलें।", backendSetup: "बैकएंड सेटअप आवश्यक है: Supabase प्रोजेक्ट URL और सार्वजनिक कुंजी .env.local में जोड़ें।", piUidSaved: "आपका Pi UID सर्वर पर सत्यापित है और आपकी प्रोफ़ाइल Supabase में सहेजी गई है।", signOutSession: "इस सत्र से साइन आउट करें", questionHelpServer: "सभी प्रश्नों के उत्तर देने के बाद ही वर्तमान चरण आगे बढ़ेगा।", questionHelpDemo: "आपकी प्रगति इस डेमो सत्र में सहेजी जाती है।", questionBankEmpty: "इस भाषा और क्विज़ पथ में अभी तक कोई स्वीकृत प्रश्न नहीं हैं।", questionBankInsufficient: "इस चरण के लिए चुनी हुई भाषा में पर्याप्त अनुत्तरित स्वीकृत प्रश्न नहीं हैं। आपका चरण नहीं बदला है।", categoryUnavailable: "इस श्रेणी में चुनी हुई भाषा के स्वीकृत प्रश्न अभी उपलब्ध नहीं हैं।", genericError: "कुछ गड़बड़ हुई। कृपया फिर कोशिश करें।", catalogLoadError: "क्विज़ श्रेणियाँ लोड नहीं हो सकीं।", prefsLoadError: "खाता प्राथमिकताएँ लोड नहीं हो सकीं।", prefsSyncError: "खाता प्राथमिकताएँ सिंक नहीं हो सकीं। आपकी स्थानीय सेटिंग उपलब्ध हैं।", sessionExpired: "आपका Pi सत्र समाप्त हो गया है। फिर साइन इन करें।", loginRequired: "आगे बढ़ने के लिए Pi से साइन इन करें।", moreQuestionsComing: "इस विषय के लिए और मौलिक प्रश्न तैयार किए जा रहे हैं।", finishQuizBeforeLanguageChange: "भाषा बदलने से पहले मौजूदा Pi क्विज़ से बाहर निकलें। एक राउंड के सभी प्रश्न एक ही भाषा में रहने चाहिए।", serverQuestionLoadError: "सर्वर प्रश्न नहीं भेज सका।", answerSaveError: "आपका उत्तर सहेजा नहीं जा सका। फिर कोशिश करें।", profileNotFound: "आपकी Pi प्रोफ़ाइल नहीं मिली। फिर साइन इन करें।"
  };
const status = { documentTitle: "BrainQuiz — आगे की सोचें", documentDescription: "BrainQuiz — आपका ब्रह्मांडीय क्विज़ रोमांच। खोजें, खेलें और अपना ज्ञान बढ़ाएँ।", progressSummary: "{{total}} में से {{correct}} सही उत्तर। खोज जारी रखें!", settingsRestoredFromAnotherDevice: "दूसरे डिवाइस से आपकी नवीनतम सेटिंग बहाल कर दी गई हैं।", demoMode: "डेमो", you: "आप", signedOut: "आपने Pi से साइन आउट कर लिया है। फिर से साइन इन करने के लिए Pi कनेक्शन चुनें।", themeCosmic: "कॉस्मिक", themeLight: "लाइट", themeOcean: "महासागर", themeAurora: "ऑरोरा", themeSunset: "सूर्यास्त", themeRoyal: "रॉयल", themeRose: "गुलाब", oneDay: "+1 दिन", mascotCelebrating: "जश्न मनाता BrainQuiz रोबोट" };

const answerStatLabels = {
  correctAnswersStat: "सही उत्तर",
  wrongAnswersStat: "गलत उत्तर",
};

const resource = {
  ...base.translation,
  ...answerStatLabels,
  ...additional,
  ...status,
};

export default resource;
