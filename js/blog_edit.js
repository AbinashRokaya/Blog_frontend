const container = document.querySelector(".container");
const blog = document.querySelector(".blog");

function add(blog) {
  const mulHTML = `
  <div class="mul_box">
          <div class="blog">${blog["title"]}</div>
          <div class="box" id="box">
            <button class="edit"   value=${blog["id"]} >Edit</button>
          </div>
          <div class="box" id="box">
            <button class="delete"  value=${blog["id"]}>delete</button>
          </div>
        </div>
  
  `;
  container.insertAdjacentHTML("beforeend", mulHTML);
}
// const delete_url = `http://127.0.0.1:9000/blog/post/${id}`;
const post_url = "http://127.0.0.1:9000/blog/edit";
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
      // const div = document.createElement("div");
      // div.classList.add("blog");

      // div.innerHTML = data[i]["content"];
      // container.appendChild(div);
      add(data[i]);
    }
    // data.forEach((d, index) => {
    //   console.log(`Fruit at index ${index}: ${d["content"]}`);
    // });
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

const mul_box = document.querySelector(".mul_box");
// console.log(edit.innerText);

container.addEventListener("click", (e) => {
  // e.preventDefault();
  if (e.target.classList.contains("edit")) {
    localStorage.setItem("edit_value", JSON.stringify(e.target.value));
    // console.log("abinasdh");

    // console.log("Edit clicked:", e.target.value);
    window.location.href = "/html/about.html";
  }

  if (e.target.classList.contains("delete")) {
    let id = e.target.value;
    const delete_url = `http://127.0.0.1:9000/blog/post/${id}`;

    fetch(delete_url, {
      method: "DELETE",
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
        // console.log(data);
        // console.log(data);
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
  }
});
