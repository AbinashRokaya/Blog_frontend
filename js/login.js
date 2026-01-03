const form_data = document.querySelector(".form");
const container = document.querySelector(".container");
const p = document.querySelector(".p");
const register_url = "http://127.0.0.1:9000/login";
form_data.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("name").value;
  const password = document.getElementById("password").value;
  const formData = new URLSearchParams();
  formData.append("username", username);
  formData.append("password", password);

  const data = {
    username: username,
    password: password,
  };
  console.log(data);
  fetch(register_url, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData,
  })
    .then((response) => {
      return response.json().then((data) => {
        if (!response.ok) {
          throw data;
        }
        return data;
      });
    })
    .then((data) => {
      localStorage.setItem("userData", JSON.stringify(data));
      console.log("Data saved:", data);
      container.classList.remove("hide");
      p.style.color = "green";
      p.innerText = data.msg;
      console.log("Success:", data.msg);

      setTimeout(() => {
        window.location.href = "/html/post.html";
      }, 2000);
    })
    .catch((error) => {
      container.classList.remove("hide");
      p.style.color = "red";
      console.log(error);

      if (Array.isArray(error.detail)) {
        p.innerText = error.detail[0].msg;
      } else if (typeof error.detail === "string") {
        p.innerText = error.detail;
      } else {
        p.innerText = "Something went wrong";
      }
    });
});
