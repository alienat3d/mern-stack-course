// 4.1.1 Similar to "root.js" route here we'll need to import and run "express.Router" here.
const express = require("express");
const router = express.Router();

const usersController = require("../controllers/usersController");

// 4.1.2 Then, we can do some preliminary setup here, we'll call "route" method on the "router" and now this will match "/users", so we're saying we're already at "/users" and now this is just a root of that, and we can chain different methods here. We'll chain method "get", that means: any GET-request, that comes to our REST API at '/users' endpoint will get response we would put here, which will direct to a controller, but we're not going provide that yet, because we haven't created it yet. We're also going to look for a post method and could have a different controller or response for that. Then, we can also chain "patch" that would be related to update, so if you're matching these up to CRUD: "post" is for "Create", "get" is for the "Read", "patch" is for the "Update" and "delete" is for "Delete".
// 4.1.3 Good, time to create controllers to make our routing do something with the data and connect them into a system.
// (Go to [controllers/usersController.js])
// 4.2.8 So, we'll import the "usersController" and pass into those methods the functions from "usersController" those are fit. So, that's it our routing here is complete, and it's pointing to the correct method inside the "usersController" for each one of these HTTP-methods that could come into this "users" route.
// (Go to [controllers/usersController.js])
router.route("/")
  .get(usersController.getAllUsers)
  .post(usersController.createNewUser)
  .patch(usersController.updateUser)
  .delete(usersController.deleteUser);

module.exports = router;