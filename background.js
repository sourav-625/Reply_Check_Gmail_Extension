chrome.runtime.onInstalled.addListener(() => {
  console.log("ReplyCheck Extension Installed.");
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "markReplyNeeded") {
    chrome.storage.sync.get(["replyNeededList"], (data) => {
      const list = data.replyNeededList || [];
      list.push({
        subject: request.subject,
        time: Date.now(),
        threadId: request.threadId
      });
      chrome.storage.sync.set({ replyNeededList: list });
      sendResponse({ success: true });
    });
  } else if (request.action === "dismissReplyRequest") {
    chrome.storage.sync.get(["replyNeededList"], (data) => {
      const updatedList = (data.replyNeededList || []).filter(
        (item) => item.threadId !== request.threadId
      );
      chrome.storage.sync.set({ replyNeededList: updatedList });
      sendResponse({ success: true });
    });
  }
  return true;
});