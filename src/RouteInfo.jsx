export const CommonLinks = [
  {
    linkname: "Home",
    linkurl: "home",
  },
  {
    linkname: "About",
    linkurl: "about",
  },
  {
    linkname: "Contact",
    linkurl: "contact",
  },
];

export const LoggedLinks = [
    {
        linkname: "Logout",
        linkurl: "/logout"
    },
    {
        linkname: "Profile",
        linkurl: "/"
    }
]

export const AdminLinks = [
  ...CommonLinks,
  ...LoggedLinks,
  {
    linkname: "Add Product",
    linkurl: "/",
  },
  {
    linkname: "Manage Users",
    linkurl: "/",
  },
  {
    linkname: "Orders",
    linkurl: "/",
  },
];

export const UserLinks = [
  ...CommonLinks,
  ...LoggedLinks,
  {
    linkname: "Shop",
    linkurl: "/",
  },
  {
    linkname: "My Orders",
    linkurl: "/",
  },
];

export const GuestLinks = [
  ...CommonLinks,
  {
    linkname: "Login",
    linkurl: "login",
  },
  {
    linkname: "Register",
    linkurl: "register",
  },
];
