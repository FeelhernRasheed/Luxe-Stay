import { useState } from 'react';
import { Link as RouterLink, Navigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Link,
} from '@mui/material';
import { CalendarMonth, LocationOn, SearchOff } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useBooking } from '../../context/BookingContext';
import { formatPrice, formatDate } from '../../utils/formatters';

const statusColor = {
  confirmed: 'success',
  pending: 'warning',
  cancelled: 'error',
};

export default function MyBookings() {
  const { user, isAuthenticated } = useAuth();
  const { bookings, cancelBooking } = useBooking();
  const [tab, setTab] = useState(0);
  const [cancelId, setCancelId] = useState(null);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const now = new Date();
  const userBookings = bookings.filter((b) => b.userId === user.id);

  const upcoming = userBookings.filter(
    (b) => b.status !== 'cancelled' && new Date(b.checkOut) >= now
  );
  const past = userBookings.filter(
    (b) => b.status !== 'cancelled' && new Date(b.checkOut) < now
  );
  const cancelled = userBookings.filter((b) => b.status === 'cancelled');

  const tabs = [upcoming, past, cancelled];

  const handleCancel = () => {
    if (cancelId) {
      cancelBooking(cancelId);
      setCancelId(null);
    }
  };

  return (
    <Box sx={{ py: 4, px: { xs: 2, md: 4 }, maxWidth: 1000, mx: 'auto' }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        My Bookings
      </Typography>

      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label={`Upcoming (${upcoming.length})`} />
        <Tab label={`Past (${past.length})`} />
        <Tab label={`Cancelled (${cancelled.length})`} />
      </Tabs>

      {tabs[tab].length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <SearchOff sx={{ fontSize: 72, color: 'text.disabled', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No {['upcoming', 'past', 'cancelled'][tab]} bookings
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={3}>
            {tab === 0
              ? 'Ready to book your next luxury stay?'
              : tab === 1
              ? 'Your completed stays will appear here.'
              : 'You have no cancelled bookings.'}
          </Typography>
          {tab === 0 && (
            <Button component={RouterLink} to="/search" variant="contained">
              Browse Properties
            </Button>
          )}
        </Box>
      ) : (
        <Grid container spacing={3}>
          {tabs[tab].map((booking) => (
            <Grid item xs={12} key={booking.id}>
              <Card sx={{ display: { md: 'flex' }, overflow: 'hidden' }}>
                <CardMedia
                  component="img"
                  sx={{ width: { md: 260 }, height: { xs: 180, md: 'auto' }, objectFit: 'cover' }}
                  image={booking.propertyImage}
                  alt={booking.propertyName}
                />
                <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography variant="h6" fontWeight={600}>
                        {booking.propertyName}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                        <LocationOn fontSize="small" />
                        <Typography variant="body2">{booking.propertyLocation}</Typography>
                      </Box>
                    </Box>
                    <Chip
                      label={booking.status}
                      color={statusColor[booking.status] || 'default'}
                      size="small"
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                    <CalendarMonth fontSize="small" />
                    <Typography variant="body2">
                      {formatDate(booking.checkIn)} → {formatDate(booking.checkOut)} · {booking.nights} night{booking.nights > 1 ? 's' : ''}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto', pt: 1 }}>
                    <Typography variant="h6" fontWeight={700} color="primary">
                      {formatPrice(booking.total)}
                    </Typography>
                    {tab === 0 && booking.status !== 'cancelled' && (
                      <Button
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => setCancelId(booking.id)}
                      >
                        Cancel
                      </Button>
                    )}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <Dialog open={!!cancelId} onClose={() => setCancelId(null)} maxWidth="xs" fullWidth>
        <DialogTitle>Cancel Booking?</DialogTitle>
        <DialogContent>
          <Typography color="text.secondary">
            Are you sure you want to cancel this booking? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setCancelId(null)}>Keep Booking</Button>
          <Button variant="contained" color="error" onClick={handleCancel}>
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
