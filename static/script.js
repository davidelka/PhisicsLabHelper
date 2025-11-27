// --- TRANSLATIONS ---
const translations = {
    'he': {
        main_title: "בונה דוחות מעבדה בפיזיקה", main_subtitle: "קבל משוב בינה מלאכותית בכל שלב לכתיבת דוח מושלם.",
        setup_title: "הגדרה ראשונית", setup_name_label: "שמך:",
        setup_grade_label: "כיתה:", setup_language_label: "שפת המשוב:", setup_start_button: "התחל בבניית הדוח",
        setup_error: "אנא הזן את שמך.", setup_apikey_error: "אנא הזן מפתח API.",
        setup_apikey_label: "מפתח API של Gemini:", setup_apikey_help: "קבל מפתח API בחינם",
        settings_title: "הגדרות", settings_save: "שמור", settings_cancel: "ביטול", settings_updated: "ההגדרות עודכנו בהצלחה!",
        feedback_button: "קבל משוב", feedback_thinking: "חושב...", next_button: "השלב הבא", back_button: "חזור",
        save_button: "שמור התקדמות", save_saving: "שומר...", save_success: "נשמר בהצלחה!", save_failed: "שמירה נכשלה",
        upload_prompt: "העלה גרף/דיאגרמה (אופציונלי):", upload_button: "בחר תמונה", upload_no_file: "לא נבחר קובץ", upload_too_large: "קובץ גדול מדי (מקסימום 2MB)",
        feedback_good_title: "✅ משוב מצוין!", feedback_improve_title: "🤔 משוב לשיפור", feedback_error_title: "⚠️ שגיאה",
        feedback_no_suggestions: "אין הצעות ספציפיות.", feedback_short_entry: "הטקסט שהזנת קצר מדי.", feedback_more_detail: "אנא פרט/י יותר לקבלת משוב.", feedback_fetch_error: "אירעה שגיאה בקבלת המשוב.", feedback_previously_approved: "אושר בעבר.",

        // Follow-up keys
        followup_title: "שאלת בונוס (רשות):",
        followup_placeholder: "הקלד/י את תשובתך כאן...",
        followup_submit: "שלח תשובה",
        followup_processing: "מעבד...",
        followup_empty_answer: "אנא הקלד/י תשובה.",
        followup_feedback_title: "משוב על תשובת הבונוס:",

        final_title: "דוח המעבדה השלם שלך", final_subtitle: "כל הכבוד! ניתן לעיין בדוח למטה.",
        // Download keys removed
        copy_button: "העתק טקסט הדוח", copy_success: "טקסט הדוח הועתק!", copy_failed: "ההעתקה נכשלה.",
        start_over_button: "התחל מחדש",
        section_not_completed: "(החלק לא הושלם)",
        image_caption: "תמונה:",
        followup_report_heading: "היסטוריית ניסיונות ושאלות בונוס",
        hint: "רמז",
        final_grade_title: "הערכה כללית של הדוח", final_grade_label: "ציון:", final_justification_label: "נימוק:", final_grade_error: "לא ניתן היה לקבל הערכה סופית.",
        step_placeholder: "התחל/י לכתוב כאן...",
        toggle_student_report: "דוח תלמיד/ה", toggle_teacher_report: "דוח מורה",
        saved_reports_title: "דוחות שמורים", no_saved_reports: "אין דוחות שמורים עדיין", load_report: "טען", delete_report: "מחק",
        final_overall_grade: "ציון כללי", final_overall_justification: "נימוק כללי",
        teacher_attempt_heading: "ניסיון",
        teacher_feedback_heading: "משוב על ניסיון",
        teacher_followup_question: "שאלת בונוס",
        teacher_followup_answer: "תשובת התלמיד/ה",
        teacher_followup_feedback: "משוב על התשובה"
    }
};

// --- CONFIGURATION ---
const reportSteps = [
    // 1. שער הדוח (נוסף noFeedback: true)
    { id: 'title_page', title_en: 'Title Page', title_he: 'שער הדוח', purpose_en: 'Clearly presents the experiment title, author, date, etc.', purpose_he: 'מציג בבירור את כותרת הניסוי, שם המגיש/ה, תאריך וכו\'.', prompt_en: 'Enter the title of your experiment, your name, and the date.', prompt_he: 'הזן/י את כותרת הניסוי שלך, שמך והתאריך.', noFeedback: true },

    { id: 'objective', title_en: 'Objectives', title_he: 'מטרות הניסוי', purpose_en: 'States the specific goal you aimed to achieve.', purpose_he: 'מגדיר את המטרה הספציפית שהניסוי נועד להשיג.', prompt_en: 'Clear and precise formulation of the objectives of the experiment in physical language. In simple terms, what did we aim to investigate or achieve?', prompt_he: 'ניסוח בהיר בשפה פיזיקלית של מטרות הניסוי. במילים פשוטות, מה ניסינו לבדוק/לעשות.' },

    { id: 'description', title_en: 'Experiment Description', title_he: 'תיאור הניסוי', purpose_en: 'Describes the setup, equipment and procedure.', purpose_he: 'מתאר את המערך, הציוד ומהלך הניסוי.', prompt_en: 'Provide a drawing/photograph (upload below), define axes/origin. Mark relevant details. Give a verbal description of the process and data collection – what did you measure? How were quantities calculated? Write concisely (bullet points okay) but enough detail to replicate.', prompt_he: 'צרף/י ציור/צילום של מערך הניסוי (העלאה למטה), קבע/י ציר וראשית צירים. סמן/י פרטים רלוונטיים. תאר/י מילולית את מהלך הניסוי ואיסוף התוצאות – מה מדדתם בפועל? פרט/י כיצד חושבו הגדלים הרצויים. כתוב/י בתמציתיות (אפשר נקודות) אך עם מספיק מידע לשחזור.', hasImageUpload: true },

    // 4. תוצאות (הסרנו את דרישת הניתוח הפיזיקלי)
    { id: 'results', title_en: 'Results', title_he: 'תוצאות', purpose_en: 'Presents processed data, tables, and graphs.', purpose_he: 'מציג את הנתונים המעובדים, טבלאות וגרפים.', prompt_en: 'Explain how you processed results. What are you showing in graphs/tables and why? Present tables (headings+units). Include graphs (titles, axes+units), trendline fits, and equations. Present relevant physical formulas.', prompt_he: 'הסבר/י במילים כיצד עיבדתם את הנתונים. מה אתם מציגים בגרפים/טבלאות ולמה? הצג/י טבלאות (כותרות+יחידות). כלול/י גרפים (כותרות, צירים+יחידות), קו מגמה ומשוואות. הצג/י נוסחה פיזיקלית רלוונטית בלבד, ללא ניתוח פיזיקלי של השיפוע או החיתוך.', hasImageUpload: true },

    // 5. מסקנות (הוספנו את דרישת הניתוח הפיזיקלי)
    { id: 'conclusions', title_en: 'Conclusions', title_he: 'מסקנות', purpose_en: 'Interprets results, compares to theory/hypothesis, discusses errors and calculates physical parameters.', purpose_he: 'מפרש את התוצאות, משווה לתיאוריה/השערה, דן בשגיאות ומחשב פרמטרים פיזיקליים.', prompt_en: 'Explain what your results show and what you conclude. Answer the objective/question based on results. Compare results to known values if relevant (calculate % deviation). **Analyze the physical meaning of the slope and intercept** and explain how they relate to the physical formula. Discuss measurement errors and other error sources - do they explain deviations?', prompt_he: 'הסבר/י במילים מה רואים מהתוצאות ומה ניתן להסיק. ענה/י על מטרת הניסוי בהתאם לתוצאות. כשרוולנטי, השווה/י לערכים ידועים (חשב/י סטייה). **חשוב ביותר: נתח/י את המשמעות הפיזיקלית של השיפוע ושל חיתוך הצירים** והסבר/י את הקשר לנוסחה הפיזיקלית. דון/י בשגיאות מדידה ומקורות שגיאה אחרים - האם הם מסבירים סטיות?' },

    { id: 'reflection', title_en: 'Reflection', title_he: 'רפלקציה', purpose_en: 'Reflects on learning, improvements, and further questions.', purpose_he: 'חושב/ת על הלמידה, שיפורים ושאלות נוספות.', prompt_en: 'Beyond the objective, did you learn anything else? Could the experiment be done or planned better for more accuracy/reliability? What would you change? What else would you like to investigate using this setup?', prompt_he: 'האם מעבר למטרת הניסוי, למדת דברים נוספים? האם אפשר היה לבצע או לתכנן את הניסוי טוב יותר לקבלת דיוק/מהימנות גבוהים יותר? מה היית משנה/ה? איזה דברים נוספים היית רוצה לבדוק?' }
];

