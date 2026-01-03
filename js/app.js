const form_data = document.querySelector("#form");
const container = document.querySelector(".container");
const p = document.querySelector(".p");
const register_url = "http://127.0.0.1:9000/register";
form_data.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const email = document.getElementById("email").value;
  const address = document.getElementById("address").value;

  fetch(register_url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: username,
      address: address,
      email: email,
      password: password,
    }),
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
      container.classList.remove("hide");
      p.style.color = "green";
      p.innerText = data.msg;
      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);
      console.log("Success:", data.msg);
    })
    .catch((error) => {
      container.classList.remove("hide");
      p.style.color = "red";

      if (Array.isArray(error.detail)) {
        p.innerText = error.detail[0].msg;
      } else if (typeof error.detail === "string") {
        p.innerText = error.detail;
      } else {
        p.innerText = "Something went wrong";
      }
    });
});
