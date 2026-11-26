(function () {
  // ---- theme toggle -------------------------------------------------------
  var root = document.documentElement;
  var btn = document.querySelector(".theme-toggle");
  function current() {
    var t = root.getAttribute("data-theme");
    if (t) return t;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  if (btn) {
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  // ---- code block toolbar (language label + copy button) ------------------
  var blocks = document.querySelectorAll(".prose div.highlighter-rouge");
  blocks.forEach(function (block) {
    var match = block.className.match(/language-([\w+-]+)/);
    var lang = match ? match[1] : "code";
    if (lang === "plaintext") lang = "text";
    var bar = document.createElement("div");
    bar.className = "code-bar";
    bar.innerHTML = '<span><span class="dots"><i></i><i></i><i></i></span>' + lang + "</span>";
    var copy = document.createElement("button");
    copy.type = "button";
    copy.className = "copy-btn";
    copy.textContent = "copy";
    copy.addEventListener("click", function () {
      var code = block.querySelector("pre code") || block.querySelector("pre");
      var text = code ? code.innerText.replace(/\n$/, "") : "";
      var done = function () {
        copy.textContent = "copied!";
        copy.classList.add("copied");
        setTimeout(function () { copy.textContent = "copy"; copy.classList.remove("copied"); }, 1500);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {});
      }
    });
    bar.appendChild(copy);
    block.insertBefore(bar, block.firstChild);
  });
})();
