/* =========================================================
   STYLESYNC
   PERSONALIZED OUTFIT RECOMMENDATION ENGINE
   ========================================================= */

let currentQuestion = 0;
let userAnswers = {};


/* =========================================================
   QUIZ QUESTIONS
   ========================================================= */

const questions = [

    {
        id: "gender",
        title: "How would you like your outfits styled?",
        subtitle: "Choose the recommendation category that feels right for you.",
        options: [
            {
                value: "women",
                title: "Women's",
                description: "Women's outfit recommendations"
            },
            {
                value: "men",
                title: "Men's",
                description: "Men's outfit recommendations"
            },
            {
                value: "unisex",
                title: "Unisex",
                description: "Gender-neutral outfit recommendations"
            },
            {
                value: "unspecified",
                title: "Prefer not to specify",
                description: "Focus on my style and preferences"
            }
        ]
    },

    {
        id: "skinTone",
        title: "What's your skin tone?",
        subtitle: "We'll use this to suggest colors that complement you.",
        options: [
            {
                value: "fair",
                title: "Fair / Light",
                description: "Light skin with cool or warm undertones"
            },
            {
                value: "medium",
                title: "Medium",
                description: "Medium or wheatish complexion"
            },
            {
                value: "olive",
                title: "Olive",
                description: "Green, golden or neutral undertones"
            },
            {
                value: "deep",
                title: "Deep / Dark",
                description: "Deep brown to dark complexion"
            },
            {
                value: "unsure",
                title: "I'm not sure",
                description: "Give me versatile color suggestions"
            }
        ]
    },

    {
        id: "height",
        title: "What's your height range?",
        subtitle: "This helps us create better outfit proportions.",
        options: [
            {
                value: "short",
                title: "Short",
                description: "Below average height"
            },
            {
                value: "average",
                title: "Average",
                description: "Around average height"
            },
            {
                value: "tall",
                title: "Tall",
                description: "Above average height"
            },
            {
                value: "prefer-not",
                title: "Prefer not to say",
                description: "Use general styling proportions"
            }
        ]
    },

    {
        id: "bodyType",
        title: "Which body type feels closest to you?",
        subtitle: "There is no right or wrong answer — this helps with fit and proportions.",
        options: [
            {
                value: "rectangle",
                title: "Rectangle",
                description: "Shoulders and hips are fairly similar"
            },
            {
                value: "triangle",
                title: "Triangle",
                description: "Lower body is broader than shoulders"
            },
            {
                value: "inverted",
                title: "Inverted Triangle",
                description: "Shoulders are broader than lower body"
            },
            {
                value: "hourglass",
                title: "Hourglass",
                description: "Shoulders and hips are balanced with a defined waist"
            },
            {
                value: "round",
                title: "Round",
                description: "More fullness around the middle"
            },
            {
                value: "athletic",
                title: "Athletic",
                description: "Naturally defined or muscular build"
            }
        ]
    },

    {
        id: "occasion",
        title: "Where are you going?",
        subtitle: "Your outfit should match the occasion.",
        options: [
            {
                value: "college",
                title: "College / Casual Day",
                description: "Everyday relaxed setting"
            },
            {
                value: "work",
                title: "Office / Professional",
                description: "Work, meetings or formal environment"
            },
            {
                value: "date",
                title: "Date / Dinner",
                description: "A stylish evening out"
            },
            {
                value: "party",
                title: "Party / Night Out",
                description: "Fun social event"
            },
            {
                value: "wedding",
                title: "Wedding / Celebration",
                description: "Festive or traditional occasion"
            },
            {
                value: "travel",
                title: "Travel",
                description: "Exploring while staying comfortable"
            }
        ]
    },

    {
        id: "priority",
        title: "What matters most to you?",
        subtitle: "Pick the feeling you want from your outfit.",
        options: [
            {
                value: "professional",
                title: "Professional",
                description: "Polished, structured and put-together"
            },
            {
                value: "party",
                title: "Party / Stylish",
                description: "Bold, fashionable and eye-catching"
            },
            {
                value: "comfort",
                title: "Comfort",
                description: "Easy, relaxed and practical"
            },
            {
                value: "balanced",
                title: "Balanced",
                description: "A mix of style and comfort"
            }
        ]
    },

    {
        id: "weather",
        title: "What's the weather like?",
        subtitle: "We'll adjust fabrics and layers accordingly.",
        options: [
            {
                value: "hot",
                title: "Hot & Sunny",
                description: "Warm weather with strong sunlight"
            },
            {
                value: "warm",
                title: "Warm",
                description: "Comfortably warm weather"
            },
            {
                value: "cool",
                title: "Cool",
                description: "Mild or slightly chilly"
            },
            {
                value: "cold",
                title: "Cold",
                description: "You'll need warm layers"
            },
            {
                value: "rainy",
                title: "Rainy",
                description: "Wet or unpredictable weather"
            }
        ]
    },

    {
        id: "footwear",
        title: "What footwear do you prefer?",
        subtitle: "We'll build the outfit around your preferred shoes.",
        options: [
            {
                value: "sneakers",
                title: "Sneakers",
                description: "Casual and versatile"
            },
            {
                value: "boots",
                title: "Boots",
                description: "Strong and stylish"
            },
            {
                value: "loafers",
                title: "Loafers",
                description: "Smart and polished"
            },
            {
                value: "heels",
                title: "Heels",
                description: "Elegant and elevated"
            },
            {
                value: "flats",
                title: "Flats",
                description: "Comfortable and practical"
            },
            {
                value: "sandals",
                title: "Sandals",
                description: "Light and relaxed"
            },
            {
                value: "prefer-comfort",
                title: "Whatever is most comfortable",
                description: "Choose footwear based on the outfit"
            }
        ]
    }
];


