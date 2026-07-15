import { useState, useMemo } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { Cancel } from '@mui/icons-material';
import { useBooking } from '../../context/BookingContext';
import { users } from '../../constants/users';
import { formatPrice, formatDate } from '../../utils/formatters';

const statusColor = {
  confirmed: 'success',
  pending: 'warning',
  cancelled: 'error',
};

const statusOptions = ['confirmed', 'pending', 'cancelled'];

export default function ManageBookings() {
  const { bookings, properties, cancelBooking, updateProperty } = useBooking();
  const [tab, setTab] = useState(0);
  const [sortKey, setSortKey] = useState('date-desc');
  const [statusChanges, setStatusChanges] = useState({});
  const [cancelDialog, setCancelDialog] = useState(null);

  const getProperty = (id) => properties.find((p) => p.id === id);
  const getUser = (id) => users.find((u) => u.id === id);

  const tabFilters = ['all', 'confirmed', 'pending', 'cancelled'];

  const processedBookings = useMemo(() => {
    let list = [...bookings];

    if (tab > 0) {
      list = list.filter((b) => b.status === tabFilters[tab]);
    }

    list.sort((a, b) => {
      switch (sortKey) {
        case 'date-asc':
          return new Date(a.createdAt) - new Date(b.createdAt);
        case 'date-desc':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'price-asc':
          return a.totalPrice - b.totalPrice;
        case 'price-desc':
          return b.totalPrice - a.totalPrice;
        default:
          return 0;
      }
    });

    return list;
  }, [bookings, tab, sortKey]);

  const handleStatusChange = (bookingId, newStatus) => {
    setStatusChanges((prev) => ({ ...prev, [bookingId]: newStatus }));
    const booking = bookings.find((b) => b.id === bookingId);
    if (booking) {
      updateProperty(booking.propertyId, { status: newStatus });
    }
  };

  const handleConfirmCancel = () => {
    if (cancelDialog) {
      cancelBooking(cancelDialog);
      setCancelDialog(null);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Manage Bookings
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)}>
          <Tab label="All" />
          <Tab label="Confirmed" />
          <Tab label="Pending" />
          <Tab label="Cancelled" />
        </Tabs>
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel>Sort By</InputLabel>
          <Select
            value={sortKey}
            label="Sort By"
            onChange={(e) => setSortKey(e.target.value)}
          >
            <MenuItem value="date-desc">Newest First</MenuItem>
            <MenuItem value="date-asc">Oldest First</MenuItem>
            <MenuItem value="price-desc">Price: High to Low</MenuItem>
            <MenuItem value="price-asc">Price: Low to High</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Booking ID</TableCell>
              <TableCell>Property</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Check-in</TableCell>
              <TableCell>Check-out</TableCell>
              <TableCell>Guests</TableCell>
              <TableCell align="right">Total</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {processedBookings.map((booking) => {
              const property = getProperty(booking.propertyId);
              const user = getUser(booking.userId);
              const displayStatus = statusChanges[booking.id] || booking.status;

              return (
                <TableRow key={booking.id} hover>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600} sx={{ fontFamily: 'monospace' }}>
                      {booking.id}
                    </Typography>
                  </TableCell>
                  <TableCell>{property?.name ?? 'N/A'}</TableCell>
                  <TableCell>{user?.name ?? 'N/A'}</TableCell>
                  <TableCell>{formatDate(booking.checkIn)}</TableCell>
                  <TableCell>{formatDate(booking.checkOut)}</TableCell>
                  <TableCell>{booking.guests}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 600 }}>
                    {formatPrice(booking.totalPrice)}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={displayStatus}
                      color={statusColor[displayStatus] ?? 'default'}
                      size="small"
                      sx={{ textTransform: 'capitalize' }}
                    />
                  </TableCell>
                  <TableCell align="right">
                    <FormControl size="small" sx={{ minWidth: 130, mr: 1 }}>
                      <Select
                        value={displayStatus}
                        onChange={(e) => handleStatusChange(booking.id, e.target.value)}
                        displayEmpty
                        variant="outlined"
                      >
                        {statusOptions.map((s) => (
                          <MenuItem key={s} value={s} disabled={booking.status === 'cancelled'}>
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                    {booking.status !== 'cancelled' && (
                      <Button
                        size="small"
                        color="error"
                        variant="outlined"
                        startIcon={<Cancel />}
                        onClick={() => setCancelDialog(booking.id)}
                      >
                        Cancel
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              );
            })}
            {processedBookings.length === 0 && (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4 }}>
                  <Typography color="text.secondary">No bookings found.</Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={!!cancelDialog} onClose={() => setCancelDialog(null)}>
        <DialogTitle>Cancel Booking</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to cancel booking {cancelDialog}? This cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCancelDialog(null)}>No, Keep It</Button>
          <Button variant="contained" color="error" onClick={handleConfirmCancel}>
            Yes, Cancel Booking
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
