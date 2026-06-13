import React from 'react'

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from 'yup';
import axios from "axios";


function Registrations() {
 const initialValues = {

    username: "",
    password: ""
  };

  // Validation schema
  const validationSchema = Yup.object({

    username: Yup.string()
      .min(3, "Username must be at least 3 characters")
      .max(15, "Username cannot exceed 15 characters")
      .required("Username is required"),
      password: Yup.string().min(4).max(30).required("Password is required")

  });

  const register = (data) => {
    axios.post("http://localhost:3001/auth", data).then((response) => {
      console.log(response.data);
    });
  };



  return (
    <div className="registrationPage">
      <Formik initialValues={initialValues} onSubmit={register} validationSchema={validationSchema}>
        <Form className="formContainer">
          <label>Username:</label>
          <ErrorMessage name="username" component="span" />
          <Field
            id="inputCreatePost"
            name="username"
            placeholder="(Ex. John231)"
          />

          <label>Password:</label>
          <ErrorMessage name="password" component="span" />
          <Field
            type="password"
            id="inputCreatePost"
            name="password"
            placeholder="Your Password..."
          />

          <button type="submit">Register</button>
        </Form>
      </Formik>
    </div>
  )
}

export default Registrations