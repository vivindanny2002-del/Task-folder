
import React, { useState } from 'react'
import * as yup from "yup"
import { useFormik } from 'formik'

function Newform() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'developer'
  })

   const schema = yup.object().shape({
    name: yup.string().required("Name is required"),

    email: yup.string().email("Enter a valid email").required("Email is required"),

    role: yup.string()
      .required("Please select a role")
  })

  // Formik
  const formik = useFormik({
    initialValues: formData,
    validationSchema: schema,

    onSubmit: (values) => {
      console.log(values)
      setFormData(values)
    }
  })

  return (
    <>
      <form onSubmit={formik.handleSubmit} noValidate>

        <h2>Contact Form</h2>

        <div>
          <label htmlFor="name">Name: </label>

          <input
            id="name"
            type="text"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.errors.name && formik.touched.name &&
            <div>{formik.errors.name}</div>}
        </div>

        <br />

        <div>
          <label htmlFor="email">Email: </label>

          <input
            id="email"
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />

          {formik.errors.email && formik.touched.email &&
            <div>{formik.errors.email}</div>}
        </div>

        <br />

        <div>
          <label htmlFor="role">Role: </label>

          <select
            id="role"
            name="role"
            value={formik.values.role}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          >
            <option value="developer">Developer</option>
            <option value="designer">Designer</option>
            <option value="manager">Manager</option>
          </select>

          {formik.errors.role && formik.touched.role &&
            <div>{formik.errors.role}</div>}
        </div>

        <br />

        <button type="submit">Submit</button>

      </form>
    </>
  )
}

export default Newform
