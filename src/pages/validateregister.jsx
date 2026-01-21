// import * as yup from "yup";
const validateRegister = (name, value) => {
  switch (name) {
    case "username":
      if (!value) {
        return "Required Username!";
      }
      if (value.length < 2) {
        return "Atleast 2 character required!";
      }
      return null;
    case "age":
      if (!value) {
        return "Required age!";
      }
      if (value < 18) {
        return "Age should be greater than 18";
      }
      return null;
    default:
      return null;
  }
};

// Helper to check if DOB makes user 18+
const isAdult = (date) => {
  const today = new Date();
  const adultDate = new Date(date);
  adultDate.setFullYear(adultDate.getFullYear() + 18);
  return adultDate <= today;
};

export const Registerschema = yup.object().shape({
  username: yup
    .string()
    .required("Username is required")
    .min(2, "Username must be at least 2 characters"),

  password: yup
    .string()
    .required("Password is required")
    .matches(
      /^(?=.*[a-zA-Z])(?=.*\d)[A-Za-z\d]+$/,
      "Password must be alphanumeric"
    ),

  confirmPassword: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("password")], "Passwords must match"),

  age: yup
    .number()
    .typeError("Age must be a number")
    .required("Age is required")
    .min(18, "You must be at least 18 years old"),

  dob: yup
    .date()
    .typeError("Date of Birth must be a valid date")
    .required("Date of Birth is required")
    .test("is-18", "You must be at least 18 years old", isAdult),

  gender: yup.string().optional(),
  skills: yup.string().optional(),
  address: yup.string().optional(),

  agree: yup.boolean().oneOf([true], "You must agree to continue"),
});

export default validateRegister;