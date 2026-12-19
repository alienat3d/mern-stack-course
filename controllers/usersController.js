// 4.2.1 Second, we'll need to install and import here two more libraries, those are "express-async-handler" & "bcrypt". We'll need "bcrypt" here to hash the password before we save it, because we don't want to save just a plain text password inside any database. While "asyncHandler" will keep us from using so much "try...catch" blocks as we use async methods with mongoose to save, delete or find data from MongoDB. ↓
const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");

// 4.2.0 First, we'll need to import the "User" & "Note" data models. ↑
const User = require("../models/User");
const Note = require("../models/Note");

// 4.2.2 Now, we'll create a controller functions, and it's common to label those with comments like those below. So, it has a description that says what function does, and it does "Get all users", it's route "/users" with HTTP-method "GET" and finally the access to this route will eventually be private (but we're not setting any authorization right now, as we just want to get REST API up and running, so we can create the frontend, then later we'll come back and lock it all down).
// 4.2.3 So, it will be an asynchronous function that accepts "req" & "res" (stands for "request" & "response"). Notice, there is no "next", as the controller should be the end of the line essentially where we're processing the final data, and we're sending a response back.
// 4.2.4 After we do that, we have to consider something else, "asyncHandler" will keep us from using the "try...catch" blocks and still catch those async errors, but it needs to be wrapped around this function.
// @desc Get all users
// @route GET /users
// @access Private
const getAllUsers = asyncHandler(async (req, res) => {
  // 4.2.9 So, let's put the logic inside each one of these controller functions here. And for the "getAllUsers" we'll simply use "find" method on "User" model. And right after "find" we'll chain "select" method, where we say "don't return password data with the rest of the user data", as there's never a reason to send the password back to the client. After that we want to chain "lean" method, otherwise "Mongoose" would give us a full document that has methods, including "save" method and others attached to that, which is more than we need. Method "lean" will tell "Mongoose" to give us only data like JSON without any extras.
  const users = await User.find().select("-password").lean();

  // 4.2.10 Next, we want to check if we actually have "users", so we make a check and if we have none, we'll be returning status code 400 ("Bad request") and also send a message via JSON, that no users are found.
  // ? 4.2.12 Another thing to note about this, is if you have a larger functions and several responses, adding the return statement here is a little bit more of a safety feature. Otherwise, you could get an error about client headers already being set or something similar. So I like to add "returns", then, of course, at the final one you don't really need to. Some may prefer not to do that, but you could get in a bit of a problem with your logic if you don't literally end the function with a return statement. ↓
  // 4.3.1 And here is the problem: instead of passing this check and sending back a JSON-message, we've been sent to next line, "res.json(users)", that gave us an empty array. So, what we really need to check here is if the users have any length, and by using optional chaining, we can first make sure that the users exist before we check the length property. Now, it will be working as we supposed it to work, bringing back "No users found" string to us, which we can see in the «Postman» now.
  // (Go to [notes.md])
  // if (!users) {
  if (!users?.length) {
    return res.status(400).json({message: "No users found"});
  }

  // 4.2.11 And if the check fails we'll be sending "users" JSON data as response.
  res.json(users);
});

