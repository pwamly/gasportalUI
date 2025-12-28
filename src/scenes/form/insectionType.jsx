import { Box, Button, TextField } from "@mui/material";
import { Formik } from "formik";
import useMediaQuery from "@mui/material/useMediaQuery";
import * as yup from "yup";

const InspectionType = () => {
  const isNonMobile = useMediaQuery("(min-width:600px)");

  const handleFormSubmit = (values) => {
    console.log(values);
  };

  return (
    <div>
      <Formik
        onSubmit={handleFormSubmit}
        initialValues={initialValues}
        validationSchema={checkoutSchema}
      >
        {({
          values,
          errors,
          touched,
          handleBlur,
          handleChange,
          handleSubmit,
        }) => (
          <form onSubmit={handleSubmit}>
            <Box
              display="grid"
              gap={isNonMobile ? "30px" : "16px"}
              gridTemplateColumns={isNonMobile ? "repeat(4, 1fr)" : "1fr"}
            >
              {/* First Name */}
              <TextField
                fullWidth
                variant="filled"
                label="First Name"
                name="firstName"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.firstName}
                error={!!touched.firstName && !!errors.firstName}
                helperText={touched.firstName && errors.firstName}
                sx={{ gridColumn: isNonMobile ? "span 2" : "span 1" }}
              />

              {/* Last Name */}
              <TextField
                fullWidth
                variant="filled"
                label="Last Name"
                name="lastName"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.lastName}
                error={!!touched.lastName && !!errors.lastName}
                helperText={touched.lastName && errors.lastName}
                sx={{ gridColumn: isNonMobile ? "span 2" : "span 1" }}
              />

              {/* Email */}
              <TextField
                fullWidth
                variant="filled"
                label="Email"
                name="email"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.email}
                error={!!touched.email && !!errors.email}
                helperText={touched.email && errors.email}
                sx={{ gridColumn: isNonMobile ? "span 4" : "span 1" }}
              />

              {/* Contact */}
              <TextField
                fullWidth
                variant="filled"
                label="Contact Number"
                name="contact"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.contact}
                error={!!touched.contact && !!errors.contact}
                helperText={touched.contact && errors.contact}
                sx={{ gridColumn: isNonMobile ? "span 4" : "span 1" }}
              />

              {/* Address 1 */}
              <TextField
                fullWidth
                variant="filled"
                label="Address 1"
                name="address1"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.address1}
                error={!!touched.address1 && !!errors.address1}
                helperText={touched.address1 && errors.address1}
                sx={{ gridColumn: isNonMobile ? "span 4" : "span 1" }}
              />

              {/* Address 2 */}
              <TextField
                fullWidth
                variant="filled"
                label="Address 2"
                name="address2"
                onBlur={handleBlur}
                onChange={handleChange}
                value={values.address2}
                error={!!touched.address2 && !!errors.address2}
                helperText={touched.address2 && errors.address2}
                sx={{ gridColumn: isNonMobile ? "span 4" : "span 1" }}
              />
            </Box>

            <Box display="flex" justifyContent="flex-end" mt="20px" gap={2}>
              <Button type="submit" color="secondary" variant="contained">
                Next
              </Button>
              <Button type="submit" color="secondary" variant="contained">
                Back
              </Button>
            </Box>
          </form>
        )}
      </Formik>
    </div>
  );
};
const phoneRegExp =
  /^((\+[1-9]{1,4}[ -]?)|(\([0-9]{2,3}\)[ -]?)|([0-9]{2,4})[ -]?)*?[0-9]{3,4}[ -]?[0-9]{3,4}$/;

const checkoutSchema = yup.object().shape({
  firstName: yup.string().required("required"),
  lastName: yup.string().required("required"),
  email: yup.string().email("invalid email").required("required"),
  contact: yup
    .string()
    .matches(phoneRegExp, "Phone number is not valid")
    .required("required"),
  address1: yup.string().required("required"),
  address2: yup.string().required("required"),
});

const initialValues = {
  firstName: "",
  lastName: "",
  email: "",
  contact: "",
  address1: "",
  address2: "",
};

export default InspectionType;
