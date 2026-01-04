

document.addEventListener("DOMContentLoaded", () => {

    const tasks = [
        {
            id: 1,
            title: "Technical Project Management",
            assets: [
                {
                    name: "Introduction",
                    type: "article",
                    description: "Explore the world of management through practical examples and concepts."
                },
                {
                    name: "Project Video",
                    type: "video",
                    url: "assets/sample.mp4"
                }
            ]
        }
    ];

    const taskList = document.getElementById("taskList");
    const taskTitle = document.getElementById("taskTitle");
    const assetContainer = document.getElementById("assetContainer");

    tasks.forEach((task, i) => {
        const li = document.createElement("li");
        li.textContent = task.title;
        if (i === 0) li.classList.add("active");

        li.onclick = () => {
            document.querySelectorAll(".journey-board li")
                .forEach(x => x.classList.remove("active"));
            li.classList.add("active");
            loadTask(task);
        };

        taskList.appendChild(li);
    });

    function loadTask(task) {
        taskTitle.textContent = task.title;
        assetContainer.innerHTML = "";

        task.assets.forEach(asset => {
            const card = document.createElement("div");
            card.className = "asset";

            let content = asset.type === "video"
                ? `<video controls><source src="${asset.url}"></video>`
                : `<p>${asset.description}</p>`;

            card.innerHTML = `
                <div class="asset-header">
                    <strong>${asset.name}</strong>
                    <span class="arrow">▼</span>
                </div>
                <div class="asset-description">${content}</div>
            `;

            card.querySelector(".asset-header").onclick = () => {
                card.classList.toggle("open");
            };

            assetContainer.appendChild(card);
        });
    }

    loadTask(tasks[0]);
});
