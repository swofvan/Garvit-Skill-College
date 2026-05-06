import { createBrowserRouter } from "react-router-dom";
import App from "./App";

import Courses from "./components/Courses";
import AboutUs from "./components/Aboutus";

const router = createBrowserRouter([
    { path: '', element: <App/> },
    { path: '/courses', element: <Courses/> },
    { path: '/aboutus', element: <AboutUs/> },
]);

export default router;