// 5.4.2 First, we need the "Layout" component and import a special "Outlet" component here from React Router. All that "Layout" component does is to render the children components of "Outlet" component.
// ? 5.4.3 Nice thing of having such component is if we decide to have some HTML-element, header, footer or a section that should go across the entire app throughout, we can do it here.
// (Go to [frontend/src/App.js])
import {Outlet} from "react-router-dom";

const Layout = () => {
  return <Outlet/>;
};
export default Layout;