document.addEventListener("DOMContentLoaded", () => {
    const video = document.getElementById("wildlifeVideo");
    const videoWrapper = document.querySelector(".video-wrapper");
    const actionButton = document.getElementById("videoActionButton");

    actionButton.addEventListener("click", () => {
        // Check if the video wrapper is currently visible or hidden
        const isHidden = videoWrapper.classList.contains("hidden");

        if (!isHidden) {
            // 1. If visible: pause it, apply CSS structural hide class, and update button label
            video.pause();
            videoWrapper.classList.add("hidden");
            actionButton.textContent = "Play Video";
        } else {
            // 2. If already hidden: uncover container element, play video, and update button label
            videoWrapper.classList.remove("hidden");
            video.play();
            actionButton.textContent = "Hide Video";
        }
    });

    // Sync button state if user interacts with default unhidden browser video elements directly
    video.addEventListener("play", () => {
        if (videoWrapper.classList.contains("hidden")) {
            videoWrapper.classList.remove("hidden");
        }
        actionButton.textContent = "Hide Video";
    });
});