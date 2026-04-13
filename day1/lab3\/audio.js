let currentAudio = null;
const timeRange = document.getElementById("timeRange"); 

function playSelected(audioId) {
  
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    currentAudio = document.getElementById(audioId);

  


    currentAudio.addEventListener("loadedmetadata", function () {
        timeRange.max = currentAudio.duration;
        timeRange.value = 0;
    });


    currentAudio.addEventListener("timeupdate", function () {
        timeRange.value = currentAudio.currentTime;
    });


    currentAudio.play();
}


timeRange.addEventListener("input", function () {
    if (currentAudio) {
        currentAudio.currentTime = timeRange.value;
    }
});

function pauseAudio() {
    if (currentAudio) currentAudio.pause();
}

function stopAudio() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        timeRange.value = 0;
    }
}