
// ==================================
// TITU RIDE - JAVASCRIPT
// ==================================


// THREE DOT MENU

const menuBtn = document.getElementById("menuBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

if (menuBtn && dropdownMenu) {
    menuBtn.addEventListener("click", function () {
        dropdownMenu.classList.toggle("show");
    });

    document.addEventListener("click", function (event) {
        if (
            !menuBtn.contains(event.target) &&
            !dropdownMenu.contains(event.target)
        ) {
            dropdownMenu.classList.remove("show");
        }
    });
}


// BUS SEARCH

const busSearch = document.getElementById("busSearch");
const busCards = document.querySelectorAll(".bus-card");
const noResults = document.getElementById("noResults");
const clearSearch = document.getElementById("clearSearch");

if (busSearch) {
    busSearch.addEventListener("input", function () {
        const searchText = busSearch.value.toLowerCase().trim();
        let visibleCount = 0;

        busCards.forEach(function (card) {
            const searchData =
                (card.innerText + " " + card.dataset.search).toLowerCase();

            const matched = searchData.includes(searchText);

            card.style.display = matched ? "" : "none";

            if (matched) {
                visibleCount++;
            }
        });

        if (noResults) {
            noResults.style.display =
                visibleCount === 0 ? "block" : "none";
        }
    });
}


// CLEAR SEARCH

if (clearSearch && busSearch) {
    clearSearch.addEventListener("click", function () {
        busSearch.value = "";
        busSearch.dispatchEvent(new Event("input"));
        busSearch.focus();
    });
}


// BANGLA / ENGLISH TOGGLE

const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "en";

const translations = {
    en: {
        home: "Home",
        routes: "Bus Routes",
        notice: "Notice",
        about: "About",
        heroTag: "GOVERNMENT TITUMIR COLLEGE",
        heroTitle: "Your Campus Journey,",
        heroSubtitle: "Made Easier.",
        heroDescription: "Find college bus routes, transport schedules and important information in one place.",
        explore: "Explore Buses",
        busHeading: "College Bus Routes",
        busDescription: "Explore all 9 college buses.",
        searchPlaceholder: "Search bus name or destination...",
        details: "View Details",
        noticeHeading: "Transport Notice",
        aboutHeading: "About Titu Ride"
    },

    bn: {
        home: "হোম",
        routes: "বাসের রুট",
        notice: "নোটিশ",
        about: "পরিচিতি",
        heroTag: "সরকারি তিতুমীর কলেজ",
        heroTitle: "আপনার ক্যাম্পাস যাত্রা,",
        heroSubtitle: "এখন আরও সহজ।",
        heroDescription: "কলেজের বাসের রুট, সময়সূচি ও পরিবহন সংক্রান্ত তথ্য খুঁজুন এক জায়গায়।",
        explore: "বাসের রুট দেখুন",
        busHeading: "কলেজ বাসের রুট",
        busDescription: "কলেজের ৯টি বাসের তথ্য দেখুন।",
        searchPlaceholder: "বাসের নাম বা গন্তব্য লিখুন...",
        details: "বিস্তারিত দেখুন",
        noticeHeading: "পরিবহন নোটিশ",
        aboutHeading: "Titu Ride সম্পর্কে"
    }
};


function changeLanguage(language) {
    currentLanguage = language;

    const t = translations[language];

    const navLinks = document.querySelectorAll(".desktop-nav a");

    if (navLinks.length >= 4) {
        navLinks[0].textContent = t.home;
        navLinks[1].textContent = t.routes;
        navLinks[2].textContent = t.notice;
        navLinks[3].textContent = t.about;
    }

    const dropdownLinks = document.querySelectorAll(".dropdown-menu a");

    if (dropdownLinks.length >= 4) {
        dropdownLinks[0].textContent = t.home;
        dropdownLinks[1].textContent =
            language === "bn" ? "সব বাস" : "All Buses";
        dropdownLinks[2].textContent =
            language === "bn" ? "পরিবহন নোটিশ" : "Transport Notice";
        dropdownLinks[3].textContent =
            language === "bn" ? "Titu Ride সম্পর্কে" : "About Titu Ride";
    }

    const heroTag = document.querySelector(".hero-tag");
    const heroTitle = document.querySelector(".hero h1");
    const heroDescription = document.querySelector(".hero-content > p");
    const exploreBtn = document.querySelector(".primary-btn");
    const busHeading = document.querySelector(".section-heading h2");
    const busDescription = document.querySelector(".section-heading p");
    const noticeHeading = document.querySelector(".notice-content h3");
    const aboutHeading = document.querySelector(".about-content h2");

    if (heroTag) {
        heroTag.innerHTML =
            '<i class="fas fa-graduation-cap"></i> ' + t.heroTag;
    }

    if (heroTitle) {
        heroTitle.innerHTML =
            t.heroTitle + "<br><span>" + t.heroSubtitle + "</span>";
    }

    if (heroDescription) {
        heroDescription.textContent = t.heroDescription;
    }

    if (exploreBtn) {
        exploreBtn.innerHTML =
            t.explore + ' <i class="fas fa-arrow-right"></i>';
    }

    if (busHeading) busHeading.textContent = t.busHeading;
    if (busDescription) busDescription.textContent = t.busDescription;

    if (busSearch) {
        busSearch.placeholder = t.searchPlaceholder;
    }

    if (noticeHeading) noticeHeading.textContent = t.noticeHeading;
    if (aboutHeading) aboutHeading.textContent = t.aboutHeading;

    document.querySelectorAll(".details-btn").forEach(function (button) {
        button.innerHTML =
            t.details + ' <i class="fas fa-arrow-right"></i>';
    });

    if (languageBtn) {
        languageBtn.textContent =
            language === "en" ? "বাংলা" : "English";
    }

    document.documentElement.lang = language;
}


if (languageBtn) {
    languageBtn.addEventListener("click", function () {
        changeLanguage(currentLanguage === "en" ? "bn" : "en");
    });
}