// --- STATE & DOM ELEMENTS ---
let currentStepIndex = 0;
let reportData = {};
let studentName = '';
const preferredLanguage = 'he'; // Forced to Hebrew
let gradeLevel = '10th';
let currentReportFilename = null;
let autoSaveTimeout = null;
let userApiKey = ''; // Store user's API key

let setupScreen, startButton, nameInput, apiKeyInput, /* languageRadios, */ gradeRadios, setupError, headerSubtitle, mainContentWrapper, logoImg; // languageRadios removed
let settingsButton, settingsModal, settingsApiKeyInput, saveSettingsButton, cancelSettingsButton, settingsStatus;
let stepTitleEl, stepPromptEl, stepPurposeEl, userInputEl, submitButton, submitText, loader, nextButton, backButton, progressBar, progressIndicatorContainer, appContainer;
let imageSection, imageUploadInput, imagePreview, fileNameSpan;
let feedbackContainer, feedbackTitle, feedbackText, feedbackSuggestions;
let saveProgressButton, saveProgressText, saveLoader, saveStatus;
// Follow-up elements re-added
let followUpSection, followUpQuestionsList, followUpAnswerInput, submitFollowUpButton, followUpSubmitText, followUpLoader, followUpAnswerFeedback;
let finalReportContainer, finalReportContentContainer, finalReportContent, finalReportTeacherContent, showStudentReportBtn, showTeacherReportBtn, copyButton, startOverButton, clipboardHelper, copySuccess;
// Download elements removed
let downloadStatus;
let finalGradeSection, gradeLoader, gradeContent, finalGradeEl, finalJustificationEl, gradeError;

// --- HELPER & TRANSLATION FUNCTIONS ---
function dataURLtoBlob(dataurl) { try { const arr = dataurl.split(','), mimeMatch = arr[0].match(/:(.*?);/), mime = mimeMatch?.[1], bstr = atob(arr[arr.length - 1]); if (!mime) return null; let n = bstr.length; const u8arr = new Uint8Array(n); while (n--) u8arr[n] = bstr.charCodeAt(n); return new Blob([u8arr], { type: mime }); } catch (e) { console.error("Blob conversion error:", e); return null; } }
function t(key) { return translations[preferredLanguage]?.[key] || key; } // Simplified

function translateUI() {
    const lang = preferredLanguage;
    // Always RTL
    mainContentWrapper.setAttribute('dir', 'rtl');
    if (appContainer && appContainer.style.display === 'none') {
        // Force setup screen text to be right-aligned
        document.querySelectorAll('#setup-screen label, #setup-screen h2').forEach(el => el.style.textAlign = 'right');
    }

    document.querySelectorAll('[data-translate]').forEach(el => {
        if (el) el.textContent = t(el.dataset.translate);
    });
    document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
        if (el) el.placeholder = t(el.dataset.translatePlaceholder);
    });

    if (headerSubtitle) headerSubtitle.textContent = t('main_subtitle') + ` (כיתה ${gradeLevel === '10th' ? 'י' : (gradeLevel === '11th' ? 'י"א' : 'י"ב')})`;

    if (progressIndicatorContainer && progressIndicatorContainer.children.length > 0) {
        reportSteps.forEach((step, index) => {
            const ind = document.getElementById(`step-indicator-${index}`);
            if (ind) ind.textContent = step[`title_${lang}`] || step.title_en;
        });
    }
    if (stepTitleEl && stepPurposeEl && stepPromptEl && currentStepIndex < reportSteps.length) {
        stepTitleEl.textContent = reportSteps[currentStepIndex][`title_${lang}`] || reportSteps[currentStepIndex].title_en;
        stepPurposeEl.textContent = reportSteps[currentStepIndex][`purpose_${lang}`] || reportSteps[currentStepIndex].purpose_en;
        stepPromptEl.textContent = reportSteps[currentStepIndex][`prompt_${lang}`] || reportSteps[currentStepIndex].prompt_en;
    }
    if (userInputEl) { userInputEl.placeholder = t('step_placeholder'); }
}

function renderMathInElement(element) {
    if (typeof window.katex !== 'undefined' && typeof window.renderMathInElement === 'function' && element) {
        try {
            window.renderMathInElement(element, {
                delimiters: [
                    { left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false },
                    { left: "\\(", right: "\\)", display: false }, { left: "\\[", right: "\\]", display: true }
                ],
                throwOnError: false
            });
        } catch (e) { console.error("KaTeX rendering error:", e); }
    }
}

// --- INITIALIZATION & SETUP ---
function initializeAppElements() {
    stepTitleEl = document.getElementById('step-title'); stepPromptEl = document.getElementById('step-prompt'); stepPurposeEl = document.getElementById('step-purpose'); userInputEl = document.getElementById('user-input'); submitButton = document.getElementById('submit-button'); submitText = document.getElementById('submit-text'); loader = document.getElementById('loader'); nextButton = document.getElementById('next-button'); backButton = document.getElementById('back-button'); progressBar = document.getElementById('progress-bar'); progressIndicatorContainer = document.getElementById('step-indicators'); appContainer = document.getElementById('app-container'); imageSection = document.getElementById('image-section'); imageUploadInput = document.getElementById('image-upload'); imagePreview = document.getElementById('image-preview'); fileNameSpan = document.getElementById('file-name'); feedbackContainer = document.getElementById('feedback-container'); feedbackTitle = document.getElementById('feedback-title'); feedbackText = document.getElementById('feedback-text'); feedbackSuggestions = document.getElementById('feedback-suggestions');
    // Save button elements
    saveProgressButton = document.getElementById('save-progress-button'); saveProgressText = document.getElementById('save-progress-text'); saveLoader = document.getElementById('save-loader'); saveStatus = document.getElementById('save-status');
    // Follow-up elements re-added
    followUpSection = document.getElementById('follow-up-section'); followUpQuestionsList = document.getElementById('follow-up-questions-list'); followUpAnswerInput = document.getElementById('follow-up-answer'); submitFollowUpButton = document.getElementById('submit-follow-up'); followUpSubmitText = document.getElementById('follow-up-submit-text'); followUpLoader = document.getElementById('follow-up-loader'); followUpAnswerFeedback = document.getElementById('follow-up-answer-feedback');

    finalReportContainer = document.getElementById('final-report-container'); finalReportContentContainer = document.getElementById('final-report-content-container'); finalReportContent = document.getElementById('final-report-content'); finalReportTeacherContent = document.getElementById('final-report-teacher-content'); showStudentReportBtn = document.getElementById('show-student-report-btn'); showTeacherReportBtn = document.getElementById('show-teacher-report-btn'); copyButton = document.getElementById('copy-button'); startOverButton = document.getElementById('start-over-button'); clipboardHelper = document.getElementById('clipboard-helper'); copySuccess = document.getElementById('copy-success');

    // Download elements removed
    downloadStatus = document.getElementById('download-status');

    finalGradeSection = document.getElementById('final-grade-section'); gradeLoader = document.getElementById('grade-loader'); gradeContent = document.getElementById('grade-content');
    gradeError = document.getElementById('grade-error');
    logoImg = document.getElementById('logo-img');

    // Add event listeners (check if elements were found)
    if (imageUploadInput) imageUploadInput.addEventListener('change', handleImageUpload);
    if (submitButton) submitButton.addEventListener('click', handleSubmission);
    if (nextButton) nextButton.addEventListener('click', handleNextStep);
    if (backButton) backButton.addEventListener('click', handleBackStep);
    if (saveProgressButton) saveProgressButton.addEventListener('click', handleManualSave);
    if (settingsButton) settingsButton.addEventListener('click', openSettings);
    if (saveSettingsButton) saveSettingsButton.addEventListener('click', saveSettings);
    if (cancelSettingsButton) cancelSettingsButton.addEventListener('click', closeSettings);
    if (copyButton) copyButton.addEventListener('click', copyToClipboard);
    if (startOverButton) startOverButton.addEventListener('click', startOver);
    // Download listeners removed
    if (userInputEl) {
        userInputEl.addEventListener('input', handleTextInput);
        userInputEl.addEventListener('paste', handlePaste); // Add paste listener
    }
    // submitFollowUpButton listener re-added
    if (submitFollowUpButton) submitFollowUpButton.addEventListener('click', handleSubmitFollowUp);
    if (showStudentReportBtn) showStudentReportBtn.addEventListener('click', () => toggleReportView(true));
    if (showTeacherReportBtn) showTeacherReportBtn.addEventListener('click', () => toggleReportView(false));
}

