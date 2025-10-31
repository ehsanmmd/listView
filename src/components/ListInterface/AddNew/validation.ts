import * as yup from "yup";

const schema = yup.object().shape({
  title: yup
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(50, "Title must be less than 50 characters")
    .required("Title is required"),
  subtitle: yup
    .string()
    .min(3, "Subtitle must be at least 3 characters")
    .max(500, "Subtitle must be less than 500 characters")
    .required("Subtitle is required"),
});

export default schema;
