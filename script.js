const submitBtn = document.getElementById("submit");
const subjectInput = document.getElementById("subject");
const questionInput = document.getElementById("question");
const questionList = document.getElementById("question-list");
const searchInput = document.getElementById("search");
const newFormBtn = document.getElementById("new-question-btn");
const questionFormContainer = document.getElementById("question-form-container");

let discussions = JSON.parse(localStorage.getItem("discussions")) || [];

function renderDiscussions() {
  questionList.innerHTML = "";

  const searchQuery = searchInput.value.toLowerCase();
  const filtered = discussions.filter(d =>
    d.subject.toLowerCase().includes(searchQuery) ||
    d.question.toLowerCase().includes(searchQuery)
  );

  filtered.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item.subject;
    li.onclick = () => openDiscussion(index);
    questionList.appendChild(li);
  });
}

function openDiscussion(index) {
  const item = discussions[index];
  questionFormContainer.innerHTML = `
    <h2>${item.subject}</h2>
    <p>${item.question}</p>
    <h3>Responses</h3>
    <ul id="responses-${index}">
      ${(item.responses || []).map(r => `<li>${r}</li>`).join("")}
    </ul>
    <textarea id="response" rows="3" placeholder="Your response..."></textarea>
    <button onclick="submitResponse(${index})">Submit Response</button>
    <button onclick="resolveDiscussion(${index})">Resolve</button>
  `;
}

function submitResponse(index) {
  const textarea = document.getElementById("response");
  const response = textarea.value.trim();
  if (!response) return;

  discussions[index].responses = discussions[index].responses || [];
  discussions[index].responses.push(response);
  localStorage.setItem("discussions", JSON.stringify(discussions));
  openDiscussion(index);
}

function resolveDiscussion(index) {
  discussions.splice(index, 1);
  localStorage.setItem("discussions", JSON.stringify(discussions));
  location.reload();
}

submitBtn.addEventListener("click", () => {
  const subject = subjectInput.value.trim();
  const question = questionInput.value.trim();
  if (!subject || !question) return alert("Both fields are required!");

  discussions.push({ subject, question, responses: [] });
  localStorage.setItem("discussions", JSON.stringify(discussions));
  subjectInput.value = "";
  questionInput.value = "";
  renderDiscussions();
});

searchInput.addEventListener("input", renderDiscussions);

newFormBtn.addEventListener("click", () => {
  location.reload(); // Reload to bring back the form
});

renderDiscussions();
