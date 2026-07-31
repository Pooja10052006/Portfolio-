// Animate skill bars
document.addEventListener("DOMContentLoaded", function(){
    const bars = document.querySelectorAll(".bar");
    bars.forEach(bar => {
        let width = bar.style.width;
        bar.style.width = "0"; // start at 0
        setTimeout(() => {
            bar.style.width = width; // animate to original width
        }, 300);
    });
});