// --- Run initialization after DOM is ready ---
document.addEventListener('DOMContentLoaded', () => {
    // Assign setup screen elements first
    setupScreen = document.getElementById('setup-screen');
    startButton = document.getElementById('start-button');
    nameInput = document.getElementById('student-name');
    apiKeyInput = document.getElementById('api-key');
    gradeRadios = document.querySelectorAll('input[name="grade"]');
    setupError = document.getElementById('setup-error');
    headerSubtitle = document.getElementById('header-subtitle');
    mainContentWrapper = document.getElementById('main-content-wrapper');
    appContainer = document.getElementById('app-container');
    logoImg = document.getElementById('logo-img');

    // Settings modal elements
    settingsButton = document.getElementById('settings-button');
    settingsModal = document.getElementById('settings-modal');
    settingsApiKeyInput = document.getElementById('settings-api-key');
    saveSettingsButton = document.getElementById('save-settings-button');
    cancelSettingsButton = document.getElementById('cancel-settings-button');
    settingsStatus = document.getElementById('settings-status');

    if (startButton) { startButton.addEventListener('click', handleStart); }
    else { console.error("Start button not found!"); }

    // Load saved API key from localStorage
    const savedApiKey = localStorage.getItem('userApiKey');
    if (savedApiKey) {
        userApiKey = savedApiKey;
        if (apiKeyInput) apiKeyInput.value = savedApiKey;
    }

    fetchReports(); // Load saved reports on startup

    translateUI(); // Translate setup screen on load

    // KaTeX Init
    setTimeout(() => {
        try { if (typeof window.renderMathInElement === 'function') { window.renderMathInElement(document.body, { delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }, { left: "\\(", right: "\\)", display: false }, { left: "\\[", right: "\\]", display: true }], throwOnError: false }); } else { console.warn("KaTeX auto-render function not found."); } } catch (e) { console.error("KaTeX init error:", e); }
    }, 300);
});


function handleStart() {
    console.log("handleStart called");
    currentReportFilename = null; // Reset for new report
    studentName = nameInput.value.trim();
    if (!studentName) {
        setupError.textContent = t('setup_error');
        setupError.classList.remove('hidden');
        return;
    }

    // Get and validate API key
    const apiKey = apiKeyInput ? apiKeyInput.value.trim() : '';
    if (!apiKey) {
        setupError.textContent = t('setup_apikey_error');
        setupError.classList.remove('hidden');
        return;
    }

    // Save API key to localStorage and state
    userApiKey = apiKey;
    localStorage.setItem('userApiKey', apiKey);

    setupError.classList.add('hidden');
    gradeRadios.forEach(radio => { if (radio.checked) gradeLevel = radio.value; });

    initializeAppElements(); // Initialize all app elements
    console.log("App elements initialized");

    setupScreen.style.display = 'none';
    appContainer.style.display = 'block';
    mainContentWrapper.setAttribute('dir', 'rtl'); // Ensure RTL
    translateUI();
    initStepIndicators();
    console.log("Loading step 0");
    loadStep(currentStepIndex);
}

// --- CORE APP FUNCTIONS ---

/**
 * Initializes the state for a report step if it doesn't exist.
 * This new state structure supports multiple attempts and follow-ups.
 */
function initStepData(stepId) {
    if (!reportData[stepId]) {
        reportData[stepId] = {
            inputHistory: [],       // Stores all text submissions
            feedbackHistory: [],    // Stores feedback for each submission
            followUpHistory: [],    // Stores {question, answer, feedback}
            currentFollowUp: "",    // The currently active follow-up question
            image: null,            // The currently attached image
            imageName: null
        };
    }
    return reportData[stepId];
}

function initStepIndicators() { if (!progressIndicatorContainer) return; progressIndicatorContainer.innerHTML = ''; reportSteps.forEach((step, index) => { const ind = document.createElement('div'); ind.className = `step-indicator ${index === 0 ? 'text-indigo-600' : 'text-gray-400'}`; ind.id = `step-indicator-${index}`; ind.textContent = step[`title_${preferredLanguage}`] || step.title_en; progressIndicatorContainer.appendChild(ind); }); }
function updateStepIndicators(index) { if (!progressIndicatorContainer) return; for (let i = 0; i < reportSteps.length; i++) { const ind = document.getElementById(`step-indicator-${i}`); if (!ind) continue; ind.classList.remove('text-indigo-600', 'text-gray-400', 'text-green-600'); if (i < index) ind.classList.add('text-green-600'); else if (i === index) ind.classList.add('text-indigo-600'); else ind.classList.add('text-gray-400'); } const progressPercent = index >= reportSteps.length ? 100 : (reportSteps.length > 1 ? (index / (reportSteps.length - 1)) * 100 : 0); if (progressBar) progressBar.style.width = `${progressPercent}%`; }

function loadStep(index) {
    if (!stepTitleEl) { console.error("App elements not initialized in loadStep"); return; }
    const step = reportSteps[index];
    const savedData = initStepData(step.id); // Use new init function

    stepTitleEl.textContent = step[`title_${preferredLanguage}`] || step.title_en;
    stepPurposeEl.textContent = step[`purpose_${preferredLanguage}`] || step.purpose_en;
    stepPromptEl.textContent = step[`prompt_${preferredLanguage}`] || step.prompt_en;

    // Load the latest text input
    userInputEl.value = savedData.inputHistory.length > 0 ? savedData.inputHistory[savedData.inputHistory.length - 1] : '';
    userInputEl.placeholder = t('step_placeholder');

    feedbackContainer.classList.add('hidden');
    nextButton.classList.add('hidden');
    followUpSection.classList.add('hidden');
    submitButton.disabled = !!step.noFeedback;
    userInputEl.disabled = !!step.noFeedback;
    submitText.textContent = t('feedback_button');
    loader.classList.add('hidden');

    if (backButton) backButton.classList.toggle('hidden', index === 0);

    if (step.noFeedback) {
        nextButton.classList.remove('hidden');
        submitButton.classList.add('hidden');
        userInputEl.disabled = false;
        // Auto-save on input for noFeedback steps
        userInputEl.oninput = () => {
            const data = initStepData(step.id);
            // This is tricky. We'll just save the latest.
            data.inputHistory = [userInputEl.value];
        };
    } else {
        submitButton.classList.remove('hidden');
        userInputEl.oninput = handleTextInput;
    }

    // Load image
    if (step.hasImageUpload) {
        imageSection.classList.remove('hidden');
        imageUploadInput.value = '';
        if (savedData.image) {
            imagePreview.src = savedData.image;
            imagePreview.classList.remove('hidden');
            fileNameSpan.textContent = savedData.imageName || 'Image loaded';
        } else {
            imagePreview.classList.add('hidden');
            imagePreview.src = '#';
            fileNameSpan.textContent = t('upload_no_file');
        }
    } else {
        imageSection.classList.add('hidden');
    }

    // Logic for re-showing old feedback
    if (!step.noFeedback && savedData.feedbackHistory.length > 0) {
        const lastFeedback = savedData.feedbackHistory[savedData.feedbackHistory.length - 1];
        displayFeedback(lastFeedback);
        nextButton.classList.remove('hidden'); // Always show next if feedback was given
        submitButton.disabled = false;

        // Also check if there's an unanswered follow-up
        if (savedData.currentFollowUp) {
            displayFollowUpQuestion(savedData.currentFollowUp);
        }

    } else if (!step.noFeedback) {
        nextButton.classList.add('hidden');
        submitButton.disabled = false;
    }
    updateStepIndicators(index);
}


