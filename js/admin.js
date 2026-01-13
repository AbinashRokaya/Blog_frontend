const search_form = document.getElementById("searchform");
const user_data = document.querySelector(".user_data");
// const use_value = document.querySelector(".use_value");
// if (search_form) {
//   console.log("rokaya");
// }

addEventListener("submit", (e) => {
  e.preventDefault();
  //   console.log("abinash");

  const search_text = document.querySelector(".search_text");

  fetch(`http://127.0.0.1:9000/user/search/${search_text.value}`, {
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
      user_data.innerHTML = "";

      for (let i = 0; i < data.length; i++) {
        add(data[i].name, data[i].email);
      }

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
  // e.preventDefault();

  //   console.log(search_text.value);
});
function add(user, email) {
  const userHTML = `
  <div class="use_value">
          
          <div class="user_name"><p>${user}(${email})</p></div>
            <div class="role">
              <select name="" id="role_select">
                <option value="user">User</option>
                <option value="author">Author</option>
              </select>
            </div></div>`;
  user_data.insertAdjacentHTML("beforeend", userHTML);
}

user_data.addEventListener("click", (e) => {
  e.preventDefault();

  console.log(e.target.closest("#role_select").value);
});
