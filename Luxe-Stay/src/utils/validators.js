import * as Yup from "yup";

export const loginSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export const registerSchema = Yup.object().shape({
  name: Yup.string().required("Name is required"),
  email: Yup.string().email("Invalid email address").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Please confirm your password"),
});

export const bookingSchema = Yup.object().shape({
  checkIn: Yup.date().required("Check-in date is required"),
  checkOut: Yup.date()
    .min(Yup.ref("checkIn"), "Check-out must be after check-in")
    .required("Check-out date is required"),
  guests: Yup.number()
    .min(1, "At least 1 guest required")
    .max(10, "Maximum 10 guests allowed")
    .required("Number of guests is required"),
});

export const propertySchema = Yup.object().shape({
  name: Yup.string().required("Property name is required"),
  description: Yup.string().required("Description is required"),
  price: Yup.number()
    .positive("Price must be positive")
    .required("Price is required"),
  location: Yup.string().required("Location is required"),
});
