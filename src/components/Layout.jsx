import Header from "./Header";
import { Box, Container } from "@mui/material";
import Footer from "./Footer"

function Layout ({children, onLogout}) {
    return (
        <Box
        sx={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100dvh",
        }}
        >
            <Header onLogout={onLogout}/>
            <Container sx={{flexGrow: 1, py:3}}>{children}</Container>
            <Footer />
        </Box>

    )
}

export default Layout