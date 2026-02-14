document.getElementById('comment-post').addEventListener('click', function(){
  const newComment = document.getElementById('new-comment')
  
  const commentContainer = document.getElementById('comment-container')

  const newPublishComment = document.createElement('p')
  newPublishComment.innerText = newComment.value

  commentContainer.appendChild(newPublishComment)
  newPublishComment.classList.add('comment-style')
  
  newComment.value = ''
})