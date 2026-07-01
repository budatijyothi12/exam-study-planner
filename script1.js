document.getElementById("studyForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const examName = document.getElementById("examName").value;
  const examDate = document.getElementById("examDate").value;
  const topics = document.getElementById("topics").value.split(",").map(t => t.trim());
  const subtopics = document.getElementById("subtopics").value.split(",").map(t => t.trim());
  const topicHours = +document.getElementById("topicHours").value;
  const topicMinutes = +document.getElementById("topicMinutes").value || 0;
  const subtopicHours = +document.getElementById("subtopicHours").value;
  const subtopicMinutes = +document.getElementById("subtopicMinutes").value || 0;

  const plan = {
    id: Date.now(),
    examName,
    examDate,
    topics,
    subtopics,
    topicTime: { hours: topicHours, minutes: topicMinutes },
    subtopicTime: { hours: subtopicHours, minutes: subtopicMinutes }
  };

  let plans = JSON.parse(localStorage.getItem("studyPlans")) || [];
  plans.push(plan);
  localStorage.setItem("studyPlans", JSON.stringify(plans));

  generateFlowchart(plan);
  document.getElementById("studyForm").reset();
});

document.getElementById("showPlansBtn").addEventListener("click", function () {
  const plans = JSON.parse(localStorage.getItem("studyPlans")) || [];
  document.getElementById("plansContainer").innerHTML = "";
  plans.forEach(generateFlowchart);
});

function generateFlowchart(plan) {
  const container = document.getElementById("plansContainer");
  const div = document.createElement("div");
  div.classList.add("plan");

  const daysLeft = Math.ceil((new Date(plan.examDate) - new Date()) / (1000 * 60 * 60 * 24));

  let html = `<h3>${plan.examName} - ${plan.examDate} (${daysLeft} days left)</h3>`;
  html += `<div class="flowchart">`;

  plan.topics.forEach((topic, index) => {
    html += `
      <div class="node">
        <strong>${topic}</strong> - ${plan.topicTime.hours}h ${plan.topicTime.minutes}m
        ${plan.subtopics[index] ? `
          <div class="sub-node">
            ${plan.subtopics[index]} - ${plan.subtopicTime.hours}h ${plan.subtopicTime.minutes}m
          </div>` : ""}
      </div>
    `;
  });

  html += `</div>`;
  html += `<button onclick="deletePlan(${plan.id})">🗑️ Delete</button>`;

  div.innerHTML = html;
  container.appendChild(div);
}

function deletePlan(id) {
  let plans = JSON.parse(localStorage.getItem("studyPlans")) || [];
  plans = plans.filter(plan => plan.id !== id);
  localStorage.setItem("studyPlans", JSON.stringify(plans));

  document.getElementById("plansContainer").innerHTML = "";
  plans.forEach(generateFlowchart);
  alert("Plan deleted successfully.");
}
