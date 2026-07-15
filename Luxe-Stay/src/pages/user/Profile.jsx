import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  TextField,
  Button,
  Grid,
  Divider,
  Chip,
  IconButton,
} from '@mui/material';
import { Edit, Save, CreditCard, FavoriteBorder } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useBooking } from '../../context/BookingContext';
import { formatDate, formatPrice } from '../../utils/formatters';

const dummyCards = [
  { id: 1, type: 'Visa', last4: '4242', expiry: '12/26' },
  { id: 2, type: 'Mastercard', last4: '8888', expiry: '09/27' },
];

export default function Profile() {
  const { user, isAuthenticated } = useAuth();
  const { properties } = useBooking();
  const savedProperties = properties?.slice(0, 3) || [];
  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 }, maxWidth: 900, mx: 'auto' }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        My Profile
      </Typography>

      <Card sx={{ mb: 4 }}>
        <CardContent sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, alignItems: 'center' }}>
          <Avatar
            src={user.avatar}
            alt={user.name}
            sx={{ width: 100, height: 100, fontSize: 40 }}
          />
          <Box sx={{ flex: 1, width: '100%' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h5" fontWeight={600}>
                {editMode ? 'Edit Profile' : user.name}
              </Typography>
              <IconButton onClick={() => setEditMode(!editMode)}>
                {editMode ? <Save /> : <Edit />}
              </IconButton>
            </Box>
            {editMode ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  fullWidth
                  label="Name"
                  size="small"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <TextField
                  fullWidth
                  label="Phone"
                  size="small"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <Button variant="contained" size="small" sx={{ alignSelf: 'flex-start' }} onClick={() => setEditMode(false)}>
                  Save Changes
                </Button>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant="body2" color="text.secondary">
                  {user.email}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Phone: {user.phone || 'Not provided'}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Member since {formatDate(user.joinDate)}
                </Typography>
                <Chip label={user.role} size="small" sx={{ mt: 1, alignSelf: 'flex-start', textTransform: 'capitalize' }} />
              </Box>
            )}
          </Box>
        </CardContent>
      </Card>

      <Typography variant="h5" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <FavoriteBorder /> Saved Properties
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {savedProperties.map((p) => (
          <Grid item xs={12} sm={6} md={4} key={p.id}>
            <Card>
              <CardContent>
                <Typography variant="subtitle1" fontWeight={600}>{p.name}</Typography>
                <Typography variant="body2" color="text.secondary">{p.location}</Typography>
                <Typography variant="body2" fontWeight={600} color="primary" sx={{ mt: 1 }}>
                  {formatPrice(p.pricePerNight)}/night
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Typography variant="h5" fontWeight={600} gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <CreditCard /> Payment Methods
      </Typography>
      <Grid container spacing={2}>
        {dummyCards.map((card) => (
          <Grid item xs={12} sm={6} key={card.id}>
            <Card>
              <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={600}>{card.type}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    •••• •••• •••• {card.last4}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  Exp: {card.expiry}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
