import { useState } from "react";
import { postData } from "../raw-data/post-data"


function Posts() {
  //for count like
  const [toPost, setToPost] = useState(postData)

  const addLike = (postId) => {
    const newToPost = toPost.map((post) => {
      if (post.id === postId) {
        return { ...post, likes: post.likes + 1 };
      }
      return post;
    });
    setToPost(newToPost);
  }

  const removeLike = (postId) => {
    const newToPost = toPost.map((post) => {
      if (post.id === postId && post.likes > 0) {
        return { ...post, likes: post.likes - 1 };
      }
      return post;
    });
    setToPost(newToPost);
  }

  return (
    <div class="app-wrapper">
      <h1 class="app-title">Posts</h1>
      <div class="post-list">
        {toPost.map((objectData) => (
          <div class="post-item"  key={objectData.id}>
            <div class="post-header">
              <h2>{objectData.title}</h2>
              <div class="post-social-media-stats">
                <span class="stats-topic">Likes: </span>
                <span class="post-likes">{objectData.likes}</span>
              </div>
            </div>
            <p class="post-content">
              {objectData.content}
            </p>
            <div class="post-actions">
              <button class="like-button" onClick={() => addLike(objectData.id)}>Like</button>
              <button class="dislike-button" onClick={() => removeLike(objectData.id)}>Dislike</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Posts;
