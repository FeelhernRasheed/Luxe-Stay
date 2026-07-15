import { createContext, useState, useCallback, useContext } from 'react';
import { bookings as initialBookings } from '../constants/bookings';
import { properties as initialProperties } from '../constants/properties';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState(initialBookings);
  const [properties, setProperties] = useState(initialProperties);

  const addBooking = useCallback((booking) => {
    const newBooking = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      ...booking,
    };
    setBookings((prev) => [...prev, newBooking]);
    return newBooking;
  }, []);

  const cancelBooking = useCallback((id) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b))
    );
  }, []);

  const updateProperty = useCallback((id, updates) => {
    setProperties((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  }, []);

  const addProperty = useCallback((property) => {
    const newProperty = {
      id: Date.now(),
      ...property,
    };
    setProperties((prev) => [...prev, newProperty]);
    return newProperty;
  }, []);

  const deleteProperty = useCallback((id) => {
    setProperties((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return (
    <BookingContext.Provider
      value={{
        bookings,
        properties,
        addBooking,
        cancelBooking,
        updateProperty,
        addProperty,
        deleteProperty,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
}
