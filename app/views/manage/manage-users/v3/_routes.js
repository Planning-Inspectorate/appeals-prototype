const govukPrototypeKit = require('govuk-prototype-kit')
const router = govukPrototypeKit.requests.setupRouter()

router.get('/{*splat}', function(req, res, next){
  // Change the service name for this feature
  res.locals['serviceName'] = 'Manage your planning inspectorate appeals'

  next()
})

router.get('/', function(req, res, next){
  let path = req.baseUrl.replace(/^\//g, '')+'/index'

  if (req.session.data['action'] == 'added') {
    delete req.session.data['action']
    res.render(path, { notification: 'added' })
  } else if (req.session.data['action'] == 'removed') {
    delete req.session.data['action']
    res.render(path, { notification: 'removed' })
  } else {
    next()
  }
})

router.post('/add-user', function (req, res) {
  res.redirect('add-user--confirm')
})

router.post('/add-user--confirm', function (req, res) {
  // Check if the email input has been filled in, if not add example
  const newEmail = (req.session.data['add-user-email'] || 'example').trim()
  const domain = '@cambridgeshirepeterborough-ca.gov.uk'

  // Setup the object with the new user
  const newUser = {
    email: `${newEmail}${domain}`
  }

  // Ensure users list exists before adding
  if (!Array.isArray(req.session.data['users'])) {
    req.session.data['users'] = []
  }

  // Pass the above object into the array
  req.session.data['users'].unshift(newUser)

  req.session.data['action'] = 'added'

  // Confirmation page
  res.redirect('./');
})

// Remove a user
router.post('/remove-user', function (req, res) {
    // user is grabbed from the data set in the url
    let user = req.session.data['id']
    // users is the array
    let users = req.session.data['users']
    // delete the item from the array
    delete users[user]

    req.session.data['action'] = 'removed'

    res.redirect('./');
})







// Add your routes above the module.exports line
module.exports = router
