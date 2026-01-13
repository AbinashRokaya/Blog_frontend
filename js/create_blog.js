const p = document.querySelector("p");
const container = document.querySelector(".container");
const blog = document.querySelector(".blog");
const btn = document.querySelector(".btn");
const div1 = document.querySelector(".div");
const box = document.querySelector("#box");
const prev = document.querySelector(".prev");
const submit = document.querySelector("submit");
const textarea = document.querySelector("#my-editor");
const edit_value = JSON.parse(localStorage.getItem("edit_value"));
const get_url = `http://127.0.0.1:9000/blog/edit/show/${edit_value}`;

// fetch(get_url, {
//   method: "GET",
//   credentials: "include",
// })
//   .then((response) => {
//     if (!response.ok) {
//       return response.json().then((err) => {
//         throw new Error(err.detail || "Network response was not ok");
//       });
//     }
//     return response.json();
//   })
//   .then((data) => {
//     console.log(data);
//     blog.innerHTML = data["content"];
//     textarea.innerHTML = data["content"];
//   })
//   .catch((error) => {
//     console.error("Error:", error.message);
//   });

const userData = JSON.parse(localStorage.getItem("userData"));

if (userData) {
  console.log("Stored user:", userData);
}
if (userData.user_detail.role == "user") {
  box.remove();
}
console.log(userData.user_detail.role);
let click = 0;
btn.addEventListener("click", (e) => {
  e.preventDefault();
  if (click == 0) {
    div1.classList.remove("hide_text_editor");
    click = click + 1;
  } else {
    div1.classList.add("hide_text_editor");
    click = click - 1;
  }
});
document.getElementById("blogForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // 🔥 sync TinyMCE → textarea
  tinymce.triggerSave();
  //   console.log(e.target);
  const content = document.getElementById("my-editor").value;
  const title = document.getElementById("title").value;
  const category = document.getElementById("cat").value;
  //   console.log("title", title);
  const action = e.submitter.value;
  if (action === "preview") {
    blog.innerHTML = content; // preview logic
    // console.log(category);
  }
  if (action === "submit") {
    blog.innerHTML = content;
    fetch("http://127.0.0.1:9000/blog/post", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content: content,
        title: title,
        category: category,
      }),
    })
      .then((res) => res.json())
      .then((data) => console.log(data))
      .catch((error) => {
        errors.classList.remove("error_hide");
        main.classList.add("opacity");

        error_p.innerHTML = error.message;
        setTimeout(() => {
          errors.classList.add("error_hide");
          main.classList.remove("opacity");

          // error_p.innerHTML = error.message;
        }, 5000);
        console.log(error);
      });
  }
});
