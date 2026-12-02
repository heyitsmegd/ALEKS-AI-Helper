const status = document.getElementById("status");

document.getElementById("capture").onclick = async () => {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => window.getSelection()?.toString() || ""
    });

    const question = results[0].result.trim();

    if (!question) {
      status.textContent = "Select a question first.";
      return;
    }

    await chrome.storage.local.set({
      aleksQuestion: question
    });

    status.textContent = "Question captured!";
  } catch (error) {
    status.textContent = error.message;
  }
};

document.getElementById("screenshot").onclick = async () => {
  try {
    const [tab] = await chrome.tabs.query({
      active: true,
      currentWindow: true
    });

    const screenshot = await chrome.tabs.captureVisibleTab(
      tab.windowId,
      { format: "jpeg", quality: 75 }
    );

    await chrome.storage.local.set({
      aleksScreenshot: screenshot
    });

    status.textContent = "Screenshot captured!";
  } catch (error) {
    status.textContent = error.message;
  }
};

document.getElementById("openPanel").onclick = async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  await chrome.sidePanel.open({
    windowId: tab.windowId
  });

  window.close();
};