// 4.2.5 And before we started to filling in that function with some logic let's copy-paste it and create our "post" request function as well and change the description notes accordingly.
// @desc Create new user
// @route POST /users
// @access Private
const createNewUser = asyncHandler(async (req, res) => {
  // 4.2.13 Moving on to the next function "createNewUser". Here we'll be receiving some data from the frontend, so we start with destructuring that data here from the request body.
  const {username, password, roles} = req.body;

  // 4.2.14 Next, we'll need to confirm our data we're receiving here. And we will make a check, that if there is no username or no password or "roles" isn't an array or if "roles" is empty, then we'll be returning here, same as with the previous function, a status 400 "Bad request" and a JSON-message with a hint about all fields are required.
  if (!username || !password || !Array.isArray(roles) || !roles.length) {
    return res.status(400).json({message: "All fields are required"});
  }
  // ? 4.2.15 These are specific responses we're sending back for specific situations. If there are other errors inside any one of these functions, then the error handling will take place and our asyncHandler should kick that out, and it will go to our errorHandler middleware that we already have. But we don't always want that to be the case — sometimes, when we know we might get a specific response, we want to send that back, and we'll be able to show a message like "all fields are required" inside our UI that actually help the user.
  // 4.2.15 Now, let's check for duplicates, as we don't want to have two users with the same name. We'll be using "findOne" method for that purposes on the "User" model and passing in "username" that we received from the "req.body". Here we also need to use "lean" method, because we're not going to call "save" method on this duplicate or any of the other methods. And in the end of that line we also need to add "exec" method, as the Mongoose Docs says, that if we're passing something in, not like we did with "find" method above inside the "getAllUsers" function. So, if we're using "async...await" construction and want to receive a Promise back, we really need to call "exec" method at the end.
  const duplicate = await User.findOne({username}).lean().exec();

  // 4.2.16 Let's have another check here and say if we have a duplicate, then we'll return status code 409 ("A conflict") and we also want to give a JSON-message about it as well, which also could be very useful for our users. ↓
  if (duplicate) {
    return res.status(409).json({message: "Duplicate username"});
  }

  // 4.2.17 Now, we need to hash the password that we've received. We'll use the "bcrypt" library for that, and it's "hash" method, that accepts the "password" as the first argument and 10 salt round as the second. That way administrator of the site can't just see and know what the passwords of users are without decrypting them. So, that increase the security level of the password.
  const hashedPassword = await bcrypt.hash(password, 10);

  // 4.2.18 Next, we'll define our user object and save it. It will consist of the following: "username", "hashedPassword" and "roles".
  const userObject = {username, "password": hashedPassword, roles};

  // 4.2.19 After we created that object we're ready to create and store the new user with "create" method, where we pass that "userObject" in.
  const user = await User.create(userObject);

  // 4.2.20 And then we make a check, if everything went right, and we have user created we'll send a status code 201 ("Created") and a message, that the new user has been created. Otherwise, we'll send status code 400 "Bad request" and also send a message about invalid user data received, so it didn't save. ↓
  if (user) {
    res.status(201).json({message: `New user ${username} created`});
  } else {
    res.status(400).json({message: "Invalid user data received"});
  }
});

// 4.2.6 So, let's do the same about the functions for "patch" and "delete" requests as well.
// @desc Update user
// @route PATCH /users
// @access Private
const updateUser = asyncHandler(async (req, res) => {
  // 4.2.21 Okay, time to add logic for the "updateUser" function, and it's going to have a pretty similar logic to the "createNewUser" function, yet it's not the same, and it's not identical to where I wanted to create a little helper function along the way. So, we'll also destructure here some data from the request body.
  const {id, username, password, roles, active} = req.body;

  // 4.2.22 And we also want here to confirm data, but just a little more data to confirm here, than in "createNewUser" function as well. So, what we want to check is, if there is no id, nor username, nor "roles" array or that array is empty or the type of "active" isn't boolean type, then we'll be returning status code 400 "Bad request" and a message with a hit about all fields are required.
  if (!id || !username || !Array.isArray(roles) || !roles.length || typeof active !== "boolean") {
    return res.status(400).json({message: "All fields are required"});
  }

  // 4.2.23 Next, we'll define "user" and find the specific user by its ID with "findById" method here. And we also need to call "exec" at the end of this one too, as we're passing in a value here, and we do need to receive that Promise after that. But we're not calling "lean" here, because we need this to be a Mongoose document that does have save and the other methods attached to it.
  const user = await User.findById(id).exec();

  // 4.2.24 Also, we say if we haven't found a user, then we'll be returning a status code 400 with a message about it.
  if (!user) {
    return res.status(400).json({message: "User not found"});
  }

  // 4.2.25 Now, here we're also checking for duplicates, but the logic is a little different, than in a previous function. We'll be using "findOne" method and passing "username" into it. Then, we'll chain "lean" because we don't need the extra methods returned with this. And we chain "exec" here as well.
  // Check for duplicate
  const duplicate = await User.findOne({username}).lean().exec();

  // 4.2.26 And this part is where the logic is really different to previous function — we want to allow updates to the original user. So, if we just look for duplicates and didn't allow an update at that point it would also catch the current user we're working with, and we need to avoid that. So, we'll say if duplicate exists and duplicate?._id is not equal to the id, that was received in a request body, then we have a duplicate. But if it is equal to that id, then that means we're working on the same current user, so we didn't find duplicate, we found the user that we're working with. So, if that check passed we'll return status code "409" and the JSON-message that it's a duplicate. So we're trying to change a username to something else that already exists, and we don't want that.
  // Allow updates to the original user
  if (duplicate && duplicate?._id.toString() !== id) {
    return res.status(409).json({message: "Duplicate username"});
  }

  // 4.2.27 Now we're ready to update our user object with some of the information we have received. Note that since this is a Mongoose document if we tried to set a property that didn't exist in our model it would reject it.
  user.username = username;
  user.roles = roles;
  user.active = active;

  // 4.2.28 But we didn't update a password because we don't want to require someone to always send in a password update when they update something else. So here we just say if we have a password then we can go and update that password and we're going to do that with hashing the password again.
  if (password) {
    // Hash password
    user.password = await bcrypt.hash(password, 10); // with ten salt rounds
  }

  // 4.2.29 We're almost finish with this method but still need to call "save" method on "user" to accomplish the update on user's information. This is where we absolutely needed that document because if we requested the "lean" data in return we wouldn't receive that save method that we can call right there.
  const updatedUser = await user.save();

  // 4.2.30 After that we can send a response with a JSON-message.
  res.json({message: `User ${updatedUser.username} is updated`});
});

