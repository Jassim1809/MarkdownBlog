const express = require('express')
const mongoose = require('mongoose')
const Article = require('./models/article')
const articleRouter = require('./routes/articles')
const methodOverride = require('method-override')
const app = express()

mongoose.connect('mongodb+srv://Jassim123:Jassim123@cluster0.2ustrjl.mongodb.net/?appName=Cluster0')
  .then(() => {
    console.log('Connected to MongoDB')

    app.listen(5000, () => {
      console.log('Server started on port 5000')
    })

  })
  .catch(err => console.log(err))


app.set('view engine', 'ejs')
app.use(express.urlencoded({ extended: false }))
app.use(methodOverride('_method'))

app.get('/', async (req, res) => {
  const articles = await Article.find().sort({ createdAt: 'desc' })
  res.render('articles/index', { articles: articles })
})

app.use('/articles', articleRouter)
