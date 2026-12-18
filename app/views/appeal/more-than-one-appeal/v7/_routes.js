const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

// Register after the existing session middleware and before the routes.
app.use(flash())

app.use((req, res, next) => {
  res.locals.flash = req.flash('success')
  next()
})

router.get('/{*splat}', (req, res, next) => {
  res.locals.serviceName = 'Appeal a planning decision'
  res.locals.serviceUrl =
    '/' + req.originalUrl.split('/')[1] + '/' + req.originalUrl.split('/')[2] + '/'
  next()
})

router.get('/appeal/more-than-one-appeal/v7/sign-out', (req, res) => {
  const destination =
    req.session.data['sign-out'] === 'Return to a saved appeal'
      ? '/appeal/save-and-return/v8/return-email'
      : '/appeal/save-and-return/v8/before-you-start'

  req.flash('success', 'You have signed out')
  res.redirect(destination)
})

module.exports = router