async function handleSubmission() {
    if (!appContainer) initializeAppElements();
    const stepId = reportSteps[currentStepIndex].id;
    const currentStepData = initStepData(stepId);

    const currentText = userInputEl.value;
    const currentImage = currentStepData.image; // Image is saved to state on upload

    nextButton.classList.add('hidden');
    followUpSection.classList.add('hidden');

    if (currentText.trim().length < 5 && !currentImage) {
        const feedback = { status: 'Needs Improvement', feedback: t('feedback_short_entry'), suggestions: [t('feedback_more_detail')], followUpQuestion: "" };
        displayFeedback(feedback);
        nextButton.classList.remove('hidden'); // Show next even if entry is short
        // Don't save this as a formal attempt
        return;
    }

    setLoading(true, 'submit');

    try {
        // Check if this is the first attempt for this section
        const isFirstAttempt = currentStepData.inputHistory.length === 0;

        const feedback = await getAIFeedbackAndFollowUp(
            reportSteps[currentStepIndex][`title_${preferredLanguage}`] || reportSteps[currentStepIndex].title_en,
            currentText,
            currentImage,
            isFirstAttempt // Ask for a follow-up only on the first attempt
        );

        // Save this attempt
        currentStepData.inputHistory.push(currentText);
        currentStepData.feedbackHistory.push({
            status: feedback.status,
            feedback: feedback.feedback,
            suggestions: feedback.suggestions
        });

        displayFeedback(feedback);

        // Handle follow-up question
        if (feedback.followUpQuestion && feedback.followUpQuestion.trim() !== "") {
            currentStepData.currentFollowUp = feedback.followUpQuestion;
            displayFollowUpQuestion(feedback.followUpQuestion);
        } else {
            currentStepData.currentFollowUp = ""; // Ensure it's cleared
        }

        reportData[stepId] = currentStepData;
        saveStateToServer(); // Save after feedback
        nextButton.classList.remove('hidden'); // ALWAYS show next button after feedback
    } catch (error) {
        console.error('Feedback error:', error);
        const errFeedback = { status: 'Needs Improvement', feedback: t('feedback_fetch_error'), suggestions: [error.message] };
        displayFeedback(errFeedback);
        nextButton.classList.remove('hidden'); // Also show next button on error
    }
    finally {
        setLoading(false, 'submit');
    }
}

// --- AI CALLS ---
function createSystemPrompt(hasImage, requestFollowUp) {
    const langMap = { 'he': 'Hebrew' };
    let imageInstruction = hasImage ? "התלמיד/ה צירפ/ה תמונה. אנא נתח/י אותה כחלק מהטקסט." : "";
    let followUpInstruction = requestFollowUp
        ? "בנוסף, אנא צור/י **שאלת בונוס (רשות) אחת** קצרה ומעניינת הקשורה לתוכן שהוגש, ובדוק/י הבנה מעמיקה יותר. החזר/י אותה בשדה `followUpQuestion`."
        : "אל תיצור/י שאלת בונוס. החזר/י מחרוזת ריקה `\"\"` בשדה `followUpQuestion`.";

    return `את/ה מורה מומחה/ית לפיזיקה בכיתה ${gradeLevel === '10th' ? 'י' : (gradeLevel === '11th' ? 'י"א' : 'י"ב')}. את/ה **מעודד/ת, בעל/ת ידע עצום, ואובייקטיבי/ת**.
המטרה שלך היא לספק משוב **ממוקד ובונה** לתלמיד/ה בשם ${studentName} שכותב/ת דוח מעבדה בעברית.
**שים/י לב:** בניסוי "החוק השני של ניוטון" **התלמידים גילו את החוק** דרך הניסוי, לכן השתמש/י בשפה המתאימה **להימנעות מציון שם החוק** (אם רלוונטי), אלא רק את עקרונותיו.
נתח/י את הטיוטה בהתבסס על ההנחיות. ${imageInstruction}
${followUpInstruction}

**כללי ברזל קריטיים:**
1.  **בשום אופן** אל תספק/י את התשובה הנכונה או דוגמאות לניסוח.
2.  **בשום אופן** אל תכתוב/י מחדש את הטקסט של התלמיד/ה.
3.  **לעולם** אל תתרגם/י טקסט או משוואות בתוך $...$ או $$...$$. השאר/י אותם כפי שהם.
4.  **אם הסטטוס הוא 'Needs Improvement'** (טעון שיפור), **אל תשתמש/י** בביטויים כמו 'עבודה מצוינת' או 'כל הכבוד', אלא התמקד/י במשוב בונה ומדויק.
5.  **כל שאלת בונוס** חייבת להיות קשורה **ישירות** לתוכן ולרובריקה של הסעיף הנוכחי, ובדגש על הנושאים שבו, לא על שיפועים בסעיפים מוקדמים.

הגב/י בפורמט JSON בלבד לפי הסכמה.
- אם 'Needs Improvement': סטטוס "Needs Improvement". ספק/י 1-2 נקודות קצרות, בונות ובהתאם לכללים.
- אם 'Good': סטטוס "Good". שבח/י בקצרה (משפט 1). הצעות קטנות לשיפור הן בסדר.

JSON Schema: {
    status: "[enum(Good, Needs Improvement)]",
    feedback: "[string]",
    suggestions: ["[string]"],
    followUpQuestion: "[string]"
}`;
}

