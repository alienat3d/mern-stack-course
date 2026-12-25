import {Outlet} from "react-router-dom";
import DashHeader from "./DashHeader";
import DashFooter from "./DashFooter";

// 5.8.0 This component will be a base part of the dash after a user has logged in. It'll be a protected part of our app only for the authorized users. We'll need to import here "Outlet" once again from React Router for the children components those will be inside there. We'll also use here two other components "DashHeader" & "DashFooter", so let's create the "DashHeader".
// (Go to [frontend/src/components/DashHeader.js])
const DashLayout = () => {
  return (
    <>
      <DashHeader/>
      <div className="dash-container">
        <Outlet/>
      </div>
      <DashFooter/>
    </>
  );
};
export default DashLayout;