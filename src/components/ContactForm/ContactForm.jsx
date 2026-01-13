import { ErrorMessage, Field, Form, Formik } from "formik";
import styles from "./ContactForm.module.css";
import * as Yup from "yup";

const ContactForm = ({ value, onCreate }) => {
  const validationSchema = Yup.object({
    name: Yup.string().min(3, "Too short!").max(50).required("Required!"),
    number: Yup.string().min(3, "Too Short!").max(50).required("Required!"),
  });

  const handleSubmit = (values, actions) => {
    const newContact = {
      id: crypto.randomUUID(),
      name: values.name,
      number: values.number,
    };

    onCreate([...value, newContact]);
    localStorage.setItem("contacts", JSON.stringify([...value, newContact]));
    actions.resetForm();
  };

  return (
    <div className={styles.contactBox}>
      <Formik
        initialValues={{ name: "", number: "" }}
        onSubmit={handleSubmit}
        validationSchema={validationSchema}
      >
        <Form>
          <label>
            Name
            <br />
            <Field
              type="text"
              name="name"
              className={styles.contactInput}
            ></Field>
            <ErrorMessage
              name="name"
              component="span"
              className={styles.error}
            />
          </label>
          <br />
          <label>
            Number
            <br />
            <Field
              type="text"
              name="number"
              className={styles.contactInput}
            ></Field>
            <ErrorMessage
              name="number"
              component="span"
              className={styles.error}
            />
          </label>
          <br />
          <br />
          <button type="submit">Add contact</button>
        </Form>
      </Formik>
    </div>
  );
};

export default ContactForm;
