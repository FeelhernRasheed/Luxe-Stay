import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  TextField,
  Button,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
} from '@mui/material';
import { Hotel, LocationOn, CalendarMonth, People } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useBooking } from '../../context/BookingContext';
import { formatPrice, formatDate, calculateNights } from '../../utils/formatters';

export default function Checkout() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const { properties, addBooking } = useBooking();

  const checkIn = searchParams.get('checkIn');
  const checkOut = searchParams.get('checkOut');
  const guests = parseInt(searchParams.get('guests')) || 2;

  const property = properties.find((p) => p.id === id);
  const nights = checkIn && checkOut ? calculateNights(checkIn, checkOut) : 1;
  const subtotal = property ? property.price * nights : 0;
  const serviceFee = Math.round(subtotal * 0.1);
  const total = subtotal + serviceFee;

  const [successOpen, setSuccessOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { cardNumber: '', expiry: '', cvv: '', cardName: '' },
  });

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (!property) {
    return (
      <Box sx={{ textAlign: 'center', py: 10 }}>
        <Hotel sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h5" color="text.secondary">
          Property not found
        </Typography>
      </Box>
    );
  }

  const onSubmit = () => {
    addBooking({
      id: `bk-${Date.now()}`,
      userId: user.id,
      propertyId: property.id,
      propertyName: property.name,
      propertyImage: property.image,
      propertyLocation: property.location,
      checkIn,
      checkOut,
      guests,
      nights,
      subtotal,
      serviceFee,
      total,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    });
    setSuccessOpen(true);
  };

  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 }, maxWidth: 1100, mx: 'auto' }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Checkout
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Card sx={{ mb: 3 }}>
            <CardMedia
              component="img"
              height={220}
              image={property.image}
              alt={property.name}
              sx={{ objectFit: 'cover' }}
            />
            <CardContent>
              <Typography variant="h5" fontWeight={600}>{property.name}</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5, color: 'text.secondary' }}>
                <LocationOn fontSize="small" />
                <Typography variant="body2">{property.location}</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 3, mt: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <CalendarMonth fontSize="small" color="action" />
                  <Typography variant="body2">{formatDate(checkIn)} → {formatDate(checkOut)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <People fontSize="small" color="action" />
                  <Typography variant="body2">{guests} guests</Typography>
                </Box>
              </Box>
              <Chip label={`${nights} night${nights > 1 ? 's' : ''}`} size="small" sx={{ mt: 2 }} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Price Breakdown
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">{formatPrice(property.price)} × {nights} nights</Typography>
                <Typography variant="body2">{formatPrice(subtotal)}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2">Service fee (10%)</Typography>
                <Typography variant="body2">{formatPrice(serviceFee)}</Typography>
              </Box>
              <Divider sx={{ my: 1.5 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="h6" fontWeight={700}>Total</Typography>
                <Typography variant="h6" fontWeight={700} color="primary">
                  {formatPrice(total)}
                </Typography>
              </Box>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Payment Details
              </Typography>
              <Box component="form" onSubmit={handleSubmit(onSubmit)}>
                <TextField
                  fullWidth
                  label="Cardholder Name"
                  margin="normal"
                  {...register('cardName', { required: 'Name is required' })}
                  error={!!errors.cardName}
                  helperText={errors.cardName?.message}
                />
                <TextField
                  fullWidth
                  label="Card Number"
                  placeholder="1234 5678 9012 3456"
                  margin="normal"
                  {...register('cardNumber', { required: 'Card number is required' })}
                  error={!!errors.cardNumber}
                  helperText={errors.cardNumber?.message}
                  inputProps={{ maxLength: 19 }}
                />
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <TextField
                    fullWidth
                    label="Expiry"
                    placeholder="MM/YY"
                    margin="normal"
                    {...register('expiry', { required: 'Expiry is required' })}
                    error={!!errors.expiry}
                    helperText={errors.expiry?.message}
                    inputProps={{ maxLength: 5 }}
                  />
                  <TextField
                    fullWidth
                    label="CVV"
                    placeholder="123"
                    margin="normal"
                    {...register('cvv', { required: 'CVV is required' })}
                    error={!!errors.cvv}
                    helperText={errors.cvv?.message}
                    inputProps={{ maxLength: 4 }}
                  />
                </Box>

                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  size="large"
                  sx={{ mt: 3, py: 1.5, fontWeight: 600 }}
                >
                  Confirm Booking — {formatPrice(total)}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog open={successOpen} onClose={() => {}} maxWidth="xs" fullWidth>
        <DialogTitle textAlign="center">Booking Confirmed!</DialogTitle>
        <DialogContent>
          <Typography textAlign="center" color="text.secondary">
            Your stay at {property.name} has been booked. Check your email for confirmation details.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button
            variant="contained"
            onClick={() => navigate('/my-bookings')}
          >
            View My Bookings
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
