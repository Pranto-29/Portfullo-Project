// import { createBrowserRouter } from "react-router";
// import MainLayout from "../Layout/MainLayout";
// import Home from "../Pages/Home/Home";
// import ErrorPage from "../Pages/ErrorPage/ErrorPage";
// import Apps from "../Pages/Apps/Apps";
// import Installation from "../Pages/Installation/Installation";
// import ShowAppDetails from "../Pages/ShowAppDetails/ShowAppDetails";
// import About from "../Components/About/About";
// import Skills from "../Components/Skills/Skils";
// import ProjectDetails from "../Components/ProjectDetails/ProjectDetails";
// import Projects from "../Components/Projects/Projects";
// import Contact from "../Components/Contact/Contact";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     Component: MainLayout,
//     errorElement: <ErrorPage></ErrorPage>,
//     children: [
//       {
//         index: true,
//         Component: Home,
//       },
//       { path: "/about", Component: About },
//       { path: "/Skills", Component: Skills },
//       { path: "/project", Component: Projects},
//       { path: "-details/:id", Component: ShowAppDetails },
//       {path: "projectDetails/:id",Component: ProjectDetails},
//       {path: "/Contact", Component:Contact}
//     ],
//   },
// ]);

// export default router;

import { createBrowserRouter } from "react-router";
import MainLayout from "../Layout/MainLayout";

import Home from "../Pages/Home/Home";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import Apps from "../Pages/Apps/Apps";
import Installation from "../Pages/Installation/Installation";

import About from "../Components/About/About";
import Skills from "../Components/Skills/Skils";
import Projects from "../Components/Projects/Projects";
import ProjectDetails from "../Components/ProjectDetails/ProjectDetails";
import Contact from "../Components/Contact/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage />,
    children: [
      { index: true, Component: Home },

      { path: "about", Component: About },
      { path: "skills", Component: Skills },
      { path: "contact", Component: Contact },

      { path: "projects", Component: Projects },
      { path: "projects/:id", Component: ProjectDetails },
    ],
  },
]);

export default router;