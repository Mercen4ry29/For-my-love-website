let player;
let playerReady = false;
let startMusicWhenReady = false;

function onYouTubeIframeAPIReady() {
    const container = document.getElementById("youtubePlayer");

    if (!container) return;

    player = new YT.Player("youtubePlayer", {
        width: "320",
        height: "180",
        videoId: "VhCnE53i1jc",

        playerVars: {
            autoplay: 0,
            controls: 1,
            playsinline: 1,
            rel: 0
        },

        events: {
            onReady: function () {
                playerReady = true;

                if (startMusicWhenReady) {
                    player.playVideo();
                    startMusicWhenReady = false;
                }
            },

            onStateChange: function (event) {
                const button = document.getElementById("playButton");

                if (!button) return;

                if (event.data === YT.PlayerState.PLAYING) {
                    button.textContent = "PAUSE MUSIC ♫";
                } else {
                    button.textContent = "PLAY MUSIC ♫";
                }
            },

            onError: function (event) {
                console.error("YouTube player error:", event.data);

                const button = document.getElementById("playButton");

                if (button) {
                    button.textContent = "MUSIC UNAVAILABLE";
                }
            }
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {

    const enterButton = document.getElementById("enterButton");
    const welcomeScreen = document.getElementById("welcomeScreen");
    const playButton = document.getElementById("playButton");

    if (enterButton && welcomeScreen) {
        enterButton.addEventListener("click", function () {

            welcomeScreen.classList.add("hidden");

            if (playerReady) {
                player.playVideo();
            } else {
                startMusicWhenReady = true;
            }

        });
    }

    if (playButton) {
        playButton.addEventListener("click", function () {

            if (!playerReady) {
                playButton.textContent = "LOADING...";
                return;
            }

            if (player.getPlayerState() === YT.PlayerState.PLAYING) {
                player.pauseVideo();
            } else {
                player.playVideo();
            }

        });
    }

});