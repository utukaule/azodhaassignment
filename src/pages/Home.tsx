import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { logout } from '../store/slices/authSlice';

export default function Home() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const profile = useSelector((state) => state.onboarding.profile);
  const songs = useSelector((state) => state.onboarding.songs);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Paper sx={{ p: 4, maxWidth: 480, width: '100%' }}>
        <Typography variant="h4" gutterBottom>
          Welcome {profile?.name || 'User'}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          Onboarding completed successfully.
        </Typography>

        {songs?.length > 0 && (
          <>
            <Typography variant="subtitle1">Your Favorite Songs</Typography>

            <List>
              {songs.map((song) => (
                <ListItem key={song.id}>
                  <ListItemText
                    primary={song.title}
                    secondary={song.artist}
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