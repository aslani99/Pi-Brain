const base = { translation: { greeting: "Um pouco de curiosidade abre novos mundos.", subtitle: "Sua dose diária de descobertas começa aqui.", daily: "DESAFIO DIÁRIO", start: "Começar o quiz de hoje", continue: "Mantenha sua sequência", categories: "Explore por curiosidade", seeAll: "Ver tudo", leaderboard: "Ranking global", yourProgress: "Seu progresso", streak: "dias seguidos", points: "pontos", questions: "perguntas respondidas", home: "Início", discover: "Descobrir", rankings: "Ranking", profile: "Perfil", question: "PERGUNTA", of: "DE", next: "Continuar", check: "Conferir resposta", correct: "Muito bem! Correto.", incorrect: "Boa tentativa! Aprenda algo novo.", explanation: "A GRANDE IDEIA", finish: "Ver resultado", playAgain: "Outra rodada", back: "Voltar", choose: "Escolha a melhor resposta", languages: "Idioma", welcome: "Bem-vindo de volta", level: "Explorador curioso" }};
const additional = {
    heroDescriptionCompact: "Seu copiloto está pronto!",
    leaderboardCountPrefix: "Até agora,",
    leaderboardCountSuffix: "pessoas participaram",
    winnerTrophyLabel: "Troféu de primeiro lugar",
    leaderboardTop10: "Os 10 usuários Pi verificados com mais XP.",
    leaderboardLoading: "Carregando ranking ao vivo…",
    leaderboardLoadError: "Não foi possível carregar o ranking agora.",
    leaderboardRetry: "Tentar novamente",
    leaderboardEmpty: "Ainda não há Pioneers verificados no ranking.",
    leaderboardPublicNote: "Os 10 melhores usuários Pi verificados por XP.",
    settings: "Configurações",
    audioSettingsTitle: "Configurações de áudio",
    soundEffectsSetting: "Sons de clique e efeitos",
    backgroundMusicSetting: "Música de fundo",
    musicVolumeSetting: "Volume da música",
    quizLanguageHelp: "Escolha o idioma das perguntas. Esta configuração é independente do idioma da interface.",
    questionBankEmptyForLocale: "Não há categorias aprovadas para o idioma {{locale}}. O idioma da interface pode ser diferente do idioma do questionário.",
    switchQuizToEnglish: "Usar inglês nas perguntas",
    questionBankExhausted: "Você já respondeu a todas as perguntas aprovadas neste idioma e percurso.",

    quizLanguage: "Idioma do questionário",
demoTranslationUnavailable: 'Algumas perguntas de demonstração ainda não foram traduzidas para esse idioma. Mantenha o idioma atual nesta rodada.',     openMenu: "Abrir menu", closeMenu: "Fechar menu", chooseTheme: "Escolher tema", themes: "Temas", chooseUniverse: "Escolha seu universo", personalizeAppearance: "Personalizar aparência", close: "Fechar", lightMode: "Modo claro", darkMode: "Modo escuro", lightThemeTip: "Experimente um tema claro para uma aparência mais iluminada.", reduceMotion: "Reduzir movimento", on: "Ativado", off: "Desativado", muteSound: "Silenciar som", enableSound: "Ativar som", soundOn: "Som ligado", soundOff: "Som desligado", openProfile: "Abrir perfil",
    brandHomeLabel: "Início do BrainQuiz", cosmicQuiz: "QUIZ CÓSMICO", liveQuest: "DESAFIO AO VIVO", heroTitleLine1: "Pronto para explorar", heroTitleLine2: "o que parece impossível?", heroDescription: "Seu copiloto curioso está pronto. Entre em um universo de perguntas surpreendentes, fatos fascinantes e descobertas incríveis.", coPilot: "SEU COPILOTO CÓSMICO", minutes: "5 min", stageBasedQuiz: "Quiz por etapas", keepSparkAlive: "Mantenha sua chama acesa", curiosityAddsUp: "Sua curiosidade se acumula", findNextSpark: "ENCONTRE SUA PRÓXIMA FAÍSCA", thisWeek: "ESTA SEMANA", yourJourney: "SUA JORNADA", accuracy: "Precisão", keepExploring: "Continue explorando!", firstAnswerProgress: "Sua jornada de progresso começa quando você responde à primeira pergunta.",
    stageNumber: "Etapa {{stage}}", questionCount: "{{count}} perguntas", readyWhen: "Pronto quando você estiver!", niceWork: "MUITO BEM!", savingAnswer: "Salvando resposta…", loadingQuestion: "Carregando pergunta…", dailyChallengeComplete: "DESAFIO DIÁRIO CONCLUÍDO", resultHeadline: "A curiosidade combina com você.", resultDescription: "Você reservou um tempo para descobrir algo novo. Isso já é uma vitória.", scoreOfQuestions: "{{score}} de {{total}} respostas corretas", earnedToday: "Conquistado hoje", streakProgress: "Progresso da sequência", worldOfIdeas: "UM MUNDO DE IDEIAS", discoverLead: "Siga uma pergunta, descubra um novo interesse e continue explorando.", randomQuestions: "Perguntas aleatórias", approvedCategories: "Todas as categorias aprovadas", globalCommunity: "A COMUNIDADE GLOBAL", communityLead: "Uma celebração amigável da curiosidade diária.", noScores: "Ainda não há pontuações de Pioneers registradas. Conclua um quiz do servidor para aparecer aqui.", completeQuizForRank: "Conclua um quiz do servidor para aparecer aqui.", liveLeaderboard: "Ranking ao vivo do Supabase para usuários Pi verificados.", previewOnly: "Somente dados de prévia", signInForLeaderboard: "Entre com Pi para carregar o ranking global ao vivo.", yourSpace: "SEU ESPAÇO", guestExplorer: "Explorador visitante", piIdentityVerified: "Identidade da Pi Network verificada", connectPiIdentity: "Conecte sua identidade Pi para criar seu perfil global de Pioneer.", verifiedWithPi: "VERIFICADO COM PI NETWORK", dayStreakLabel: "Dias seguidos", answeredLabel: "Respondidas", connecting: "Conectando ao Pi…", signInWithPi: "Entrar com Pi Network", openPiBrowser: "Para entrar de verdade, abra este app no Pi Browser ou no Pi Sandbox.", backendSetup: "Configuração do backend necessária: adicione a URL do projeto Supabase e a chave pública ao .env.local.", piUidSaved: "Seu UID Pi foi verificado no servidor e seu perfil está salvo no Supabase.", signOutSession: "Sair desta sessão", questionHelpServer: "Sua etapa atual só avança depois que todas as perguntas forem respondidas.", questionHelpDemo: "Seu progresso é salvo nesta sessão de demonstração.", questionBankEmpty: "Ainda não existem perguntas aprovadas neste idioma e percurso do questionário.", questionBankInsufficient: "Não há perguntas aprovadas e ainda não respondidas suficientes neste idioma para esta etapa. Sua etapa não mudou.", categoryUnavailable: "Esta categoria ainda não tem perguntas aprovadas no idioma selecionado.", genericError: "Ocorreu um erro. Tente novamente.", catalogLoadError: "Não foi possível carregar as categorias do quiz.", prefsLoadError: "Não foi possível carregar as preferências da conta.", prefsSyncError: "Não foi possível sincronizar as preferências. Suas configurações locais continuam disponíveis.", sessionExpired: "Sua sessão Pi expirou. Entre novamente.", loginRequired: "Entre com Pi para continuar.", moreQuestionsComing: "Novas perguntas originais sobre este tema estão sendo preparadas.", finishQuizBeforeLanguageChange: "Saia do quiz Pi atual antes de mudar o idioma. As perguntas de uma rodada devem permanecer em um único idioma.", serverQuestionLoadError: "O servidor não enviou a pergunta.", answerSaveError: "Não foi possível salvar sua resposta. Tente novamente.", profileNotFound: "Seu perfil Pi não foi encontrado. Entre novamente."
  };
const status = { documentTitle: "BrainQuiz — Pense além", documentDescription: "BrainQuiz — sua aventura cósmica de perguntas. Explore, jogue e amplie seus conhecimentos.", progressSummary: "{{correct}} respostas corretas de {{total}}. Continue explorando!", settingsRestoredFromAnotherDevice: "Suas configurações mais recentes de outro dispositivo foram restauradas.", demoMode: "Demonstração", you: "Você", signedOut: "Você saiu do Pi. Selecione a conexão Pi para entrar novamente.", themeCosmic: "Cósmico", themeLight: "Claro", themeOcean: "Oceano", themeAurora: "Aurora", themeSunset: "Pôr do sol", themeRoyal: "Real", themeRose: "Rosa", oneDay: "+1 dia", mascotCelebrating: "Robô BrainQuiz comemorando" };

const answerStatLabels = {
  correctAnswersStat: "Respostas corretas",
  wrongAnswersStat: "Respostas erradas",
};

const resource = {
  ...base.translation,
  ...answerStatLabels,
  ...additional,
  ...status,
};

export default resource;