/* =========================================================
   START QUIZ
   ========================================================= */

function startStyleQuiz() {

    const home = document.getElementById("homePage");
    const quiz = document.getElementById("quizPage");
    const results = document.getElementById("resultsPage");

    if (home) home.classList.add("hidden");
    if (results) results.classList.add("hidden");
    if (quiz) quiz.classList.remove("hidden");

    currentQuestion = 0;
    userAnswers = {};

    showQuestion();
}


/* =========================================================
   SHOW QUESTION
   ========================================================= */

function showQuestion() {

    const question = questions[currentQuestion];

    if (!question) return;

    const totalQuestions = questions.length;
    const questionNumber = currentQuestion + 1;

    const percentage =
        Math.round((questionNumber / totalQuestions) * 100);


    const progressText =
        document.getElementById("progressText");

    const progressPercent =
        document.getElementById("progressPercent");

    const progressFill =
        document.getElementById("progressFill");

    const questionNumberElement =
        document.getElementById("questionNumber");

    const questionTitle =
        document.getElementById("questionTitle");

    const questionSubtitle =
        document.getElementById("questionSubtitle");

    const optionsContainer =
        document.getElementById("optionsContainer");


    if (progressText) {
        progressText.textContent =
            `Question ${questionNumber} of ${totalQuestions}`;
    }

    if (progressPercent) {
        progressPercent.textContent =
            `${percentage}%`;
    }

    if (progressFill) {
        progressFill.style.width =
            `${percentage}%`;
    }

    if (questionNumberElement) {
        questionNumberElement.textContent =
            `QUESTION ${questionNumber}`;
    }

    if (questionTitle) {
        questionTitle.textContent =
            question.title;
    }

    if (questionSubtitle) {
        questionSubtitle.textContent =
            question.subtitle;
    }


    if (!optionsContainer) return;

    optionsContainer.innerHTML = "";


    question.options.forEach(option => {

        const button =
            document.createElement("button");

        button.className = "option-btn";

        button.innerHTML = `
            <span class="option-title">
                ${option.title}
            </span>

            <span class="option-description">
                ${option.description}
            </span>
        `;


        if (
            userAnswers[question.id] ===
            option.value
        ) {
            button.classList.add("selected");
        }


        button.onclick = function () {

            selectOption(
                question.id,
                option.value,
                button
            );

        };


        optionsContainer.appendChild(button);

    });


    const nextButton =
        document.getElementById("nextButton");

    if (nextButton) {

        nextButton.disabled =
            !userAnswers[question.id];

        nextButton.textContent =
            questionNumber === totalQuestions
                ? "See My Style ✨"
                : "Continue →";

    }

}


