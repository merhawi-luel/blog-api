// In-memory storage for now (no database yet)
let posts = [
  { id: 1, title: "First Post", body: "Hello World", author: "Ahmed" },
  { id: 2, title: "Second Post", body: "Learning Node.js", author: "Sara" },
]

// GET /posts - get all posts
function getAllPosts(req, res) {
  res.json({
    success: true,
    data: posts
  })
}

// GET /posts/:id - get one post
function getPostById(req, res) {
  const id = parseInt(req.params.id)
  const post = posts.find(function(p) {
    return p.id === id
  })

  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found'
    })
  }

  res.json({
    success: true,
    data: post
  })
}

// POST /posts - create a post
function createPost(req, res) {
  const { title, body, author } = req.body

  if (!title || !body || !author) {
    return res.status(400).json({
      success: false,
      message: 'Title, body and author are required'
    })
  }

  const post = {
    id: Date.now(),
    title,
    body,
    author
  }

  posts.push(post)

  res.status(201).json({
    success: true,
    data: post
  })
}

// PUT /posts/:id - update a post
function updatePost(req, res) {
  const id = parseInt(req.params.id)
  const post = posts.find(function(p) {
    return p.id === id
  })

  if (!post) {
    return res.status(404).json({
      success: false,
      message: 'Post not found'
    })
  }

  const { title, body, author } = req.body
  if (title) post.title = title
  if (body) post.body = body
  if (author) post.author = author

  res.json({
    success: true,
    data: post
  })
}

// DELETE /posts/:id - delete a post
function deletePost(req, res) {
  const id = parseInt(req.params.id)
  const index = posts.findIndex(function(p) {
    return p.id === id
  })

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: 'Post not found'
    })
  }

  posts.splice(index, 1)

  res.status(204).send()
}
function getPostById(req, res, next) {
  try {
    const post = posts.find(p => p.id === parseInt(req.params.id))
    if (!post) {
      const error = new Error('Post not found')
      error.status = 404
      throw error
    }
    res.json({ success: true, data: post })
  } catch (err) {
    next(err)  // passes error to errorHandler middleware
  }
}
module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  getPostById
}