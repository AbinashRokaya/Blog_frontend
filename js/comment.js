document.getElementById("form_comment").addEventListener("submit", (e) => {
  e.preventDefault();
  const textarea = document.querySelector("#textarea").value;
  console.log(textarea);
  fetch("http://127.0.0.1:9000/blog/post/comment", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ post_id: id, content: textarea }),
  })
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
    })
    .catch((error) => {
      console.log(error);
    });
  // textarea.value = "";
});
