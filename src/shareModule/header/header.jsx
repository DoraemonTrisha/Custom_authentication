import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { NavLink, useNavigate } from "react-router-dom";
import { Box, List, ListItem } from "@mui/material";

export default function Header({ setIsLoggedIn }) {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("first_name");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/blog", label: "Blog" },
  ];

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          Logo
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          <List sx={{ display: "flex", gap: 2 }}>
            {navLinks.map((link) => (
              <ListItem key={link.path} sx={{ display: "inline", padding: 0 }}>
                <NavLink
                  to={link.path}
                  style={({ isActive }) => ({
                    color: isActive ? "orange" : "white",
                    textDecoration: "none",
                  })}
                >
                  {link.label}
                </NavLink>
              </ListItem>
            ))}
          </List>

          {!isLoggedIn ? (
            <>
              <Button color="inherit" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button color="inherit" onClick={() => navigate("/register")}>
                Register
              </Button>
            </>
          ) : (
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}