async function getAIFeedbackAndFollowUp(sectionTitle, userText, imageDataURL, requestFollowUp) {
    const systemPrompt = createSystemPrompt(!!imageDataURL, requestFollowUp);

    const jsonSchema = {
        type: "OBJECT",
        properties: {
            status: { type: "STRING", enum: ["Good", "Needs Improvement"] },
            feedback: { type: "STRING" },
            suggestions: { type: "ARRAY", items: { type: "STRING" } },
            followUpQuestion: { type: "STRING" }
        },
        required: ["status", "feedback", "suggestions", "followUpQuestion"]
    };

    const parts = [{ text: `Section: ${sectionTitle}\n\nStudent's Draft:\n${userText}` }];

    if (imageDataURL) {
        const blob = dataURLtoBlob(imageDataURL);
        if (blob) {
            const base64 = imageDataURL.split(',')[1];
            const mimeType = imageDataURL.match(/data:(.*?);/)?.[1] || 'image/jpeg';
            parts.push({
                inline_data: {
                    mime_type: mimeType,
                    data: base64
                }
            });
        }
    }

    const payload = {
        contents: [{ parts }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: {
            responseMimeType: "application/json",
            responseSchema: jsonSchema
        },
        api_key: userApiKey // Include user's API key
    };

    try {
        const response = await fetch('/api/ai-feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`API failed: ${response.status}`);
        }

        const result = await response.json();
        const candidate = result.candidates?.[0];

        if (candidate?.content?.parts?.[0]?.text) {
            try {
                const parsed = JSON.parse(candidate.content.parts[0].text);
                if (parsed.status && parsed.feedback && parsed.suggestions) {
                    return parsed;
                }
                throw new Error('Invalid JSON structure.');
            } catch (e) {
                console.error("Parse Error:", e, "Raw:", candidate.content.parts[0].text);
                throw new Error('Failed to parse JSON.');
            }
        }
        throw new Error('No valid response.');
    } catch (error) {
        console.error("AI call failed:", error);
        throw error;
    }
}

function displayFollowUpQuestion(question) {
    followUpQuestionsList.innerHTML = '';
    const p = document.createElement('p');
    p.textContent = question;
    p.classList.add('text-gray-700', 'mb-1');
    followUpQuestionsList.appendChild(p);
    renderMathInElement(p);
    followUpAnswerInput.value = '';
    followUpAnswerFeedback.textContent = '';
    followUpAnswerFeedback.className = 'text-sm';
    submitFollowUpButton.disabled = false;
    followUpSection.classList.remove('hidden');
}

async function handleSubmitFollowUp() {
    const stepId = reportSteps[currentStepIndex].id;
    const currentData = initStepData(stepId);
    const answer = followUpAnswerInput.value.trim();
    const question = currentData.currentFollowUp; // Get the question that was asked

    if (!answer) {
        followUpAnswerFeedback.textContent = t('followup_empty_answer');
        followUpAnswerFeedback.className = 'text-sm text-red-600';
        return;
    }
    
    setLoading(true, 'followup');
    followUpAnswerFeedback.textContent = '';
    
    try {
        const result = await checkFollowUpAnswer(question, answer);
        
        followUpAnswerFeedback.textContent = t('followup_feedback_title') + " " + result.feedback;
        followUpAnswerFeedback.className = 'text-sm text-indigo-700';
        renderMathInElement(followUpAnswerFeedback);
        
        // Save to history
        currentData.followUpHistory.push({
            question: question,
            answer: answer,
            feedback: result.feedback
        });
        
        currentData.currentFollowUp = ""; // Clear current question, it's been answered
        reportData[stepId] = currentData;
        saveStateToServer(); // Save state
        submitFollowUpButton.disabled = true; // Disable after one attempt

    } catch (error) {
        console.error("Error checking follow-up answer:", error);
        followUpAnswerFeedback.textContent = "Error: " + error.message;
        followUpAnswerFeedback.className = 'text-sm text-red-600';
        submitFollowUpButton.disabled = false;
    }
    finally {
        setLoading(false, 'followup');
    }
}

async function checkFollowUpAnswer(question, answer) {
    const checkSystemPrompt = 'את/ה מורה נחמד/ה ומעודד/ת לפיזיקה. תלמיד/ה ענה/תה לשאלת בונוס.\n' +
        'השאלה הייתה: "' + question + '"\n' +
        'התשובה של התלמיד/ה: "' + answer + '"\n' +
        'הגב/י בחיוב ובקצרה (משפט אחד או שניים) על התשובה. אל תהי/ה שיפוטי/ת מדי, זו שאלת בונוס. המטרה היא לתת הרגשה טובה. אל תתרגם/י משוואות.\n' +
        'הגב/י ב-JSON בלבד.\n' +
        'Schema: { "feedback": "[string]" }';
    
    const checkSchema = {
        type: "OBJECT",
        properties: {
            feedback: { type: "STRING", description: "משוב קצר וחיובי בעברית." }
        },
        required: ["feedback"]
    };
    
    const payload = {
        contents: [{ parts: [{ text: "Evaluate bonus answer: \"" + answer + "\"" }] }],
        systemInstruction: { parts: [{ text: checkSystemPrompt }] },
        generationConfig: { responseMimeType: "application/json", responseSchema: checkSchema },
        api_key: userApiKey
    };

    try {
        const response = await fetch('/api/ai-feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error("Check API failed: " + response.status);
        }
        
        const result = await response.json();
        const candidate = result.candidates?.[0];
        
        if (candidate?.content?.parts?.[0]?.text) {
            try {
                const parsed = JSON.parse(candidate.content.parts[0].text);
                if (parsed.feedback) return parsed;
                throw new Error('Invalid check JSON.');
            } catch (e) {
                console.error("Parse Error:", e, "Raw:", candidate.content.parts[0].text);
                throw new Error('Failed to parse check JSON.');
            }
        }
        throw new Error('No valid check response.');
    } catch (error) {
        console.error("Check call failed:", error);
        throw error;
    }
}

// --- UI DISPLAY & UTILITIES ---
function displayFeedback(feedback) {
    if (!feedback) feedback = { status: 'Error', feedback: 'Invalid feedback received.', suggestions: [] };
    feedbackContainer.className = "mt-6 p-5 border rounded-lg " + (feedback.status === 'Good' ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50');
    feedbackTitle.className = "text-lg font-semibold mb-2 " + (feedback.status === 'Good' ? 'text-green-700' : 'text-red-700');
    feedbackTitle.textContent = t(feedback.status === 'Good' ? 'feedback_good_title' : (feedback.status === 'Error' ? 'feedback_error_title' : 'feedback_improve_title'));
    feedbackText.textContent = feedback.feedback;
    renderMathInElement(feedbackText);
    feedbackSuggestions.innerHTML = (feedback.suggestions || []).map(s => "<li>" + s + "</li>").join('') || "<li>" + t('feedback_no_suggestions') + "</li>";
    renderMathInElement(feedbackSuggestions);
    feedbackContainer.classList.remove('hidden');
}

function setLoading(isLoading, type = 'submit') {
    let button, textEl, loaderEl, defaultKey, loadingKey;

    if (type === 'submit') {
        button = submitButton; textEl = submitText; loaderEl = loader;
        defaultKey = 'feedback_button'; loadingKey = 'feedback_thinking';
    } else if (type === 'followup') {
        button = submitFollowUpButton; textEl = followUpSubmitText; loaderEl = followUpLoader;
        defaultKey = 'followup_submit'; loadingKey = 'followup_processing';
    } else if (type === 'save') {
        button = saveProgressButton; textEl = saveProgressText; loaderEl = saveLoader;
        defaultKey = 'save_button'; loadingKey = 'save_saving';
    }
    // Download types removed

    if (button) button.disabled = isLoading;
    if (loaderEl) loaderEl.classList.toggle('hidden', !isLoading);
    if (textEl) textEl.textContent = isLoading ? t(loadingKey) : t(defaultKey);
}

function handlePaste(event) {
    const step = reportSteps[currentStepIndex];
    if (!step.hasImageUpload) return; // Only allow pasting on image steps

    const items = (event.clipboardData || window.clipboardData).items;
    let file = null;
    for (let i = 0; i < items.length; i++) {
        if (items[i].type.indexOf('image') !== -1) {
            file = items[i].getAsFile();
            break;
        }
    }

    if (file) {
        event.preventDefault(); // Stop text paste
        const stepId = reportSteps[currentStepIndex].id;
        const currentData = initStepData(stepId);

        if (file.size > 2 * 1024 * 1024) {
            fileNameSpan.textContent = t('upload_too_large');
            imagePreview.classList.add('hidden');
            currentData.image = null;
            currentData.imageName = null;
            return;
        }

        const reader = new FileReader();
        reader.onload = e => {
            imagePreview.src = e.target.result;
            imagePreview.classList.remove('hidden');
            fileNameSpan.textContent = "Pasted Image"; // Pasted image name
            currentData.image = e.target.result;
            currentData.imageName = "Pasted Image";
            submitButton.disabled = false;
        };
        reader.readAsDataURL(file);
    }
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    const stepId = reportSteps[currentStepIndex].id;
    const currentData = initStepData(stepId);
    if (file) {
        if (file.size > 2 * 1024 * 1024) {
            fileNameSpan.textContent = t('upload_too_large');
            imagePreview.classList.add('hidden');
            imageUploadInput.value = '';
            currentData.image = null;
            currentData.imageName = null;
            return;
        }
        const reader = new FileReader();
        reader.onload = e => {
            imagePreview.src = e.target.result;
            imagePreview.classList.remove('hidden');
            fileNameSpan.textContent = file.name;
            currentData.image = e.target.result;
            currentData.imageName = file.name;
            submitButton.disabled = false;
        };
        reader.readAsDataURL(file);
    } else {
        fileNameSpan.textContent = t('upload_no_file');
        imagePreview.classList.add('hidden');
        imagePreview.src = '#';
        currentData.image = null;
        currentData.imageName = null;
    }
}

function handleTextInput() {
    const stepId = reportSteps[currentStepIndex].id;
    const currentData = initStepData(stepId);
    if (reportSteps[currentStepIndex].noFeedback) {
        currentData.inputHistory = [userInputEl.value];
    }

    // If user types after getting feedback, reset status and hide next button
    // This encourages re-submission
    if (currentData.feedbackHistory.length > 0) {
        submitButton.disabled = false;
        nextButton.classList.add('hidden');
        followUpSection.classList.add('hidden'); // Hide old follow-up
        currentData.currentFollowUp = ""; // Clear follow-up
    }

    // Auto-save with debounce (wait 2 seconds after user stops typing)
    if (autoSaveTimeout) {
        clearTimeout(autoSaveTimeout);
    }
    autoSaveTimeout = setTimeout(() => {
        autoSaveCurrentInput();
    }, 2000);
}

async function autoSaveCurrentInput() {
    const stepId = reportSteps[currentStepIndex].id;
    const currentData = initStepData(stepId);
    const currentText = userInputEl.value;

    // Save current text to the latest position in history
    if (currentData.inputHistory.length > 0) {
        currentData.inputHistory[currentData.inputHistory.length - 1] = currentText;
    } else {
        currentData.inputHistory.push(currentText);
    }

    reportData[stepId] = currentData;
    await saveStateToServer(true); // Silent save
}

async function handleManualSave() {
    const stepId = reportSteps[currentStepIndex].id;
    const currentData = initStepData(stepId);
    const currentText = userInputEl.value;

    // Save current text
    if (currentData.inputHistory.length > 0) {
        currentData.inputHistory[currentData.inputHistory.length - 1] = currentText;
    } else {
        currentData.inputHistory.push(currentText);
    }

    reportData[stepId] = currentData;

    // Show loading state
    setLoading(true, 'save');

    try {
        await saveStateToServer(false); // Show feedback
        showSaveSuccess();
    } catch (error) {
        showSaveError();
    } finally {
        setLoading(false, 'save');
    }
}

function showSaveSuccess() {
    if (saveStatus) {
        saveStatus.textContent = t('save_success');
        saveStatus.className = 'text-sm text-green-600 mt-2';
        saveStatus.classList.remove('hidden');
        setTimeout(() => {
            saveStatus.classList.add('hidden');
        }, 3000);
    }
}

function showSaveError() {
    if (saveStatus) {
        saveStatus.textContent = t('save_failed');
        saveStatus.className = 'text-sm text-red-600 mt-2';
        saveStatus.classList.remove('hidden');
        setTimeout(() => {
            saveStatus.classList.add('hidden');
        }, 3000);
    }
}


// --- FINAL REPORT & ACTIONS ---
function handleBackStep() {
    if (currentStepIndex > 0) {
        currentStepIndex--;
        loadStep(currentStepIndex);
    }
}

function handleNextStep() {
    const stepId = reportSteps[currentStepIndex].id;
    const step = reportSteps[currentStepIndex];
    const currentData = initStepData(stepId);
    const newText = userInputEl.value;
    const lastSavedText = currentData.inputHistory.length > 0 ? currentData.inputHistory[currentData.inputHistory.length - 1] : "";

    // Check if user typed new text and didn't submit
    if (newText !== lastSavedText) {
        currentData.inputHistory.push(newText);
        // If they skip feedback, add a placeholder
        if (!step.noFeedback) {
            currentData.feedbackHistory.push({
                status: 'Needs Improvement',
                feedback: 'דילג/ה על המשוב',
                suggestions: []
            });
        }
    }

    // If it's a noFeedback step, ensure data is saved
    if (step.noFeedback) {
        currentData.inputHistory = [newText];
    }

    currentStepIndex++;
    saveStateToServer(); // Save on step change
    if (currentStepIndex < reportSteps.length) {
        loadStep(currentStepIndex);
    } else {
        showFinalReport();
    }
}

/**
 * Renders the styled student report into the container
 */
function renderStudentReport(container) {
    container.innerHTML = ''; // Clear existing
    reportSteps.forEach(step => {
        const data = initStepData(step.id);
        const latestText = data.inputHistory.length > 0
            ? data.inputHistory[data.inputHistory.length - 1]
            : t('section_not_completed');

        const sectionEl = document.createElement('div');
        sectionEl.className = 'mb-6 p-4 border rounded-lg shadow-sm bg-white';

        let imageHtml = '';
        if (data.image) {
            imageHtml = `
        < div class="mt-4" >
            <img src="${data.image}" alt="${data.imageName || 'Uploaded Image'}" class="max-w-full max-h-60 rounded-md border border-gray-200">
                <p class="text-sm text-gray-600 italic mt-1">${t('image_caption')} ${data.imageName || 'Uploaded Image'}</p>
            </div>
    `;
        }

        sectionEl.innerHTML = `
        < h3 class="text-xl font-semibold text-indigo-700 mb-2" > ${ step.title_he }</h3 >
            <div class="text-gray-800 whitespace-pre-wrap">${latestText}</div>
            ${ imageHtml }
    `;
        container.appendChild(sectionEl);
    });
    renderMathInElement(container);
}

/**
 * Renders the styled teacher report (with history) into the container
 */
function renderTeacherReport(container) {
    container.innerHTML = ''; // Clear existing
    reportSteps.forEach(step => {
        const data = initStepData(step.id);

        const sectionEl = document.createElement('div');
        sectionEl.className = 'mb-6 p-4 border rounded-lg shadow-sm bg-white';

        let historyHtml = '';

        // 1. Input and Feedback History
        if (data.inputHistory.length > 0) {
            data.inputHistory.forEach((text, index) => {
                const feedback = data.feedbackHistory[index];
                let feedbackHtml = '';
                if (feedback) {
                    const suggestionsHtml = feedback.suggestions.map(s => `< li > ${ s }</li > `).join('');
                    feedbackHtml = `
        < div class="mt-2 p-2 border-r-4 border-yellow-400 bg-yellow-50 text-sm" >
                            <p><strong>${t('teacher_feedback_heading')} ${index + 1}:</strong> ${feedback.feedback}</p>
                            <ul class="list-disc pr-5">${suggestionsHtml}</ul>
                        </div >
        `;
                }

                historyHtml += `
        < div class="mt-4 border-t border-gray-200 pt-2" >
                        <h4 class="text-md font-semibold text-gray-700">${t('teacher_attempt_heading')} ${index + 1}:</h4>
                        <p class="text-gray-800 whitespace-pre-wrap p-2 bg-gray-50 rounded">${text || t('section_not_completed')}</p>
                        ${ feedbackHtml }
                    </div >
        `;
            });
        } else {
            historyHtml = `< p class="text-gray-800 whitespace-pre-wrap" > ${ t('section_not_completed') }</p > `;
        }

        // 2. Image
        if (data.image) {
            historyHtml += `
        < div class="mt-4 border-t border-gray-200 pt-2" >
            <img src="${data.image}" alt="${data.imageName || 'Uploaded Image'}" class="max-w-full max-h-60 rounded-md border border-gray-200">
                <p class="text-sm text-gray-600 italic mt-1">${t('image_caption')} ${data.imageName || 'Uploaded Image'}</p>
            </div>
    `;
        }

        // 3. Follow-up History
        if (data.followUpHistory.length > 0) {
            historyHtml += `< h4 class="text-md font-semibold text-purple-700 mt-6 mb-2" > ${ t('followup_report_heading') }</h4 > `;
            data.followUpHistory.forEach(item => {
                historyHtml += `
        < div class="mt-2 p-3 border border-purple-200 bg-purple-50 rounded-lg text-sm" >
                        <p><strong>${t('teacher_followup_question')}:</strong> ${item.question}</p>
                        <p class="mt-1"><strong>${t('teacher_followup_answer')}:</strong> ${item.answer}</p>
                        <p class="mt-1"><strong>${t('teacher_followup_feedback')}:</strong> ${item.feedback}</p>
                    </div >
        `;
            });
        }

        sectionEl.innerHTML = `
        < h3 class="text-xl font-semibold text-indigo-700 mb-2" > ${ step.title_he }</h3 >
            ${ historyHtml }
    `;
        container.appendChild(sectionEl);
    });
    renderMathInElement(container);
}


function showFinalReport() {
    appContainer.style.display = 'none';
    finalReportContainer.classList.remove('hidden');

    // Render the styled reports
    renderStudentReport(finalReportContent);
    renderTeacherReport(finalReportTeacherContent);

    toggleReportView(true); // Show student report by default

    finalGradeSection.classList.remove('hidden');
    gradeContent.classList.add('hidden');
    gradeContent.innerHTML = ''; // Clear old grade
    gradeError.classList.add('hidden');
    gradeLoader.classList.remove('hidden');
    getFinalGrade(); // Trigger final evaluation
}

function toggleReportView(showStudent) {
    if (showStudent) {
        finalReportContent.classList.remove('hidden');
        finalReportTeacherContent.classList.add('hidden');
        showStudentReportBtn.classList.add('border-indigo-600', 'text-indigo-600');
        showStudentReportBtn.classList.remove('text-gray-500', 'hover:text-gray-700');
        showTeacherReportBtn.classList.add('text-gray-500', 'hover:text-gray-700');
        showTeacherReportBtn.classList.remove('border-indigo-600', 'text-indigo-600');
    } else {
        finalReportContent.classList.add('hidden');
        finalReportTeacherContent.classList.remove('hidden');
        showStudentReportBtn.classList.remove('border-indigo-600', 'text-indigo-600');
        showStudentReportBtn.classList.add('text-gray-500', 'hover:text-gray-700');
        showTeacherReportBtn.classList.remove('text-gray-500', 'hover:text-gray-700');
        showTeacherReportBtn.classList.add('border-indigo-600', 'text-indigo-600');
    }
}

function compileReportText(forTeacher = false) {
    // This function is now only used for Copy to Clipboard
    // It will copy the *student* report.
    let studentReport = "";
    const lang = preferredLanguage;

    reportSteps.forEach(step => {
        const stepTitle = step[`title_${ lang } `] || step.title_en;
        const data = initStepData(step.id);
        const sectionHeader = `\n-- - ${ stepTitle } ---\n`;
        studentReport += sectionHeader;

        const latestText = data.inputHistory.length > 0
            ? data.inputHistory[data.inputHistory.length - 1]
            : t('section_not_completed');

        studentReport += latestText;

        if (data.image) {
            const imgText = `[${ t('image_caption') }: ${ data.imageName || 'Uploaded Image' }]\n`;
            studentReport += "\n" + imgText;
        }
        studentReport += "\n";
    });
    // teacherReport part removed
    return { studentReport, teacherReport: "" }; // Only return student report
}

function compileReportForGrading() {
    let reportForAI = `Student: ${ studentName } \nGrade Level: ${ gradeLevel } \n\n`;
    const lang = preferredLanguage;

    reportSteps.forEach(step => {
        const stepTitle = step[`title_${ lang } `] || step.title_en;
        const data = initStepData(step.id);
        reportForAI += `-- - Section: ${ stepTitle } ---\n`;

        const latestText = data.inputHistory.length > 0
            ? data.inputHistory[data.inputHistory.length - 1]
            : t('section_not_completed');

        reportForAI += `Content: \n${ latestText } \n\n`;
        // We don't send image to final grade API, simplifies logic.
    });
    return reportForAI;
}

async function getFinalGrade() {
    gradeLoader.classList.remove('hidden');
    gradeContent.classList.add('hidden');
    gradeContent.innerHTML = ''; // Clear old grade
    gradeError.classList.add('hidden');

    const fullReportText = compileReportForGrading();

    try {
        const gradeResult = await callFinalGradeAPI(fullReportText);

        // Render Sectional Grades
        if (gradeResult.evaluation && gradeResult.evaluation.length > 0) {
            gradeResult.evaluation.forEach(item => {
                const sectionEl = document.createElement('div');
                sectionEl.className = 'border-b border-gray-200 pb-3 mb-3'; // Added mb-3
                sectionEl.innerHTML = `
        < p class="text-md font-semibold text-gray-800" > ${ item.section }</p >
                    <p class="text-gray-700 mt-1"><strong class="data-translate" data-key="final_grade_label">${t('final_grade_label')}</strong> <span class="font-bold ${item.grade === 'אין ציון' ? 'text-gray-500' : 'text-indigo-600'}">${item.grade}</span></p>
                    <p class="text-gray-700 mt-1"><strong class="data-translate" data-key="final_justification_label">${t('final_justification_label')}</strong> <span class="text-sm">${item.justification}</span></p>
    `;
                gradeContent.appendChild(sectionEl);
            });
        }

        // Render Overall Grade
        const overallEl = document.createElement('div');
        overallEl.className = 'pt-4 mt-4 bg-indigo-50 p-4 rounded-lg shadow';
        overallEl.innerHTML = `
        < p class="text-lg font-bold text-indigo-800" > ${ t('final_overall_grade') }: <span class="text-2xl">${gradeResult.overall_grade}</span></p >
            <p class="text-gray-800 mt-2"><strong>${t('final_overall_justification')}:</strong> ${gradeResult.overall_justification}</p>
    `;
        gradeContent.appendChild(overallEl);

        gradeContent.classList.remove('hidden');
    } catch (error) {
        console.error("Final grade error:", error);
        gradeError.textContent = t('final_grade_error') + ` ${ error.message } `;
        gradeError.classList.remove('hidden');
    } finally {
        gradeLoader.classList.add('hidden');
    }
}

function createFinalGradeSystemPrompt() {
    const langMap = { 'he': 'Hebrew' };
    const gradeStr = gradeLevel === '10th' ? 'י' : (gradeLevel === '11th' ? 'י"א' : 'י"ב');
    return 'את/ה מורה **נחמד/ה ומומחה/ית** לפיזיקה בכיתה ' + gradeStr + ' ומעריכ/ה דוח מעבדה *שלם* של תלמיד/ה בשם ' + studentName + '.\n' +
        'התגובה שלך חייבת להיות בעברית רהוטה וטבעית.\n\n' +
        '**דרישות ציון:**\n' +
        '1. **לכל סעיף** (למעט שער הדוח), ספק/י ציון בין **1 ל-10** ונימוק של משפט אחד.\n' +
        '2. **הציון הכולל (overall_grade)** יהיה ציון סופי בין **1 ל-10**, **בקפיצות של חצאי נקודות** (לדוגמה: 8.5, 9.0).\n' +
        '3. **הסעיף "שער הדוח"** מקבל ציון **"אין ציון"** (No Grade) ונימוק **"חלק מנהלי בלבד - לא נכלל בציון"**.\n\n' +
        'בסס/י את הציונים שלך על דיוק התוכן, הבהירות והשלמות. אם חסר תוכן או שהוא שטותי, תן/י ציון נמוך (למשל, "1/10" או "לא הושלם").\n\n' +
        '**כללי ברזל קריטיים:**\n' +
        '1. **אל** תספק/י את התשובה הנכונה או דוגמאות ספציפיות.\n' +
        '2. **אל** תכתוב/י מחדש טקסט עבור התלמיד/ה.\n' +
        '3. **אל** תתרגם/י טקסט או משוואות בתוך $...$ או $$...$$. השאר/י אותם כפי שהם.\n\n' +
        'הגב/י בפורמט JSON בלבד.\n' +
        'Schema: {\n' +
        '    "evaluation": [\n' +
        '        { "section": "[string]", "grade": "[string]", "justification": "[string]" }\n' +
        '    ],\n' +
        '    "overall_grade": "[string]",\n' +
        '    "overall_justification": "[string]"\n' +
        '}';
}

async function callFinalGradeAPI(reportText, retries = 3, delay = 1000) {
    const systemPrompt = createFinalGradeSystemPrompt();
    const jsonSchema = {
        type: "OBJECT",
        properties: {
            evaluation: {
                type: "ARRAY",
                items: {
                    type: "OBJECT",
                    properties: {
                        section: { type: "STRING" },
                        grade: { type: "STRING" },
                        justification: { type: "STRING" }
                    },
                    required: ["section", "grade", "justification"]
                }
            },
            overall_grade: { type: "STRING" },
            overall_justification: { type: "STRING" }
        },
        required: ["evaluation", "overall_grade", "overall_justification"]
    };
    
    const payload = {
        contents: [{ parts: [{ text: "Full Report:\n" + reportText }] }],
        systemInstruction: { parts: [{ text: systemPrompt }] },
        generationConfig: { responseMimeType: "application/json", responseSchema: jsonSchema },
        api_key: userApiKey
    };

    try {
        const response = await fetch('/api/ai-feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error("Grade API failed: " + response.status);
        }
        
        const result = await response.json();
        const candidate = result.candidates?.[0];
        
        if (candidate?.content?.parts?.[0]?.text) {
            try {
                const parsed = JSON.parse(candidate.content.parts[0].text);
                return parsed;
            } catch (e) {
                console.error("Parse Error:", e, "Raw:", candidate.content.parts[0].text);
                throw new Error('Failed to parse grade JSON.');
            }
        }
        throw new Error('No valid grade response.');
    } catch (error) {
        console.error("Grade call failed:", error);
        throw error;
    }
}

// generateDocx function REMOVED

function copyToClipboard() {
    // Now copies the *styled* student report text
    const { studentReport } = compileReportText(false); // This returns plain text

    try {
        clipboardHelper.value = studentReport;
        clipboardHelper.select();
        clipboardHelper.setSelectionRange(0, 99999); // For mobile
        document.execCommand('copy');

        copySuccess.textContent = t('copy_success');
        copySuccess.className = 'mt-2 text-green-600';
        copySuccess.classList.remove('hidden');
    } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
        copySuccess.textContent = t('copy_failed');
        copySuccess.className = 'mt-2 text-red-600';
        copySuccess.classList.remove('hidden');
    }
    setTimeout(() => copySuccess.classList.add('hidden'), 2000);
}

function startOver() {
    currentStepIndex = 0;
    reportData = {};
    studentName = '';
    gradeLevel = '10th';

    nameInput.value = '';
    document.querySelector('input[name="grade"][value="10th"]').checked = true;

    appContainer.style.display = 'none';
    finalReportContainer.classList.add('hidden');
    setupScreen.style.display = 'block';

    if (progressBar) progressBar.style.width = '0%';
    if (progressIndicatorContainer) progressIndicatorContainer.innerHTML = '';

    finalGradeSection.classList.add('hidden');
    gradeLoader.classList.add('hidden');
    gradeContent.classList.add('hidden');
    gradeContent.innerHTML = '';
    gradeError.classList.add('hidden');

    mainContentWrapper.setAttribute('dir', 'rtl');
    translateUI();
}



// --- SETTINGS FUNCTIONS ---
function openSettings() {
    if (settingsModal) {
        if (settingsApiKeyInput) settingsApiKeyInput.value = userApiKey;
        settingsModal.classList.remove('hidden');
        if (settingsStatus) settingsStatus.classList.add('hidden');
    }
}

function closeSettings() {
    if (settingsModal) {
        settingsModal.classList.add('hidden');
    }
}

function saveSettings() {
    const newApiKey = settingsApiKeyInput ? settingsApiKeyInput.value.trim() : '';

    if (!newApiKey) {
        if (settingsStatus) {
            settingsStatus.textContent = t('setup_apikey_error');
            settingsStatus.className = 'text-sm mt-2 text-red-600';
            settingsStatus.classList.remove('hidden');
        }
        return;
    }

    // Save to localStorage and state
    userApiKey = newApiKey;
    localStorage.setItem('userApiKey', newApiKey);

    // Show success message
    if (settingsStatus) {
        settingsStatus.textContent = t('settings_updated');
        settingsStatus.className = 'text-sm mt-2 text-green-600';
        settingsStatus.classList.remove('hidden');
    }

    // Close modal after 1 second
    setTimeout(() => {
        closeSettings();
    }, 1000);
}

// --- SERVER API FUNCTIONS ---

async function saveStateToServer(silent = false) {
    const state = {
        studentName,
        gradeLevel,
        currentStepIndex,
        reportData,
        filename: currentReportFilename
    };

    try {
        const response = await fetch('/api/save-report', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(state)
        });

        if (response.ok) {
            const result = await response.json();
            if (result.filename) {
                currentReportFilename = result.filename;
            }
            if (!silent) {
                console.log("Report saved successfully:", result.filename);
            }
        } else {
            console.error("Failed to save report");
            if (!silent) throw new Error("Failed to save report");
        }
    } catch (e) {
        console.error("Error saving report:", e);
        if (!silent) throw e;
    }
}

