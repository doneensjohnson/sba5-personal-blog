// Add HTML Elements
const postForm = document.getElementById("postForm");
const postTitle = document.getElementById("postTitle");
const postContent = document.getElementById("postContent");
const postContainer = document.getElementById("postContainer");

let editingIndex = null;

let posts = JSON.parse(localStorage.getItem("posts")) || [];
function addPost(){
    const post = {
        title: postTitle.value,
        content: postContent.value
    };

    if (editingIndex ===null) {
        posts.push (post);
        } else {
            posts[editingIndex] = post;
            editingIndex = null;
        }
        localStorage.setItem("posts", JSON.stringify(posts));

        postForm.reset();
        displayPosts();
    }
    function displayPosts(){
        postContainer.innerHTML = "";
        posts.forEach(function(post,index){
            const newPost = document.createElement ("div");
            newPost.className = "mb-3 p-2";
    //         newPost.innerHTML = `
    //         `
    //     })

    // posts.push(post);
    // // console.log(title);
    // // console.log(content);
    // const newPost = document.createElement("div");
    //     // newPost.textContent = `${post.title} - ${post.content}`;
    //     newPost.className = "mb-3 p-2";

        newPost.innerHTML = `
        <strong> ${post.title}</strong>
        <p> ${post.content}</p>

        <button class="btn btn-warning btn-sm editButton"> Edit Post </button>
        <button class="btn btn-danger btn-sm deleteButton"> Delete Post </button>
        <hr>
        `;

        const deleteButton = newPost.querySelector(".deleteButton");

        deleteButton.addEventListener("click", function() {
            posts.splice(index, 1);
            localStorage.setItem("posts", JSON.stringify(posts));
            displayPosts();
        });

        const editButton = newPost.querySelector(".editButton");

        editButton.addEventListener("click", function(){
            postTitle.value = post.title;
            postContent.value = post.content;
            editingIndex = index;
        });
        //     posts.splice(index, 1);
        //     localStorage.setItem("posts", JSON.stringify(posts));
        //     displayPosts();
        // });
        postContainer.appendChild(newPost);
    });

    // console.log(post);
}

postForm.addEventListener("submit", function(event){
    event.preventDefault();
    addPost();
});
displayPosts();

// console.logs for elements
console.log(postForm);
console.log(postTitle);
console.log(postContent);
console.log(postContainer);