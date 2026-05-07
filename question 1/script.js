let btn = document.getElementById("likeBtn");

let liked = false;

btn.addEventListener("click", function () {
  if (liked) {
    btn.innerText = "🤍";
    liked = false;
  } else {
    btn.innerText = "❤️";
    liked = true;
  }
});