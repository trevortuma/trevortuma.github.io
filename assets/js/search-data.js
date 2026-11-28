// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-home",
    title: "Home",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-research",
          title: "Research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-measures",
          title: "Measures",
          description: "Survey measures of students&#39; mentoring experiences developed by Dr. Tuma and colleagues for use in research, evaluation, and educational practice.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/measures/";
          },
        },{id: "nav-consulting",
          title: "Consulting",
          description: "I work with programs, departments, and research teams in higher education that want to evaluate their efforts, strengthen mentoring, or analyze educational data. I offer consulting in three areas.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/consulting/";
          },
        },{id: "nav-teaching",
          title: "Teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-contact",
          title: "Contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },];
