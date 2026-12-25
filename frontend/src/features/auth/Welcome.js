import {Link} from "react-router-dom";

// 5.10.1 We also would need a "Welcome" page, because we need to be logged in there as well, and it will use some of that information, so I placed it beside the "Login" inside the "auth" folder.
const Welcome = () => {
  // 5.10.2 Inside this comp. we'll create a new Date constructor, first of all. Then, we'll formating that date and will use that new "international.DateTimeFormat". And we have that actually in one of our "UserStories" where it talks about the login page.
  const date = new Date();
  const today = new Intl.DateTimeFormat("en-US", {dateStyle: "full", timeStyle: "long"}).format(date);

  const content = (
    <section className="welcome">
      {/* 5.10.3 Here is the place where we'll pull that formatted date in. */}
      <p>{today}</p>

      <h1>Welcome!</h1>

      {/* 5.10.4 And then we also have here a couple of links to the "notes" page and to the user settings. Now the user settings will not be available to all users in the future, as we'll apply some roles to whether that is visible or not. But right now we just want to make sure it works. */}
      {/* (Go to [frontend/src/App.js]) */}
      <p><Link to="/dash/notes">View techNotes</Link></p>

      <p><Link to="/dash/users">View User Settings</Link></p>

    </section>
  );

  return content;
};
export default Welcome;