const header = document.querySelector("head");

const userD = JSON.parse(localStorage.getItem("userData"));

const taskHTML = `
       <nav class="nav">
        <div class="lg">
          <div class="logo">BLOG</div>
        </div>
        
      </nav>
    `;

header.insertAdjacentHTML("afterend", taskHTML);
const nav = document.querySelector(".lg");

if (userD.user_detail.role == "author" || userD.user_detail.role == "admin") {
  const navHTML = `<div class="aut-bl">
            <button  class="author-blog edit">edit</button>
            <button  class="author-blog create">create</button>
          </div>`;
  nav.insertAdjacentHTML("afterend", navHTML);

  const edit = document.querySelector(".edit");
  const create = document.querySelector(".create");
  if (create) {
    create.addEventListener("click", (e) => {
      setTimeout(() => {
        window.location.href = "/html/create_blog.html";
      }, 200);
    });
  }
  if (edit) {
    edit.addEventListener("click", (e) => {
      setTimeout(() => {
        window.location.href = "/html/blog_edit.html";
      }, 200);
    });
  }
}
if (userD.user_detail.role == "admin") {
  // console.log(userD.user_detail.role);
  const adminHTML = `<button  class="author-blog admin">Admin</button>`;
  const auth_bl = document.querySelector(".aut-bl");
  auth_bl.insertAdjacentHTML("beforeend", adminHTML);
}
const admin = document.querySelector(".admin");
if (admin) {
  admin.addEventListener("click", (e) => {
    setTimeout(() => {
      window.location.href = "/html/admin.html";
    }, 200);
  });
}
const lg = document.querySelector(".lg");
lg.addEventListener("click", (e) => {
  setTimeout(() => {
    window.location.href = "/html/post.html";
  }, 500);
});
