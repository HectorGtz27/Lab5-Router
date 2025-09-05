import { use, useState } from 'react'
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Stack,
} from "@mui/material";


function Login ({onLogin}) {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    
    const handleLogin = (e) => {
        e.preventDefault();
        if (username === "hector" && password === "1234"){
            onLogin()
        } else (
            alert("Wrong username or password")
        )
    }

    return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        p: 2,
      }}
    >
        <Card sx={{width: "100%", maxWidth: 420}}>
            <CardContent>
                <Box component="form" onSubmit={handleLogin}>
                    <Stack spacing={2}>
                        <TextField
                            label="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            fullWidth
                            required
                            autoFocus
                        />
                        <TextField
                            label="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            fullWidth
                            required
                            autoFocus
                        />
            <Button type="submit" variant="contained" size="large">
                Login
            </Button>
            </Stack>
            </Box>
            </CardContent>
           </Card> 
        </Box>
        
    )

}

export default Login;