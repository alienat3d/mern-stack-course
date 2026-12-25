// 5.4.0 Then in the "App" component first we need to import also "Routes & Route" components to use here.
import {Routes, Route} from "react-router-dom";
// 5.4.1 And after that's done we'll create a new folder "components" to contain all the React.js components for our front-end in there.
// (Go to [frontend/src/components/Layout.js])
import Layout from "./components/Layout";
import Public from "./components/Public";
import Login from "./features/auth/Login";
import DashLayout from "./components/DashLayout";
import Welcome from "./features/auth/Welcome";
import NotesList from "./features/notes/NotesList";
import UsersList from "./features/users/UsersList";

function App() {
  return (
    // 5.5 Here inside we'll put in "Routes" and inside of it we'll put a specific "Route" which will be the parent of every other route in our app with the "root path" - "/" and "Layout" comp. as the value of "element" attribute. But we won't close this route out, as we want to put every other routes inside here and the "Layout" will be the parent of them.
    // (Go to [frontend/src/components/Public.js])
    <Routes>
      {/* ? 5.11.0 So, as you can see we have a nested hierarchy here. We started out here with the index essentially for the full site and that directs to the "Public". ↓ */}
      <Route path="/" element={<Layout/>}>
        {/* 5.6.3 And after we've that "Public" component let's import it here and create a route for it and add "index" attribute here as well, which will mean if user comes to our app's root path it will show that "Public" route. So, it's basically a home page. */}
        {/* (Go to [frontend/src/features/auth/Login.js]) */}
        {/* Public Routes */}
        <Route index element={<Public/>}/>

        {/* 5.7.1 And once again, we'll import "Login" component here and create a route for that too, but as the value for "path" attribute we'll input "login" here. */}
        {/*(Go to [frontend/src/components/DashLayout.js])*/}
        <Route path="login" element={<Login/>}/>

        {/* 5.10.0 Let's import that "DashLayout" component we've just created to a new "dash" path here. Now, this is where protected routes begin, so we won't close this "Route" component by now, as we'll insert more of other protected routes inside of it later. */}
        {/*(Go to [frontend/src/features/auth/Welcome.js])*/}
        {/* Protected Routes */}
        <Route path="dash" element={<DashLayout/>}>

          {/* 5.10.5 Now, we'll import and insert that "Welcome" page comp. as the index page for "dash" route here. ↑ */}
          {/* ? 5.11.1 But after a login we have an index page for protected routes here as well, which is "DashLayout" and goes to the "dash" path though, and it renders it's children and shows the actual value that will show is or "Welcome" comp. */}
          <Route index element={<Welcome/>}/>

          {/* 5.12.0 How you probably noted inside the "Welcome" comp. there were a link to "notes" and a link to the "users" paths. Those are our other main features of this app. And we're going to create an extra folders for those and with "NotesList" & "UsersList" comps. inside of them. Both of them are will be pretty empty kind of placeholders, as we're creating a structure with routing by now and get back to them later to write an actual functionality of those features. */}
          {/* 5.12.1 Then we'll import those comps., of course and add two more routes for them. But those Routes with the "path" attribute shall be just wrappers here, as we're going to have several things inside of this later (such as NewNote or EditNote comps. e.g.). */}
          <Route path="notes">
            <Route index element={<NotesList/>}/>
          </Route>

          <Route path="users">
            <Route index element={<UsersList/>}/>
          </Route>

          {/* ? 5.13.0 If nested routes start to get confusing we can leave ourselves a note here to see where does the "Dash" routes-section end. */}
        </Route>{/* End Dash */}

      </Route>
    </Routes>
  );
}

export default App;
