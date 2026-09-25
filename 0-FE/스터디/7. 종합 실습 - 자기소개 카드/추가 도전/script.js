// 7-4
const message = document.querySelector("#message");
const cheerButton = document.querySelector("#cheer-button");
const introduction = message.textContent;

let showingCheer = false;

cheerButton.addEventListener("click", function () {
  if (showingCheer) {
    message.textContent = introduction;
  } else {
    message.textContent = "좋아요! 작은 코드부터 직접 바꾸어 봅시다. 🚀";
  }
  showingCheer = !showingCheer;
});