async function fetchReports() {
    try {
        const response = await fetch('/api/list-reports');
        if (response.ok) {
            const reports = await response.json();
            renderReportList(reports);
        }
    } catch (e) {
        console.error("Error fetching reports:", e);
    }
}

function renderReportList(reports) {
    const listContainer = document.getElementById('saved-reports-list');
    const noReportsMessage = document.getElementById('no-reports-message');

    if (!listContainer) return;

    listContainer.innerHTML = '';

    if (!reports || reports.length === 0) {
        if (noReportsMessage) noReportsMessage.classList.remove('hidden');
        return;
    }

    if (noReportsMessage) noReportsMessage.classList.add('hidden');

    reports.forEach(report => {
        const div = document.createElement('div');
        div.className = 'flex justify-between items-center p-3 bg-gray-50 rounded border border-gray-200';

        const date = new Date(report.modified).toLocaleString('he-IL');

        div.innerHTML = `
            <div>
                <p class="font-semibold text-gray-800">${report.studentName}</p>
                <p class="text-xs text-gray-500">${date}</p>
            </div>
            <div class="flex gap-2">
                <button onclick="loadReport('${report.filename}')" class="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded hover:bg-indigo-200 data-translate" data-key="load_report">${t('load_report')}</button>
                <button onclick="deleteReport('${report.filename}')" class="text-sm bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200 data-translate" data-key="delete_report">${t('delete_report')}</button>
            </div>
        `;
        listContainer.appendChild(div);
    });
}

