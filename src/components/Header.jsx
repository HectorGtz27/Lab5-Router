import {AppBar, Toolbar, Typography, Button, Stack} from "@mui/material"
import { NavLink, useLocation } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import DashboardIcon from "@mui/icons-material/Dashboard";
import LogoutIcon from "@mui/icons-material/Logout";


function Header ({onLogout}) {
    const { pathname } = useLocation();
    const isActive = (to) => (pathname === to ? "contained" : "text");

    return (
    <AppBar position="static">
        <Toolbar>
            <Typography variant="h6" sx={{flexGrow: 1}}>
                LAB 5 HECTOR GUTIERREZ
            </Typography>
            <Stack direction="row" spacing={1}>
                <Button 
                component={NavLink}
                to="/home-page"
                variant={isActive("/home-page")}
                color="inherit"
                startIcon={<HomeIcon />}
                >
                    Home
                </Button>
                <Button 
                component={NavLink}
                to="/dashboard"
                variant={isActive("/dashboard")}
                color="inherit"
                startIcon={<DashboardIcon />}
                >
                    Dashboard
                </Button>
                <Button 
                onClick={onLogout}
                variant="outlined"
                color="inherit"
                startIcon={<LogoutIcon />}
                >
                    Logout
                </Button>
            </Stack>
        </Toolbar>

        
    </AppBar>
    )
}

export default Header;