// @desc Delete user
// @route DELETE /users
// @access Private
const deleteUser = asyncHandler(async (req, res) => {
  // 4.2.31 It's time for the final function here that should delete a specific user, and it's quiet an easy one compared to previous two. Let's start with destructuring id from the request body. And that's all we really need to reference a user and delete that user.
  const {id} = req.body;

  // 4.2.32 We'll also need a check that if there is no "id" then we'll return "400" status code "Bad request" with a JSON-message that user ID is required.
  if (!id) {
    return res.status(400).json({message: "User ID Required"});
  }

  // 4.2.33 And now we need to use the "Note" model because we don't want to delete a user if they have notes assigned to the specific user. So let's check the notes with "findOne" method. Now, each note in the "Note" model has as user, and therefore we'll pass there an ID which should match that user's ID. And then we'll use "lean" as we won't be calling any methods. And also chain "exec" to it at the end.
  const note = await Note.findOne({user: id}).lean().exec();

  // 4.2.34 After that we'll check if "note" exist then we'll return response status "400" (Bad request) and JSON-message that this specific user has assigned notes to him. So we don't want to delete that user if notes are assigned to him.
  if (note) {
    return res.status(400).json({message: "User has assigned notes"});
  }

  // 4.2.35 Then we'll define the user with the "findById" method where we put in the ID we've received and will call "exec" after that because we need other functions.
  const user = await User.findById(id).exec();

  // 4.2.36 Here we'll check if there is no user then we'll return another response status 400 and JSON-message that user isn't found.
  if (!user) {
    return res.status(400).json({message: "User not found"});
  }

  // 4.2.37 So if the user successfully found we'll define a "result" that will receive the full user object that is deleted. We'll call "deleteOne" method on user and when we do that the user will be deleted but the result will hold the deleted user's information.
  const result = await user.deleteOne();

  // 4.2.38 We'll also define a "reply" instead of sending all of that deleted user's information (which we could do) with a message to send back after user will be deleted.
  const reply = `Username ${result.username} with ID ${result._id} has been deleted`;

  // 4.2.39 Then we'll just send response with the JSON-message, where we'll put our "reply" in.
  // (Go to [notes.md])
  res.json(reply);
});

// 4.2.7 Then, we'll have to export all of those controller-functions. Now, all that is left is to create the logic inside all these controller functions, but before we do that let's get back and complete the routes.
// (Go to [routes/userRoutes.js])
module.exports = {
  getAllUsers,
  createNewUser,
  updateUser,
  deleteUser,
};