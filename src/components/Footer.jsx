import { Box, Typography, Stack, IconButton } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        py: 2,
        textAlign: "center",
        backgroundColor: "#f5f5f5",
        borderTop: "1px solid #ddd",
      }}
    >
      <Typography variant="body2" color="text.secondary">
        © {new Date().getFullYear()} LAB 5 HECTOR GUTIERREZ. All rights reserved.
      </Typography>
        <Stack direction="row" justifyContent="center" spacing={1}>
        <IconButton color="inherit" size="small">
          <GitHubIcon />
        </IconButton>
        <IconButton color="inherit" size="small">
          <TwitterIcon />
        </IconButton>
        <IconButton color="inherit" size="small">
          <FacebookIcon />
        </IconButton>
      </Stack>
    </Box>
  );
}

export default Footer;
