const base = { translation: { greeting: "Un poco de curiosidad abre grandes mundos.", subtitle: "Tu dosis diaria de descubrimiento empieza aquí.", daily: "RETO DIARIO", start: "Empezar el quiz de hoy", continue: "Mantén tu racha", categories: "Explora por curiosidad", seeAll: "Ver todo", leaderboard: "Clasificación mundial", yourProgress: "Tu progreso", streak: "días seguidos", points: "puntos", questions: "preguntas respondidas", home: "Inicio", discover: "Explorar", rankings: "Ranking", profile: "Perfil", question: "PREGUNTA", of: "DE", next: "Continuar", check: "Comprobar respuesta", correct: "¡Genial! Es correcto.", incorrect: "¡Buen intento! Has aprendido algo nuevo.", explanation: "LA GRAN IDEA", finish: "Ver mi resultado", playAgain: "Otra ronda", back: "Volver al inicio", choose: "Elige la mejor respuesta", languages: "Idioma", welcome: "Qué bueno verte", level: "Explorador curioso" }};
const additional = {
    heroDescriptionCompact: "¡Tu copiloto está listo!",
    leaderboardCountPrefix: "Hasta ahora se han unido",
    leaderboardCountSuffix: "personas",
    winnerTrophyLabel: "Trofeo del primer puesto",
    leaderboardTop10: "Los 10 usuarios verificados de Pi con más XP.",
    leaderboardLoading: "Cargando clasificación en directo…",
    leaderboardLoadError: "No se pudo cargar la clasificación en este momento.",
    leaderboardRetry: "Intentar de nuevo",
    leaderboardEmpty: "Todavía no aparecen Pioneers verificados en la clasificación.",
    leaderboardPublicNote: "Los 10 mejores usuarios verificados, según sus XP.",
    settings: "Ajustes",
    audioSettingsTitle: "Ajustes de audio",
    soundEffectsSetting: "Clics y efectos de sonido",
    backgroundMusicSetting: "Música de fondo",
    musicVolumeSetting: "Volumen de la música",
    quizLanguageHelp: "Elige el idioma de las preguntas. Esta opción es independiente del idioma de la interfaz.",
    questionBankEmptyForLocale: "No hay categorías aprobadas para el idioma {{locale}}. El idioma de la interfaz puede ser distinto del idioma del cuestionario.",
    switchQuizToEnglish: "Usar inglés para las preguntas",
    questionBankExhausted: "Ya has respondido todas las preguntas aprobadas en este idioma y ruta.",

    quizLanguage: "Idioma del cuestionario",
demoTranslationUnavailable: 'Algunas preguntas de demostración aún no están traducidas a ese idioma. Mantén el idioma actual durante esta ronda.',     openMenu: "Abrir menú", closeMenu: "Cerrar menú", chooseTheme: "Elegir tema", themes: "Temas", chooseUniverse: "Elige tu universo", personalizeAppearance: "Personaliza la apariencia", close: "Cerrar", lightMode: "Modo claro", darkMode: "Modo oscuro", lightThemeTip: "Prueba un tema claro para una vista más luminosa.", reduceMotion: "Reducir movimiento", on: "Activado", off: "Desactivado", muteSound: "Silenciar sonido", enableSound: "Activar sonido", soundOn: "Sonido activado", soundOff: "Sonido desactivado", openProfile: "Abrir perfil",
    brandHomeLabel: "Inicio de BrainQuiz", cosmicQuiz: "QUIZ CÓSMICO", liveQuest: "RETO EN DIRECTO", heroTitleLine1: "¿Listo para explorar", heroTitleLine2: "lo que parece imposible?", heroDescription: "Tu copiloto curioso está listo. Entra en un universo de preguntas sorprendentes, datos fascinantes y descubrimientos brillantes.", coPilot: "TU COPILOTO CÓSMICO", minutes: "5 min", stageBasedQuiz: "Quiz por etapas", keepSparkAlive: "Mantén viva tu chispa", curiosityAddsUp: "Tu curiosidad suma", findNextSpark: "ENCUENTRA TU PRÓXIMA CHISPA", thisWeek: "ESTA SEMANA", yourJourney: "TU RECORRIDO", accuracy: "Precisión", keepExploring: "¡Sigue explorando!", firstAnswerProgress: "Tu progreso comenzará cuando respondas tu primera pregunta.",
    stageNumber: "Etapa {{stage}}", questionCount: "{{count}} preguntas", readyWhen: "¡Listo cuando tú lo estés!", niceWork: "¡MUY BIEN!", savingAnswer: "Guardando respuesta…", loadingQuestion: "Cargando pregunta…", dailyChallengeComplete: "RETO DIARIO COMPLETADO", resultHeadline: "La curiosidad te sienta bien.", resultDescription: "Has dedicado tiempo a descubrir algo nuevo. Eso ya es una victoria.", scoreOfQuestions: "{{score}} de {{total}} correctas", earnedToday: "Ganado hoy", streakProgress: "Progreso de racha", worldOfIdeas: "UN MUNDO DE IDEAS", discoverLead: "Sigue una pregunta, encuentra un nuevo interés y continúa explorando.", randomQuestions: "Preguntas aleatorias", approvedCategories: "Todas las categorías aprobadas", globalCommunity: "LA COMUNIDAD GLOBAL", communityLead: "Una celebración amistosa de la curiosidad diaria.", noScores: "Todavía no hay puntuaciones de Pioneers. Completa un quiz del servidor para aparecer aquí.", completeQuizForRank: "Completa un quiz del servidor para aparecer aquí.", liveLeaderboard: "Clasificación en directo de Supabase para usuarios de Pi verificados.", previewOnly: "Solo datos de vista previa", signInForLeaderboard: "Inicia sesión con Pi para cargar la clasificación mundial.", yourSpace: "TU ESPACIO", guestExplorer: "Explorador invitado", piIdentityVerified: "Identidad de Pi Network verificada", connectPiIdentity: "Conecta tu identidad de Pi para crear tu perfil global de Pioneer.", verifiedWithPi: "VERIFICADO CON PI NETWORK", dayStreakLabel: "Días seguidos", answeredLabel: "Respondidas", connecting: "Conectando con Pi…", signInWithPi: "Iniciar sesión con Pi Network", openPiBrowser: "Para iniciar sesión de verdad, abre esta aplicación en Pi Browser o Pi Sandbox.", backendSetup: "Se requiere configurar el backend: añade la URL de tu proyecto Supabase y la clave pública a .env.local.", piUidSaved: "Tu UID de Pi se ha verificado en el servidor y tu perfil está guardado en Supabase.", signOutSession: "Cerrar esta sesión", questionHelpServer: "Tu etapa actual solo avanza cuando respondes todas las preguntas.", questionHelpDemo: "Tu progreso se guarda en esta sesión de demostración.", questionBankEmpty: "Todavía no hay preguntas aprobadas en este idioma y ruta de cuestionario.", questionBankInsufficient: "No hay suficientes preguntas aprobadas y no respondidas en tu idioma para esta etapa. Tu etapa no ha cambiado.", categoryUnavailable: "Todavía no hay preguntas aprobadas en este idioma para esta categoría.", genericError: "Se ha producido un error. Inténtalo de nuevo.", catalogLoadError: "No se pudieron cargar las categorías del quiz.", prefsLoadError: "No se pudieron cargar las preferencias de la cuenta.", prefsSyncError: "No se pudieron sincronizar las preferencias. Tus ajustes locales siguen disponibles.", sessionExpired: "Tu sesión de Pi ha caducado. Vuelve a iniciar sesión.", loginRequired: "Inicia sesión con Pi para continuar.", moreQuestionsComing: "Se están preparando más preguntas originales sobre este tema.", finishQuizBeforeLanguageChange: "Sal del quiz Pi actual antes de cambiar el idioma. Las preguntas de una ronda deben mantenerse en un solo idioma.", serverQuestionLoadError: "El servidor no entregó la pregunta.", answerSaveError: "No se pudo guardar tu respuesta. Inténtalo de nuevo.", profileNotFound: "No se encontró tu perfil de Pi. Inicia sesión otra vez."
  };
const status = { documentTitle: "BrainQuiz — Piensa más allá", documentDescription: "BrainQuiz — tu aventura cósmica de preguntas. Explora, juega y amplía tus conocimientos.", progressSummary: "{{correct}} respuestas correctas de {{total}}. ¡Sigue explorando!", settingsRestoredFromAnotherDevice: "Se han restaurado tus ajustes más recientes desde otro dispositivo.", demoMode: "Demostración", you: "Tú", signedOut: "Has cerrado sesión en Pi. Selecciona la conexión Pi para volver a entrar.", themeCosmic: "Cósmico", themeLight: "Claro", themeOcean: "Océano", themeAurora: "Aurora", themeSunset: "Atardecer", themeRoyal: "Real", themeRose: "Rosa", oneDay: "+1 día", mascotCelebrating: "Robot BrainQuiz celebrando" };

const answerStatLabels = {
  correctAnswersStat: "Respuestas correctas",
  wrongAnswersStat: "Respuestas incorrectas",
};

const resource = {
  ...base.translation,
  ...answerStatLabels,
  ...additional,
  ...status,
};

export default resource;