window.loadReport = async function (filename) {
    try {
        const response = await fetch(`/api/load-report/${filename}`);
        if (response.ok) {
            const data = await response.json();

            studentName = data.studentName || '';
            gradeLevel = data.gradeLevel || '10th';
            currentStepIndex = data.currentStepIndex || 0;
            reportData = data.reportData || {};
            currentReportFilename = filename;

            // Load API key from localStorage (don't save it in reports for security)
            const savedApiKey = localStorage.getItem('userApiKey');
            if (savedApiKey) {
                userApiKey = savedApiKey;
            }

            nameInput.value = studentName;
            if (apiKeyInput) apiKeyInput.value = userApiKey;
            const gradeRadio = document.querySelector(`input[name="grade"][value="${gradeLevel}"]`);
            if (gradeRadio) gradeRadio.checked = true;

            initializeAppElements();
            setupScreen.style.display = 'none';
            appContainer.style.display = 'block';
            mainContentWrapper.setAttribute('dir', 'rtl');
            translateUI();
            initStepIndicators();
            loadStep(currentStepIndex);

        } else {
            alert('Error loading report');
        }
    } catch (e) {
        console.error("Error loading report:", e);
        alert('Error loading report');
    }
};

window.deleteReport = async function (filename) {
    if (!confirm('האם אתה בטוח שברצונך למחוק דוח זה?')) return;

    try {
        const response = await fetch(`/api/delete-report/${filename}`, { method: 'DELETE' });
        if (response.ok) {
            fetchReports();
        } else {
            alert('Error deleting report');
        }
    } catch (e) {
        console.error("Error deleting report:", e);
    }
};
