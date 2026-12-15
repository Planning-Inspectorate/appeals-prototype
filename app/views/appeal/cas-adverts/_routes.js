const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

router.get('/{*splat}', function(req, res, next){
  // Change the service name for this feature
  res.locals['serviceName'] = 'Appeal a planning decision'

  // Add return to task list
  res.locals['return'] = true

  next()
})

router.post('/{*splat}', function (req, res) {
  res.redirect('/v2/before-you-continue')
})

// Add your routes above the module.exports line
module.exports = router
