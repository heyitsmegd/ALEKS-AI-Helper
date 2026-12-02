const questionBox = document.getElementById("question");
const status = document.getElementById("status");

document.getElementById("load").onclick = async () => {
  const data = await chrome.storage.local.get("aleksQuestion");

  questionBox.value = data.aleksQuestion || "";

  status.textContent = questionBox.value
    ? "Question loaded!"
    : "No question captured.";
};

document.getElementById("send").onclick = async () => {
  const question = questionBox.value.trim();

  if (!question) {
    status.textContent = "Enter a question first.";
    return;
  }

  const prompt = `Help me understand and solve this ALEKS math problem.

Explain the mathematical reasoning step by step.
Show the formulas and calculations.
Check that the final result is mathematically correct.

Question:
${question}`;

  await chrome.tabs.create({
    url: "https://chatgpt.com/?q=" + encodeURIComponent(prompt)
  });

  status.textContent = "Opening ChatGPT...";
};
