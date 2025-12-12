const posts = [
    {
        name: "Vincent van Gogh",
        username: "vincey1853",
        location: "Zundert, Netherlands",
        avatar: "images/avatar-vangogh.jpg",
        post: "images/post-vangogh.jpg",
        comment: "just took a few mushrooms lol",
        likes: 21
    },
    {
        name: "Gustave Courbet",
        username: "gus1819",
        location: "Ornans, France",
        avatar: "images/avatar-courbet.jpg",
        post: "images/post-courbet.jpg",
        comment: "i'm feelin a bit stressed tbh",
        likes: 4
    },
        {
        name: "Joseph Ducreux",
        username: "jd1735",
        location: "Paris, France",
        avatar: "images/avatar-ducreux.jpg",
        post: "images/post-ducreux.jpg",
        comment: "gm friends! which coin are YOU stacking up today?? post below and WAGMI!",
        likes: 152
    }
]
const mainEl = document.querySelector("main");
let isLiked = [];
for (let i = 0; i < posts.length; i++) {
    isLiked[i] = false;
}



//upon click, it adds a like to the like display
//you can only click once and unclick it
//add the like to the like display


function render() {
    let tempHTML = "";
    for (let i = 0; i < posts.length; i++) {
        tempHTML += `
        <section>
            <div class="post-heading">
                <img class="poster-profile-pic" src="${posts[i].avatar}" alt="Poster profile picture.">
                <div class="post-heading-text">
                    <p class="poster-name">${posts[i].name}</p>
                    <p class="location-text">${posts[i].location}</p>
                </div>
            </div>
            <img class="post-image" src="${posts[i].post}" alt="Painting of Van Gogh.">
            <div class="bottom-buttons">
                <button class="btn like-btn">
                    <img class="btn-img" src="images/icon-heart.png" alt="">
                </button>
                <a class="btn comment-link" href="">
                    <img class="btn-img" src="images/icon-comment.png" alt="">
                </a>
                <a class="btn" href="">
                    <img class="btn-img" src="images/icon-dm.png" alt="">
                </a>
            </div>
            <p class="likes">${posts[i].likes} likes</p>
            <p class="description"><span>${posts[i].username}</span> ${posts[i].comment}</p>
        </section>`
    }
    
    mainEl.innerHTML = tempHTML;
    
    attachLikeElements();
}

function attachLikeElements() {
    const likeBtns = document.querySelectorAll(".like-btn");

    likeBtns.forEach((likeBtn, index) => {
        likeBtn.addEventListener("dblclick", function() {
            if (!isLiked[index]) {
                posts[index].likes += 1;
                render();
                isLiked[index] = true;
            } else if (isLiked[index]) {
                posts[index].likes -= 1;
                render();
                isLiked[index] = false;
            }
        })
    });
}

render();

