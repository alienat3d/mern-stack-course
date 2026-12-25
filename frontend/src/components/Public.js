import {Link} from "react-router-dom";

// 5.6.0 Back to the "components" folder where we create another component "Public" and this will be the public facing page of our app. Here we're going to need "Link" from React Router. And then we'll fill in the return result with the page layout HTML code. For clarity, let's store it in the constant "content".
const Public = () => {
  const content = (
    // 5.6.1 As you can see it's inside a "section" tag with the className "public". ↓
    <section className="public">
      <header>
        <h1>Welcome to <span className="nowrap">Dan D. Repairs!</span></h1>
      </header>
      <main className="public__main">
        <p>Located in Beautiful Downtown Foo City, Dan D. Repairs provides a trained staff ready to meet your tech
          repair needs.</p>
        <address className="public__addr">
          Dan D. Repairs<br/>
          555 Foo Drive<br/>
          Foo City, CA 12345<br/>
          <a href="tel:+15555555555">(555) 555-5555</a>
        </address>
        <br/>
        <p>Owner: Dan Davidson</p>
      </main>
      {/* 5.6.2 And here in a footer we use "Link" to make a link to a Login page. */}
      {/* (Go to [frontend/src/App.js]) */}
      <footer>
        <Link to="/login">Employee Login</Link>
      </footer>
    </section>

  );
  return content;
};
export default Public;