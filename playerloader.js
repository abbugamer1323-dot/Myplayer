document.addEventListener("DOMContentLoaded", function () {
  var container = document.getElementById("customPlayer");

  // WordPress field se embed code nikalna
  var embedField = document.querySelector(".player-iframe-code"); 
  var embedCode = embedField ? embedField.innerText.trim() : "";

  if (embedCode !== "") {
    // Agar embed code mila (YouTube / Vimeo / iframe etc.)
    container.innerHTML = embedCode;
  } else {
    // Agar field empty hai to default player load hoga
    container.innerHTML = `
      <iframe src="https://vidsrc.xyz/embed/movie/tt1260351"
        width="100%" height="500" frameborder="0" allowfullscreen>
      </iframe>
    `;
  }
});
