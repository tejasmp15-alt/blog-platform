function createPost() {

    const title =
        document.getElementById("title").value;

    const content =
        document.getElementById("content").value;

    fetch("http://localhost:5000/posts", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            title,
            content
        })
    })
    .then(() => loadPosts());
}

function loadPosts() {

    fetch("http://localhost:5000/posts")
    .then(res => res.json())
    .then(posts => {

        let html = "";

        posts.forEach(post => {

            html += `
            <div class="post">
                <h3>${post.title}</h3>
                <p>${post.content}</p>

                <input id="c${post.id}"
                placeholder="Comment">

                <button
                onclick="addComment(${post.id})">
                Comment
                </button>

                <div id="comments${post.id}"></div>
            </div>
            `;
        });

        document.getElementById("posts")
        .innerHTML = html;
    });
}

function addComment(postId){

    const text =
    document.getElementById(
    "c"+postId).value;

    fetch("http://localhost:5000/comments",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            postId,
            text
        })
    });

    alert("Comment Added");
}

loadPosts();
