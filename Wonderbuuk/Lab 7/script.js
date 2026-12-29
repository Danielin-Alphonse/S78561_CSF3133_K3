// 4. Automatic Slideshow Logic
let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to next slide index
    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Reset active dots
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }

    // Display current slide and activate corresponding dot
    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active-dot";

    // Change slide every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow automatically when page loads
showSlides();


// 6. Progress Bar Animation Logic
let isAnimating = false;

function animateProgress() {
    if (isAnimating) return;
    isAnimating = true;

    let bars = document.querySelectorAll(".progress-fill");
    bars.forEach(function (bar) {
        let target = parseInt(bar.getAttribute("data-target"));
        let width = 0;
        bar.style.width = "0%";
        bar.innerText = "0%";

        let interval = setInterval(function () {
            if (width >= target) {
                clearInterval(interval);
                isAnimating = false;
            } else {
                width++;
                bar.style.width = width + "%";
                bar.innerText = width + "%";
            }
        }, 18);
    });
}


// 7. Collapsible Section Logic
let collapsibles = document.getElementsByClassName("collapsible");

for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function () {
        this.classList.toggle("active-collapsible");
        let content = this.nextElementSibling;

        if (content.style.maxHeight) {
            content.style.maxHeight = null; // Collapse
        } else {
            content.style.maxHeight = content.scrollHeight + "px"; // Expand
        }
    });
}


// 2. Form Submission Feedback
function handleFormSubmit(event) {
    event.preventDefault(); // Prevent page reload
    let email = document.getElementById("email").value;
    let msg = document.getElementById("formMessage");
    msg.innerText = "Welcome back, " + email + "!";
    return false;
}