/* =========================================================
   SELECT OPTION
   ========================================================= */

function selectOption(
    questionId,
    value,
    button
) {

    userAnswers[questionId] = value;


    const buttons =
        document.querySelectorAll(".option-btn");


    buttons.forEach(option => {

        option.classList.remove("selected");

    });


    if (button) {

        button.classList.add("selected");

    }


    const nextButton =
        document.getElementById("nextButton");

    if (nextButton) {

        nextButton.disabled = false;

    }

}


/* =========================================================
   NEXT QUESTION
   ========================================================= */

function nextQuestion() {

    const question =
        questions[currentQuestion];

    if (!question) return;


    if (!userAnswers[question.id]) {

        return;

    }


    if (
        currentQuestion ===
        questions.length - 1
    ) {

        showResults();

        return;

    }


    currentQuestion++;

    showQuestion();

}
/* =========================================
   SHOW RESULTS
========================================= */

function showResults() {
    document.getElementById("quizPage")
        .classList.add("hidden");

    document.getElementById("resultsPage")
        .classList.remove("hidden");

    generateLookOptions();
}

/* ========================================
   OCCASION NAME
======================================== */

function getOccasionName(occasion) {

    const names = {
        college: "College / Casual",
        work: "Professional Office",
        date: "Date Night",
        party: "Party",
        wedding: "Wedding / Celebration",
        travel: "Travel"
    };

    return names[occasion] || "Personalized";
}


/* ========================================
   THREE LOOK OPTIONS
======================================== */

