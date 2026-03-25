function addTask() {
      const input = document.getElementById("taskInput");
      const taskText = input.value.trim();

      if (taskText === "") {
        alert("Please enter a task!");
        return;
      }

      const li = document.createElement("li");
      li.innerHTML = `
        <span>${taskText}</span>
        <div class="actions">
          <button class="complete" onclick="toggleComplete(this)">✔</button>
          <button class="delete" onclick="deleteTask(this)">✖</button>
        </div>
      `;

      document.getElementById("taskList").appendChild(li);
      input.value = "";
    }

    function deleteTask(btn) {
      btn.parentElement.parentElement.remove();
    }

    function toggleComplete(btn) {
      const li = btn.parentElement.parentElement;
      li.classList.toggle("completed");
    }

    document.getElementById("taskInput").addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        addTask();
      }
    });