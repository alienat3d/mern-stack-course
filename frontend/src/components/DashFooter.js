// 5.9.2 We'll import the "FontAwesomeIcon" to be able using the icons from "FontAwesome" list and in particular we'll need "faHouse" icon to import. Also, we'll need to import "useNavigate" & "useLocation" hooks from React Router.
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faHouse} from "@fortawesome/free-solid-svg-icons";
import {useNavigate, useLocation} from "react-router-dom";

// 5.9.0 Before we create the "DashFooter" comp. we actually still need to install "fortawesome" package for the FontAwesome icons (npm i @fortawesome/fontawesome-svg-core @fortawesome/free-solid-svg-icons @fortawesome/react-fontawesome). ↓
const DashFooter = () => {
  // 5.9.3 First, we'll call "useNavigate" to have that functionality inside the "navigate" and we'll destructure "pathname" from calling "useLocation" hook as well.
  const navigate = useNavigate();
  const {pathname} = useLocation();

  // 5.9.4 Next, we'll create a simple function here that should navigate user to "site/dash" url. ↓
  const onGoHomeClicked = () => navigate("/dash");

  // 5.9.5 Then, we'll create a button to use that function above. And here it will be basically said, that if the URL of the current page anything else, than "/dash" then show that button that'll bring user to "/dash" URL, otherwise don't render it.
  let goHomeButton = null;
  if (pathname !== "/dash") {
    goHomeButton = (
      <button
        className="dash-footer__button icon-button"
        title="Home"
        onClick={onGoHomeClicked}
      >
        {/* 5.9.6 As the button's content we'll insert "FontAwesomeIcon" comp. with attribute "icon" and the icon that we chose to have in there. */}
        {/*(Go to [frontend/src/App.js])*/}
        <FontAwesomeIcon icon={faHouse}/>
      </button>
    );
  }

  // 5.9.1 We'll write here as a content main "footer" tag, and as the [UserStories.md] says, it should be the current user and status to be seen. So, I think the footer would be a good place to have this available throughout the entire app. ↑
  const content = (
    <footer className="dash-footer">
      {goHomeButton}
      <p>Current User:</p>
      <p>Status:</p>
    </footer>
  );
  return content;
};
export default DashFooter;