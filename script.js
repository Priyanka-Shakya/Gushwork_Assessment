

const leftBtn = document.querySelector(".left");
const rightBtn = document.querySelector(".right");
const mainImage = document.querySelector(".main-image img");

const images = [
    "assets/images/hero-banner.jpg",
    "assets/images/carousel-1.jpg",
    "assets/images/carousel-2.jpg",
    "assets/images/carousel-3.jpg"
];

let currentIndex = 0;

rightBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    mainImage.src = images[currentIndex];

});

leftBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    mainImage.src = images[currentIndex];

});



const applicationsTrack = document.querySelector(".applications-track");

const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

const applicationCards = document.querySelectorAll(".application-card");

let currentSlide = 0;

function getCardWidth() {

    const card = applicationCards[0];

    const cardWidth = card.offsetWidth;

    const trackStyles = window.getComputedStyle(applicationsTrack);

    const gap = parseInt(trackStyles.gap) || 28;

    return cardWidth + gap;

}

function updateApplicationsSlider() {

    const moveDistance = currentSlide * getCardWidth();

    applicationsTrack.style.transform =
        `translateX(-${moveDistance}px)`;

}

nextBtn.addEventListener("click", () => {

    const sliderWidth =
        document.querySelector(".applications-slider").offsetWidth;

    const visibleCards =
        Math.floor(sliderWidth / getCardWidth());

    const maxSlide =
        applicationCards.length - visibleCards;

    if (currentSlide < maxSlide) {

        currentSlide++;

        updateApplicationsSlider();

    }

});

prevBtn.addEventListener("click", () => {

    if (currentSlide > 0) {

        currentSlide--;

        updateApplicationsSlider();

    }

});

window.addEventListener("resize", () => {

    updateApplicationsSlider();

});




const processData = {

    raw: {

        title:
            "High-Grade Raw Material Selection",

        description:
            "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",

        features: [

            "PE100 grade material",

            "Optimal molecular weight distribution"

        ],

        image:
            "/assets/images/homeImage.png"

    },

    extrusion: {

        title:
            "Precision Extrusion Technology",

        description:
            "Advanced extrusion systems ensure uniform melt flow and consistent pipe dimensions throughout the production cycle.",

        features: [

            "Uniform melt pressure",

            "High-speed extrusion line"

        ],

        image:
            "/assets/images/homeImage.png"

    },

    cooling: {

        title:
            "Controlled Cooling System",

        description:
            "Efficient cooling tanks maintain structural stability and prevent deformation during production.",

        features: [

            "Rapid cooling process",

            "Dimensional consistency"

        ],

        image:
            "/assets/images/homeImage.png"

    },

    sizing: {

        title:
            "Accurate Pipe Sizing",

        description:
            "Vacuum sizing technology guarantees exact outer diameter and smooth surface finish.",

        features: [

            "Perfect roundness",

            "Smooth surface quality"

        ],

        image:
            "/assets/images/homeImage.png"

    },

    quality: {

        title:
            "Strict Quality Inspection",

        description:
            "Each pipe undergoes rigorous testing to ensure compliance with international standards.",

        features: [

            "Pressure testing",

            "Dimensional inspection"

        ],

        image:
            "/assets/images/homeImage.png"

    },

    marking: {

        title:
            "Automated Pipe Marking",

        description:
            "High-speed marking systems print essential product information clearly and accurately.",

        features: [

            "Clear identification",

            "Durable ink technology"

        ],

        image:
            "/assets/images/homeImage.png"

    },

    cutting: {

        title:
            "Precision Pipe Cutting",

        description:
            "Automated cutting systems deliver exact pipe lengths with smooth edge finishing.",

        features: [

            "Accurate length control",

            "Smooth edge cutting"

        ],

        image:
            "/assets/images/homeImage.png"

    },

    packaging: {

        title:
            "Secure Packaging Process",

        description:
            "Finished pipes are bundled and packaged carefully to ensure safe transportation.",

        features: [

            "Protective wrapping",

            "Safe loading system"

        ],

        image:
            "/assets/images/homeImage.png"

    }

};

const processTabs =
    document.querySelectorAll(".process-tab");

const processTitle =
    document.getElementById("processTitle");

const processDescription =
    document.getElementById("processDescription");

const processFeatures =
    document.getElementById("processFeatures");

const processImage =
    document.getElementById("processImage");

function updateProcessContent(tabKey) {

    const data = processData[tabKey];

    processTitle.textContent =
        data.title;

    processDescription.textContent =
        data.description;

    processImage.src =
        data.image;

    processFeatures.innerHTML = "";

    data.features.forEach((feature) => {

        const li =
            document.createElement("li");

        li.textContent = feature;

        processFeatures.appendChild(li);

    });

}

processTabs.forEach((tab, index) => {

    tab.addEventListener("click", () => {

        processTabs.forEach((item) => {

            item.classList.remove("active");

        });

        tab.classList.add("active");

        currentProcessIndex = index;

        updateProcessContent(tab.dataset.tab);

    });

});

const processKeys =
    Object.keys(processData);

let currentProcessIndex = 0;

const processPrevBtn =
    document.querySelector(".process-prev");

const processNextBtn =
    document.querySelector(".process-next");

function changeProcessSlide(index) {

    currentProcessIndex = index;

    if (currentProcessIndex < 0) {

        currentProcessIndex =
            processKeys.length - 1;

    }

    if (currentProcessIndex >= processKeys.length) {

        currentProcessIndex = 0;

    }

    processTabs.forEach((tab) => {

        tab.classList.remove("active");

    });

    processTabs[currentProcessIndex]
        .classList.add("active");

    updateProcessContent(
        processKeys[currentProcessIndex]
    );

}

processPrevBtn.addEventListener("click", () => {

    changeProcessSlide(
        currentProcessIndex - 1
    );

});

processNextBtn.addEventListener("click", () => {

    changeProcessSlide(
        currentProcessIndex + 1
    );

});







const testimonialTrack =
    document.querySelector(".testimonial-track");

const testimonialCards =
    document.querySelectorAll(".testimonial-card");

/* Duplicate Cards For Infinite Loop */

testimonialCards.forEach((card) => {

    const clone = card.cloneNode(true);

    testimonialTrack.appendChild(clone);

});





const pipingCards =
    document.querySelectorAll(".piping-card");

pipingCards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.boxShadow =
            "0 15px 40px rgba(0, 0, 0, 0.08)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.boxShadow =
            "none";

    });

});



