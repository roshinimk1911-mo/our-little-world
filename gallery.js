
const galleryImages = document.querySelectorAll(".gallery-card img");

const imageViewer = document.getElementById("imageViewer");
const expandedImage = document.getElementById("expandedImage");
const closeViewer = document.getElementById("closeViewer");

galleryImages.forEach(function(image) {

    image.addEventListener("click", function() {

        imageViewer.style.display = "flex";

        expandedImage.src = image.src;

    });

});

closeViewer.addEventListener("click", function() {

    imageViewer.style.display = "none";

});

imageViewer.addEventListener("click", function(event) {

    if (event.target === imageViewer) {
        imageViewer.style.display = "none";
    }

});
