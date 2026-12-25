import {Link} from "react-router-dom";

// 5.8.1 Here we also would need "Link" and some HTML-code for the header of our dash.
const DashHeader = () => {

  const content = (
    <header className="dash-header">
      <div className="dash-header__container">
        <Link to="/dash">
          <h1 className="dash-header__title">techNotes</h1>
        </Link>
        <nav className="dash-header__nav">
          {/* 5.8.2 We'll keep the navigation buttons for later. */}
          {/*(Go to [frontend/src/components/DashFooter.js])*/}
        </nav>
      </div>
    </header>
  );

  return content;
};
export default DashHeader;