function generateLookOptions() {

    const gender = userAnswers.gender || "";
    const skinTone = userAnswers.skinTone || "";
    const height = userAnswers.height || "";
    const bodyType = userAnswers.bodyType || "";
    const occasion = userAnswers.occasion || "";
    const priority = userAnswers.priority || "";
    const weather = userAnswers.weather || "";
    const footwear = userAnswers.footwear || "";


    /* ========================================
       COLORS
    ======================================== */

    let colors = "navy, cream, charcoal, olive and versatile neutrals";

    if (skinTone === "fair") {
        colors =
            "navy, emerald, burgundy, white and soft pastels";
    }
    else if (skinTone === "medium") {
        colors =
            "cream, olive, teal, navy, rust and warm neutrals";
    }
    else if (skinTone === "olive") {
        colors =
            "cream, rust, forest green, navy and earthy tones";
    }
    else if (skinTone === "deep") {
        colors =
            "white, cobalt blue, emerald, burgundy, mustard and rich jewel tones";
    }


    /* ========================================
       FOOTWEAR
    ======================================== */

    let shoes = "clean versatile sneakers";

    if (footwear === "sneakers") {
        shoes = "clean minimalist sneakers";
    }
    else if (footwear === "boots") {
        shoes = "stylish boots";
    }
    else if (footwear === "loafers") {
        shoes = "polished loafers";
    }
    else if (footwear === "heels") {
        shoes = "elegant heels";
    }
    else if (footwear === "flats") {
        shoes = "comfortable flats";
    }
    else if (footwear === "sandals") {
        shoes = "minimal sandals";
    }

    if (weather === "rainy" && footwear !== "heels") {
        shoes += " with good grip for wet conditions";
    }


    /* ========================================
       WEATHER
    ======================================== */

    let weatherAdvice = "";

    if (weather === "hot") {
        weatherAdvice =
            "Choose breathable cotton, linen or lightweight fabrics.";
    }
    else if (weather === "warm") {
        weatherAdvice =
            "Use lightweight fabrics with minimal layering.";
    }
    else if (weather === "cool") {
        weatherAdvice =
            "Add a light jacket, cardigan or overshirt.";
    }
    else if (weather === "cold") {
        weatherAdvice =
            "Use warm layers such as sweaters, jackets or coats.";
    }
    else if (weather === "rainy") {
        weatherAdvice =
            "Choose practical quick-dry fabrics and weather-friendly footwear.";
    }


    /* ========================================
       BODY TYPE
    ======================================== */

    let bodyAdvice = "";

    if (bodyType === "rectangle") {
        bodyAdvice =
            "Structured layers can add shape and visual dimension.";
    }
    else if (bodyType === "triangle") {
        bodyAdvice =
            "Add structure to the upper body while keeping the lower half streamlined.";
    }
    else if (bodyType === "inverted") {
        bodyAdvice =
            "Balanced bottoms can complement a broader upper body.";
    }
    else if (bodyType === "hourglass") {
        bodyAdvice =
            "Balanced and waist-aware silhouettes can complement your proportions.";
    }
    else if (bodyType === "round") {
        bodyAdvice =
            "Clean vertical lines and comfortable structure create a streamlined look.";
    }
    else if (bodyType === "athletic") {
        bodyAdvice =
            "Tailored pieces with room for movement work well.";
    }


    /* ========================================
       HEIGHT
    ======================================== */

    let heightAdvice = "";

    if (height === "short") {
        heightAdvice =
            "Higher-rise bottoms and cleaner vertical lines can create longer-looking proportions.";
    }
    else if (height === "tall") {
        heightAdvice =
            "Balanced layers and full-length pieces complement taller proportions.";
    }
    else {
        heightAdvice =
            "Balanced proportions give you flexibility with different silhouettes.";
    }


    /* ========================================
       GENDER
    ======================================== */

    const isWomen =
        gender === "women";

    const isMen =
        gender === "men";

    /* ========================================
       LOOKS
    ======================================== */

    let lookOne = "";
    let lookTwo = "";
    let lookThree = "";


    /* ========================================
       PROFESSIONAL / OFFICE
    ======================================== */

    if (occasion === "work") {

        if (isWomen) {

            lookOne =
                `Tailored trousers with a fitted blouse, structured blazer and ${shoes}.`;

            lookTwo =
                `A polished midi dress with a structured blazer and ${shoes}.`;

            lookThree =
                `A smart shirt with straight-leg trousers, minimal accessories and ${shoes}.`;

        }
        else if (isMen) {

            lookOne =
                `A well-fitted ${colors.split(",")[0]} shirt with tailored trousers, a structured blazer and ${shoes}.`;

            lookTwo =
                `A smart polo or knit shirt with tailored trousers and ${shoes}.`;

            lookThree =
                `A clean button-down shirt with chinos, a lightweight blazer and ${shoes}.`;

        }
        else {

            lookOne =
                `A polished tailored outfit with a structured layer and ${shoes}.`;

            lookTwo =
                `A clean smart-casual outfit with tailored trousers and ${shoes}.`;

            lookThree =
                `A minimal button-down outfit with clean trousers and ${shoes}.`;
        }
    }


    /* ========================================
       PARTY / DATE
    ======================================== */

    else if (
        occasion === "party" ||
        occasion === "date"
    ) {

        if (isWomen) {

            lookOne =
                `A statement top with flattering trousers or a skirt, elegant accessories and ${shoes}.`;

            lookTwo =
                `A stylish fitted or flowing dress with simple accessories and ${shoes}.`;

            lookThree =
                `A chic co-ord outfit with statement accessories and ${shoes}.`;

        }
        else if (isMen) {

            lookOne =
                `A fitted shirt with dark trousers, a stylish jacket and ${shoes}.`;

            lookTwo =
                `A smart polo with tailored trousers, minimal accessories and ${shoes}.`;

            lookThree =
                `A clean monochrome outfit with a statement jacket and ${shoes}.`;

        }
        else {

            lookOne =
                `A stylish statement top with clean trousers and ${shoes}.`;

            lookTwo =
                `A polished minimal outfit with a stylish layer and ${shoes}.`;

            lookThree =
                `A modern monochrome outfit with statement accessories and ${shoes}.`;
        }
    }


    /* ========================================
       WEDDING
    ======================================== */

    else if (occasion === "wedding") {

        if (isWomen) {

            lookOne =
                `An elegant festive outfit in ${colors.split(",")[2]} with ${shoes}.`;

            lookTwo =
                `A polished dress or coordinated festive set with ${shoes}.`;

            lookThree =
                `A sophisticated traditional-inspired outfit with elegant accessories and ${shoes}.`;

        }
        else {

            lookOne =
                `A polished festive shirt or kurta with tailored trousers and ${shoes}.`;

            lookTwo =
                `A smart traditional-inspired outfit with a structured layer and ${shoes}.`;

            lookThree =
                `A refined monochrome festive outfit with minimal accessories and ${shoes}.`;
        }
    }


    /* ========================================
       TRAVEL / CASUAL
    ======================================== */

    else {

        if (isWomen) {

            lookOne =
                `A flattering casual top with straight-leg jeans or trousers and ${shoes}.`;

            lookTwo =
                `A relaxed midi dress with minimal accessories and ${shoes}.`;

            lookThree =
                `A comfortable co-ord set with a light layer and ${shoes}.`;

        }
        else if (isMen) {

            lookOne =
                `A clean fitted T-shirt with straight-leg jeans and ${shoes}.`;

            lookTwo =
                `A casual shirt with chinos, a lightweight layer and ${shoes}.`;

            lookThree =
                `A relaxed polo with well-fitted trousers and ${shoes}.`;

        }
        else {

            lookOne =
                `A clean fitted top with straight-leg jeans and ${shoes}.`;

            lookTwo =
                `A casual shirt with relaxed trousers, a lightweight layer and ${shoes}.`;

            lookThree =
                `A comfortable coordinated outfit with ${shoes}.`;
        }
    }


    /* ========================================
       COMFORT ADJUSTMENT
    ======================================== */

    let comfortAdvice = "";

    if (priority === "comfort") {

        comfortAdvice =
            " Prioritize relaxed fits, breathable fabrics and comfortable movement.";

    }
    else if (priority === "professional") {

        comfortAdvice =
            " Keep the silhouette clean, structured and polished.";

    }
    else if (priority === "party") {

        comfortAdvice =
            " Add one statement piece to make the outfit more expressive.";

    }
    else {

        comfortAdvice =
            " Balance style, comfort and practicality.";
    }


    /* ========================================
       UPDATE CARD TITLES
    ======================================== */

    const lookOneTitle =
        document.getElementById("lookOneTitle");

    const lookTwoTitle =
        document.getElementById("lookTwoTitle");

    const lookThreeTitle =
        document.getElementById("lookThreeTitle");


    const lookOneDescription =
        document.getElementById("lookOneDescription");

    const lookTwoDescription =
        document.getElementById("lookTwoDescription");

    const lookThreeDescription =
        document.getElementById("lookThreeDescription");


    if (lookOneTitle) {
        lookOneTitle.textContent = "Best Match";
    }

    if (lookTwoTitle) {
        lookTwoTitle.textContent = "Alternative Look";
    }

    if (lookThreeTitle) {
        lookThreeTitle.textContent = "Comfort Pick";
    }


    /* ========================================
       CARD DESCRIPTIONS
    ======================================== */

    if (lookOneDescription) {

        lookOneDescription.textContent =
            lookOne +
            " " +
            bodyAdvice +
            " " +
            heightAdvice +
            " " +
            weatherAdvice +
            " Recommended colors: " +
            colors +
            "." +
            comfortAdvice;
    }


    if (lookTwoDescription) {

        lookTwoDescription.textContent =
            lookTwo +
            " " +
            weatherAdvice +
            " Recommended colors: " +
            colors +
            "." +
            comfortAdvice;
    }


    if (lookThreeDescription) {

        lookThreeDescription.textContent =
            lookThree +
            " " +
            bodyAdvice +
            " " +
            weatherAdvice +
            " Recommended colors: " +
            colors +
            "." +
            comfortAdvice;   
    }
    /* ========================================
       TOP / BOTTOM / SHOES DETAILS
       ======================================== */

    const isFemale =
        gender === "female" ||
        gender === "feminine";

    let topOne = "";
    let bottomOne = "";
    let topTwo = "";
    let bottomTwo = "";
    let topThree = "";
    let bottomThree = "";

    /* ========================================
       WORK / PROFESSIONAL / OFFICE
       ======================================== */

    if (
        occasion === "professional" ||
        occasion === "work" ||
        occasion === "office"
    ) {

        if (isFemale) {
            topOne = "Fitted blouse with a structured blazer";
            bottomOne = "Tailored trousers";

            topTwo = "Polished midi dress with a structured blazer";
            bottomTwo = "Midi dress";

            topThree = "Smart shirt";
            bottomThree = "Straight-leg trousers";
        } else {
            topOne = "Well-fitted shirt with a structured blazer";
            bottomOne = "Tailored trousers";

            topTwo = "Smart polo or knit shirt";
            bottomTwo = "Tailored trousers";

            topThree = "Clean button-down shirt";
            bottomThree = "Chinos";
        }

    /* ========================================
       PARTY / DATE / NIGHT
       ======================================== */

    } else if (
        occasion === "party" ||
        occasion === "date" ||
        occasion === "night"
    ) {

        if (isFemale) {
            topOne = "Statement top";
            bottomOne = "Flattering trousers or skirt";

            topTwo = "Stylish fitted or flowing dress";
            bottomTwo = "Dress";

            topThree = "Chic co-ord top";
            bottomThree = "Matching co-ord bottom";
        } else {
            topOne = "Fitted shirt with a stylish jacket";
            bottomOne = "Dark trousers";

            topTwo = "Smart polo";
            bottomTwo = "Tailored trousers";

            topThree = "Monochrome shirt with a statement jacket";
            bottomThree = "Dark trousers";
        }

    /* ========================================
       WEDDING / FESTIVE
       ======================================== */

    } else if (
        occasion === "wedding" ||
        occasion === "festive"
    ) {

        if (isFemale) {
            topOne = "Elegant festive top";
            bottomOne = "Festive trousers or skirt";

            topTwo = "Polished festive dress";
            bottomTwo = "Festive dress";

            topThree = "Chic traditional-inspired top";
            bottomThree = "Festive bottom";
        } else {
            topOne = "Refined festive shirt or kurta";
            bottomOne = "Tailored trousers";

            topTwo = "Traditional-inspired top";
            bottomTwo = "Festive trousers";

            topThree = "Elegant festive shirt";
            bottomThree = "Well-fitted trousers";
        }

    /* ========================================
       CASUAL / COLLEGE / DEFAULT
       ======================================== */

    } else {

        if (isFemale) {
            topOne = "Clean fitted T-shirt";
            bottomOne = "Straight-leg jeans";

            topTwo = "Casual shirt";
            bottomTwo = "Chinos or relaxed trousers";

            topThree = "Relaxed polo or co-ord top";
            bottomThree = "Well-fitted trousers";
        } else {
            topOne = "Clean fitted T-shirt";
            bottomOne = "Straight-leg jeans";

            topTwo = "Casual shirt";
            bottomTwo = "Chinos";

            topThree = "Relaxed polo";
            bottomThree = "Well-fitted trousers";
        }
    }


    /* ========================================
       PUT THE DETAILS INTO THE RESULT CARDS
       ======================================== */

    const lookOneTopElement =
        document.getElementById("lookOneTop");

    const lookOneBottomElement =
        document.getElementById("lookOneBottom");

    const lookOneShoesElement =
        document.getElementById("lookOneShoes");


    const lookTwoTopElement =
        document.getElementById("lookTwoTop");

    const lookTwoBottomElement =
        document.getElementById("lookTwoBottom");

    const lookTwoShoesElement =
        document.getElementById("lookTwoShoes");


    const lookThreeTopElement =
        document.getElementById("lookThreeTop");

    const lookThreeBottomElement =
        document.getElementById("lookThreeBottom");

    const lookThreeShoesElement =
        document.getElementById("lookThreeShoes");


    if (lookOneTopElement) {
        lookOneTopElement.textContent = topOne;
    }

    if (lookOneBottomElement) {
        lookOneBottomElement.textContent = bottomOne;
    }

    if (lookOneShoesElement) {
        lookOneShoesElement.textContent = shoes;
    }


    if (lookTwoTopElement) {
        lookTwoTopElement.textContent = topTwo;
    }

    if (lookTwoBottomElement) {
        lookTwoBottomElement.textContent = bottomTwo;
    }

    if (lookTwoShoesElement) {
        lookTwoShoesElement.textContent = shoes;
    }


    if (lookThreeTopElement) {
        lookThreeTopElement.textContent = topThree;
    }

    if (lookThreeBottomElement) {
        lookThreeBottomElement.textContent = bottomThree;
    }

    if (lookThreeShoesElement) {
        lookThreeShoesElement.textContent = shoes;
    }



        /* ========================================
       RECOMMENDED COLOR PALETTE
       ======================================== */

    const colorPalette =
        document.getElementById("colorPalette");

    const colorDescription =
        document.getElementById("colorDescription");

    if (colorPalette) {

        let palette = [];

        if (skinTone === "fair") {
            palette = [
                "#1F3A5F",
                "#1B6B52",
                "#7A263A",
                "#D98C9A",
                "#343434"
            ];
        }
        else if (skinTone === "medium") {
            palette = [
                "#556B2F",
                "#1F3A5F",
                "#F2E6D5",
                "#7A263A",
                "#A66A3F"
            ];
        }
        else if (skinTone === "olive") {
            palette = [
                "#F2E6D5",
                "#B55239",
                "#1B5E45",
                "#1F3A5F",
                "#8A7355"
            ];
        }
        else if (skinTone === "deep") {
            palette = [
                "#2457A6",
                "#087F5B",
                "#F2E6D5",
                "#7A263A",
                "#6C3FA5"
            ];
        }
        else {
            palette = [
                "#1F3A5F",
                "#F2E6D5",
                "#343434",
                "#556B2F",
                "#8A7355"
            ];
        }

        colorPalette.innerHTML = "";

        palette.forEach(color => {

            const swatch =
                document.createElement("div");

            swatch.className = "color-swatch";

            swatch.style.backgroundColor = color;

            colorPalette.appendChild(swatch);
        });

        if (colorDescription) {
            colorDescription.textContent =
                "These colors are selected to complement your skin tone and overall style.";
        }
    }
        /* ========================================
       PROFILE SUMMARY
       ======================================== */

    const genderNames = {
        women: "Women's",
        men: "Men's",
        unisex: "Unisex",
        unspecified: "Not specified"
    };

    const priorityNames = {
        professional: "Professional",
        party: "Party",
        comfort: "Comfort",
        balanced: "Balanced"
    };

    const weatherNames = {
        hot: "Hot & Sunny",
        warm: "Warm",
        cool: "Cool",
        cold: "Cold",
        rainy: "Rainy"
    };

    document.getElementById("profileGender").textContent =
        genderNames[gender] || "Not specified";

    document.getElementById("profileOccasion").textContent =
        getOccasionName(occasion);

    document.getElementById("profileWeather").textContent =
        weatherNames[weather] || "Not specified";

    document.getElementById("profilePriority").textContent =
        priorityNames[priority] || "Not specified";
}


/* ========================================
   SELECT A LOOK
======================================== */

function selectLook(number) {

    const cards =
        document.querySelectorAll(".look-card");

    cards.forEach(card => {

        card.style.borderColor =
            "#eee4df";

    });


    const selected =
        cards[number - 1];


    if (selected) {

        selected.style.borderColor =
            "#b9654d";

        selected.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }
}


/* ========================================
   RESTART QUIZ
======================================== */

function restartQuiz() {

    document.getElementById("resultsPage")
        .classList.add("hidden");

    document.getElementById("homePage")
        .classList.add("hidden");

    document.getElementById("quizPage")
        .classList.remove("hidden");


    currentQuestion = 0;

    userAnswers = {};

    showQuestion();
}

