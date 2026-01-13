const container = document.querySelector(".container");
const blog = document.querySelector(".blog");

let id = null;
const post_url = "http://127.0.0.1:9000/blog/post";
fetch(post_url, {
  method: "GET",
  credentials: "include",
})
  .then((response) => {
    if (!response.ok) {
      return response.json().then((err) => {
        throw new Error(err.detail || "Network response was not ok");
      });
    }
    return response.json();
  })
  .then((data) => {
    for (let i = 0; i < data.length; i++) {
      const divHTML = `
      <div class="blog" data-user-id=${data[i]["id"]}>${data[i]["title"]}</div>`;
      // const div = document.createElement("div");
      // div.classList.add("blog");

      // div.innerHTML = data[i]["title"];
      // id = data[i]["id"];
      // container.appendChild(div);
      container.insertAdjacentHTML("beforeend", divHTML);
    }
    // data.forEach((d, index) => {
    //   console.log(`Fruit at index ${index}: ${d["content"]}`);
    // });
    console.log(data);
  })
  .catch((error) => {
    errors.classList.remove("error_hide");
    main.classList.add("opacity");

    error_p.innerHTML = error.message;
    setTimeout(() => {
      errors.classList.add("error_hide");
      main.classList.remove("opacity");

      // error_p.innerHTML = error.message;
    }, 5000);
    console.error("Error:", error.message);
  });
container.addEventListener("click", (e) => {
  // const a = e.target.classList.contains("blog");
  const a = e.target.closest(".blog");
  const id = a.dataset.userId;
  // console.log(id)
  localStorage.setItem("id", JSON.stringify(id));
  setTimeout(() => {
    window.location.href = "/html/content.html";
  }, 500);
});
