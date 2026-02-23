import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import CheckCircleOutline from '@mui/icons-material/CheckCircleOutline';
import { completeOnboarding } from '../../store/slices/onboardingSlice';
import OnboardingLayout from '../../components/OnboardingLayout';

export default function Step4Success() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const profile = useSelector((state) => state.onboarding.profile);
  const songs = useSelector((state) => state.onboarding.songs);

  const handleFinish = () => {
    dispatch(completeOnboarding());
    navigate('/home');
  };

  return (
    <OnboardingLayout stepIndex={4} hideNav>
      <Box sx={{ textAlign: 'center', padding: 2 }}>
        <CheckCircleOutline sx={{ fontSize: 60, color: 'green' }} />

        <Typography variant="h5" sx={{ marginTop: 2 }}>
          You're all set!
        </Typography>

        <Typography color="text.secondary" sx={{ marginBottom: 2 }}>
          Your onboarding is complete. Welcome {profile?.name || 'User'}!
        </Typography>

        {songs.length > 0 && (
          <Box sx={{ textAlign: 'left', marginBottom: 3 }}>
            <Typography variant="subtitle2" color="text.secondary">
              Your favorite songs
            </Typography>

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
          </Box>
        )}

        <Button variant="contained" size="large" onClick={handleFinish}>
          Go to Home
        </Button>
      </Box>
    </OnboardingLayout>
  );
}