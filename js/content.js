const container = document.querySelector(".container");
const p = document.querySelector(".p");
const i = document.querySelector(".i");
const h1 = document.querySelector(".h1");
const icon_comment = document.querySelector(".icon_com");
const comment = document.querySelector(".comment");
const write_com = document.querySelector(".write_comm");
const like_p = document.querySelector(".thumb_p");
const comment_p = document.querySelector(".comment_p");

const id = JSON.parse(localStorage.getItem("id"));
const user = JSON.parse(localStorage.getItem("userData"));
const like_url = `http://127.0.0.1:9000/blog/post/like/${id}`;
const comment_url = `http://127.0.0.1:9000/blog/post/comment/${id}`;
const comment_total_url = `http://127.0.0.1:9000/blog/post/comment/total/${id}`;
// localStorage.removeItem("id");
const get_url = `http://127.0.0.1:9000/blog/post/${id}`;

fetch(get_url, {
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
    h1.innerText = data["title"];
    p.innerHTML = data["content"];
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

fetch(like_url, {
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
    like_p.innerText = data["total"];
    if (data["msg"] == "true") {
      i.style.color = "rgb(72, 191, 238)";
    } else {
      i.style.color = "gray";
    }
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

i.addEventListener("click", (e) => {
  // e.preventDefault();
  // console.log("abinash");
  fetch("http://127.0.0.1:9000/blog/post/like", {
    method: "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ post_id: id }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data["like"] == "true") {
        i.style.color = "rgb(72, 191, 238)";
      } else {
        i.style.color = "gray";
      }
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
      console.log(error);
    });
  // location.reload();
});

function add(comment, user_name = null) {
  const mulHTML = `
<div class="total">
            <div class="user">
              <div class="profile"></div>
            </div>
            <div class="com">
              <div class="user_name"><h3>${user_name}</h3></div>
              <div class="par">
                <p class="p1">
                 ${comment}
                </p>
              </div>
            </div>
          </div>
  
  `;
  write_com.insertAdjacentHTML("beforeend", mulHTML);
}

icon_comment.addEventListener("click", (e) => {
  if (comment.classList.contains("hide")) {
    // console.log("abinash");
    comment.classList.remove("hide");
    fetch(comment_url, {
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
        for (let i = 0; i < data.comment_list.length; i++) {
          add(data.comment_list[i].comment, data.comment_list[i].user_name);
          console.log(
            data.comment_list[i].comment,
            data.comment_list[i].user_name
          );
        }
        if (data.comment_list.length == 0) {
          add("No comment");
        }
        console.log(data.comment_list.length);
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
  } else {
    comment.classList.add("hide");
  }
});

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
  // textarea.value = "";
});

fetch(comment_total_url, {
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
    // console.log(data);
    comment_p.innerText = data.total_comment;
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
