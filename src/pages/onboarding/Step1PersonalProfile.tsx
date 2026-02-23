import { useDispatch, useSelector } from 'react-redux';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import type { RootState } from '../../store';
import { setProfile, nextStep } from '../../store/slices/onboardingSlice';
import OnboardingLayout from '../../components/OnboardingLayout';
import { useRef } from 'react';

const schema = Yup.object({
  name: Yup.string().required('Name is required').trim(),
  age: Yup.string()
    .required('Age is required')
    .matches(/^\d+$/, 'Age must be a number')
    .test('min', 'Age must be at least 1', (v) => (v ? parseInt(v, 10) >= 1 : false))
    .test('max', 'Age must be at most 150', (v) => (v ? parseInt(v, 10) <= 150 : false)),
  email: Yup.string().email('Invalid email').required('Email is required').trim(),
});

export default function Step1PersonalProfile() {
  const dispatch = useDispatch();
  const { profile } = useSelector((s: RootState) => s.onboarding);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formik = useFormik({
    initialValues: {
      name: profile.name,
      age: profile.age,
      email: profile.email,
    },
    validationSchema: schema,
    onSubmit: (values) => {
      dispatch(
        setProfile({
          name: values.name,
          age: values.age,
          email: values.email,
        })
      );
    },
  });

  const handlePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      dispatch(setProfile({ profilePicture: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleNext = () => {
    formik.handleSubmit();
    if (formik.isValid && Object.keys(formik.errors).length === 0) {
      dispatch(
        setProfile({
          name: formik.values.name,
          age: formik.values.age,
          email: formik.values.email,
        })
      );
      dispatch(nextStep());
    }
  };

  const isValid =
    formik.values.name.trim() !== '' &&
    formik.values.age.trim() !== '' &&
    /^\d+$/.test(formik.values.age) &&
    formik.values.email.trim() !== '' &&
    !formik.errors.email;

  return (
    <OnboardingLayout stepIndex={1} canGoNext={isValid}  onNext={handleNext}>
      <Typography variant="h6" gutterBottom>
        Personal Profile
      </Typography>
      <Box component="form" noValidate sx={{
    mt: 2,
    
  }}>
        <TextField
          fullWidth
          label="Name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.name && Boolean(formik.errors.name)}
          helperText={formik.touched.name && formik.errors.name}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Age"
          name="age"
          type="text"
          inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
          value={formik.values.age}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.age && Boolean(formik.errors.age)}
          helperText={formik.touched.age && formik.errors.age}
          margin="normal"
        />
        <TextField
          fullWidth
          label="Email"
          name="email"
          type="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email && Boolean(formik.errors.email)}
          helperText={formik.touched.email && formik.errors.email}
          margin="normal"
        />
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Profile picture
          </Typography>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePictureChange}
            style={{ display: 'none' }}
          />
          <Button
            variant="outlined"
            component="span"
            onClick={() => fileInputRef.current?.click()}
          >
            Choose image
          </Button>
          {profile.profilePicture && (
            <Box sx={{ mt: 1 }}>
              <img
                src={profile.profilePicture}
                alt="Profile"
                style={{ maxWidth: 120, maxHeight: 120, borderRadius: 8 }}
              />
            </Box>
          )}
        </Box>
      </Box>
    </OnboardingLayout>
  );
}
