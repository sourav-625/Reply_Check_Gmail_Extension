function addMarkReplyNeededButton() {
  const sendButton = document.querySelector('div[aria-label="Send ‪(Ctrl-Enter)‬"]');
  if (!sendButton || document.getElementById("replyNeededToggle")) return;

  const toggle = document.createElement("input");
  toggle.type = "checkbox";
  toggle.id = "replyNeededToggle";
  toggle.style.marginRight = "8px";

  const label = document.createElement("label");
  label.innerText = "Mark Reply Needed";
  label.style.fontSize = "12px";
  label.style.marginRight = "10px";
  label.style.cursor = "pointer";

  const container = document.createElement("div");
  container.appendChild(toggle);
  container.appendChild(label);
  container.style.display = "inline-flex";
  container.style.alignItems = "center";

  sendButton.parentElement.insertBefore(container, sendButton);

  sendButton.addEventListener("click", () => {
    if (toggle.checked) {
      chrome.runtime.sendMessage({
        action: "markReplyNeeded",
        subject: document.title,
        threadId: window.location.href
      });
    }
  });
}

setInterval(addMarkReplyNeededButton, 2000);