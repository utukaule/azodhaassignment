import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import DeleteOutline from "@mui/icons-material/DeleteOutline";
import { setSongs, nextStep } from "../../store/slices/onboardingSlice";
import OnboardingLayout from "../../components/OnboardingLayout";

function generateId() {
  return Math.random().toString(36).substring(2);
}

function Step2FavoriteSongs() {
  const dispatch = useDispatch();
  const { songs } = useSelector((state) => state.onboarding);

  // Local state for song list
  const [songList, setSongList] = useState(
    songs.length > 0
      ? songs.map((s) => ({ title: s.title, artist: s.artist || "" }))
      : [{ title: "", artist: "" }]
  );

  // Handle input change
  const handleChange = (index, field, value) => {
    const updated = [...songList];
    updated[index][field] = value;
    setSongList(updated);
  };

  // Add new row
  const addSong = () => {
    setSongList([...songList, { title: "", artist: "" }]);
  };

  // Remove row
  const removeSong = (index) => {
    const updated = songList.filter((_, i) => i !== index);
    setSongList(updated.length ? updated : [{ title: "", artist: "" }]);
  };

  // Next step
  const handleNext = () => {
    const validSongs = songList.filter((s) => s.title.trim() !== "");
    if (validSongs.length === 0) return;

    const newSongs = validSongs.map((s) => ({
      id: generateId(),
      title: s.title.trim(),
      artist: s.artist.trim(),
    }));

    dispatch(setSongs(newSongs));
    dispatch(nextStep());
  };

  const canGoNext = songList.some((s) => s.title.trim() !== "");

  return (
    <OnboardingLayout stepIndex={2} canGoNext={canGoNext} onNext={handleNext}>
      <Typography variant="h6" gutterBottom>
        Favorite Songs
      </Typography>

      <Typography variant="body2" sx={{ mb: 2 }}>
        Add one or more of your favorite songs.
      </Typography>

      {songList.map((song, index) => (
        <Box
          key={index}
          sx={{ display: "flex", gap: 1, mb: 2, alignItems: "center" }}
        >
          <TextField
            label="Song title"
            value={song.title}
            onChange={(e) =>
              handleChange(index, "title", e.target.value)
            }
            size="small"
            sx={{ flex: 1 }}
          />

          <TextField
            label="Artist"
            value={song.artist}
            onChange={(e) =>
              handleChange(index, "artist", e.target.value)
            }
            size="small"
            sx={{ flex: 1 }}
          />

          <IconButton
            color="error"
            onClick={() => removeSong(index)}
            disabled={songList.length <= 1}
          >
            <DeleteOutline />
          </IconButton>
        </Box>
      ))}

      <Button variant="outlined" onClick={addSong}>
        Add another song
      </Button>
    </OnboardingLayout>
  );
}

export default Step2FavoriteSongs;