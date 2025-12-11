let btn = document.querySelector("button");
let h2 = document.querySelector("h2");
let inner = document.querySelector(".inner");
let grow = 0;

btn.addEventListener("click", function () {
    function animate() {
        if (grow >= 100) {
            btn.innerHTML = "Downloaded";
            btn.style.backgroundColor = "green";
            inner.style.backgroundColor = "green";
            btn.disabled = true;
            btn.style.cursor = "not-allowed";
            btn.style.opacity = "0.6";
            return;
        }

        grow++;
        h2.innerHTML = `${grow}%`;
        inner.style.width = `${grow}%`;
        btn.innerHTML = "Downloading...";

        requestAnimationFrame(animate); 
    }

    animate();
});
