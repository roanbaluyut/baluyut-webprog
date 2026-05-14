import React, { useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
import { styled, useTheme, alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import MuiDrawer from "@mui/material/Drawer";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import CssBaseline from "@mui/material/CssBaseline";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import InputBase from "@mui/material/InputBase";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssessmentIcon from "@mui/icons-material/Assessment";
import PeopleIcon from "@mui/icons-material/People";
import Button from "@mui/material/Button";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import ArticleIcon from "@mui/icons-material/Article";

const drawerWidth = 240;

const dashboardNavItems = [
  {
    label: "Dashboard",
    title: "Dashboard",
    to: "/dashboard",
    icon: DashboardIcon,
  },
  {
    label: "Reports",
    title: "Reports",
    to: "/dashboard/reports",
    icon: AssessmentIcon,
  },
  {
    label: "Users",
    title: "Dashboard",
    to: "/dashboard/users",
    icon: PeopleIcon,
  },
  {
    label: "Articles",
    title: "Dashboard",
    to: "/dashboard/dasharticles",
    icon: ArticleIcon,
  },
];

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: "#18181b",
  borderBottom: "2px solid rgba(244,244,245,0.95)",
  backdropFilter: "blur(6px)",
  boxShadow: "none",
}));

const Drawer = styled(MuiDrawer)(({ theme, open }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",

  "& .MuiDrawer-paper": {
    backgroundColor: "#18181b",
    color: "#f4f4f5",
    borderRight: "1px solid rgba(244,244,245,0.15)",
  },

  ...(open && {
    ...openedMixin(theme),
    "& .MuiDrawer-paper": openedMixin(theme),
  }),

  ...(!open && {
    ...closedMixin(theme),
    "& .MuiDrawer-paper": closedMixin(theme),
  }),
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: "999px",
  border: "2px solid rgba(244,244,245,0.2)",
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: "100%",
  backgroundColor: "transparent",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(3),
    width: "auto",
  },
  "&:hover": {
    borderColor: "rgba(244,244,245,0.95)",
  },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "#f4f4f5",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1),
    width: "100%",
    fontSize: "12px",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
  },
}));

const getPageTitle = (pathname) =>
  dashboardNavItems.find(({ to }) => to === pathname)?.title ?? "Welcome";

const DashLayout = () => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);
  const navigate = useNavigate();

  const type = location.state?.type;
  if (location.pathname === '/dashboard/users' && type && type !== 'admin') {
      return <Navigate to="/dashboard" state={location.state} />;
  }

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <>
      <Box sx={{ display: "flex", minHeight: "100vh" }}>
        <CssBaseline />

        <AppBar position="fixed">
          <Toolbar>
            <IconButton
              onClick={open ? handleDrawerClose : handleDrawerOpen}
              edge="start"
              sx={{ marginRight: 5, color: "#f4f4f5" }}
            >
              {open ? <MenuOpenIcon /> : <MenuIcon />}
            </IconButton>

            <Typography
              variant="h6"
              sx={{
                flexGrow: 1,
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#f4f4f5",
              }}
            >
              {pageTitle}
            </Typography>

            <Search>
              <SearchIconWrapper />
              <StyledInputBase placeholder="Search…" />
            </Search>

            <Button
              onClick={handleLogout}
              sx={{
                borderRadius: "999px",
                px: 2,
                py: 1,
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.2em",
                color: "#a1a1aa",

                "&:hover": {
                  border: "2px solid #ffffff",
                },
              }}
            >
              Logout
            </Button>
          </Toolbar>
        </AppBar>

        <Drawer variant="permanent" open={open}>
          <DrawerHeader>
            <IconButton onClick={handleDrawerClose} sx={{ color: "#f4f4f5" }}>
              {theme.direction === "rtl" ? (
                <ChevronRightIcon />
              ) : (
                <ChevronLeftIcon />
              )}
            </IconButton>
          </DrawerHeader>

          <Divider />

          <List>
            {dashboardNavItems
            .filter(item => 
                (item.to !== '/dashboard/users' && item.to !== '/dashboard/articles') 
                || type === 'admin'
            )
            .map((item) => (
              <ListItem key={item.to} disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  component={Link}
                  to={item.to}
                  state={location.state} 
                  selected={location.pathname === item.to}
                  sx={{
                    minHeight: 48,
                    px: 2.5,
                    mx: 1,
                    my: 0.5,
                    justifyContent: open ? "initial" : "center",

                    borderRadius: "999px",
                    border: "2px solid transparent",

                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    fontSize: "11px",
                    fontWeight: 600,

                    color:
                      location.pathname === item.to
                        ? "#18181b"
                        : "#a1a1aa",

                    backgroundColor:
                      location.pathname === item.to
                        ? "#f4f4f5"
                        : "transparent",

                    "&:hover": {
                      borderColor: "rgba(244,244,245,0.95)",
                      backgroundColor: "#18181b",
                      color: "#f4f4f5",
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: open ? 3 : "auto",
                      justifyContent: "center",
                      color: "inherit",
                    }}
                  >
                    <item.icon />
                  </ListItemIcon>

                  <ListItemText
                    primary={item.label}
                    sx={{ opacity: open ? 1 : 0 }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>

        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <DrawerHeader />
          <Outlet />
        </Box>
      </Box>
    </>
  );
};

export default DashLayout;
