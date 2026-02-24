// components/Home.tsx
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Paper from "@mui/material/Paper";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { logout } from "../store/slices/authSlice";
import { useAppSelector, useAppDispatch } from "../store/slices/hooks";

export default function Home() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const profile = useAppSelector((state) => state.onboarding.profile);
  const songs = useAppSelector((state) => state.onboarding.songs);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Paper elevation={3} sx={{ p: 4, maxWidth: 400, width: "100%" }}>
        <Typography variant="h4" align="center">
          Welcome {profile?.name || "User"}
        </Typography>

        <Typography align="center">
          Onboarding completed successfully.
        </Typography>

        {songs?.length > 0 && (
          <>
            <Typography variant="subtitle1" align="center">
              Your Favorite Songs
            </Typography>

            <List sx={{ p: 0 }}>
              {songs.map((song) => (
                <ListItem key={song.id} sx={{ py: 0.5 }}>
                  <ListItemText
                    primary={song.title}
                    secondary={song.artist}
                    sx={{ textAlign: "center" }}
                  />
                </ListItem>
              ))}
            </List>
          </>
        )}

        <Button variant="outlined" fullWidth onClick={handleLogout}>
          Logout
        </Button>
      </Paper>
    </Box>
  );
}
