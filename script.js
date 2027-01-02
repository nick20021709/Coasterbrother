const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Menü öffnen" : "Menü schließen");

    navigation.hidden = isOpen;
});

navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.hidden = true;
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Menü öffnen");
    });
});


// 03 – LIVE-REICHWEITE

async function loadReach() {
    try {
        const response = await fetch(
            "https://raw.githubusercontent.com/nick20021709/Coasterbrother/main/reichweite.json?t=" + Date.now(),
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("Reichweite nicht verfügbar");
        }

        const data = await response.json();

        function animateNumber(id, target) {
            const element = document.getElementById(id);

            if (!element || !Number.isFinite(target)) return;

            const format = new Intl.NumberFormat("de-DE");

            const observer = new IntersectionObserver(entries => {
                if (!entries[0].isIntersecting) return;

                observer.disconnect();

                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                    element.textContent = format.format(target);
                    return;
                }

                const duration = 1800;
                const start = performance.now();

                function update(now) {
                    const progress = Math.min(
                        (now - start) / duration, 1
                    );

                    const eased = 1 - Math.pow(1 - progress, 3);

                    element.textContent = format.format(
                        Math.floor(target * eased)
                    );

                    if (progress < 1) {
                        requestAnimationFrame(update);
                    }
                }

                requestAnimationFrame(update);

            }, { threshold: 0.2 });

            observer.observe(element);
        }

        animateNumber(
            "youtube-followers",
            data.youtube.followers
        );

        animateNumber(
            "total-views",
            data.youtube.views
        );

        const viewsLabel = document.querySelector(
            ".reach-views .reach-label"
        );

        if (viewsLabel) {
            viewsLabel.textContent = "Videoaufrufe · YouTube";
        }

    } catch (error) {
        console.error("Live-Reichweite:", error);
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadReach);
} else {
    loadReach();
}
/* YouTube-Videoproduktionen */

document.querySelectorAll(".video-preview").forEach(button => {

    button.addEventListener("click", () => {

        const consent = window.confirm(
            "Beim Abspielen dieses Videos wird eine Verbindung " +
            "zu YouTube hergestellt. Dabei können personenbezogene " +
            "Daten an Google übermittelt werden. Möchtest du " +
            "das Video laden?"
        );

        if (!consent) return;

        const videoId = button.dataset.video;

        const iframe = document.createElement("iframe");

        iframe.src =
            "https://www.youtube-nocookie.com/embed/" +
            videoId + "?autoplay=1&playsinline=1";

        iframe.title = button.getAttribute("aria-label");

        iframe.allow =
            "accelerometer; autoplay; clipboard-write; " +
            "encrypted-media; gyroscope; picture-in-picture; web-share";

        iframe.allowFullscreen = true;

        button.replaceWith(iframe);

    });

});
