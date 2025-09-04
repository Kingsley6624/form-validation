import React from 'react'
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from 'react-toastify';


const Form = () => {
   const formik = useFormik({
    initialValues: {
      firstname: "",
      lastname: "",
      email: "",
      queryType: "",
      message: "",
      acceptTerms: false,
    },
    onSubmit: (values,{resetForm}) => {
      console.log(values);
      toast.success("Form submitted successfully!",);
      resetForm();
    },
    // Add validation schema for form fields errors

    validationSchema: Yup.object({
      firstname: Yup.string().required("This field is required"),
      lastname: Yup.string().required("This field is required"),
      email: Yup.string()
        .email("Please enter a valid email address")
        .required("Email is required"),
      queryType: Yup.string().required("Please select a query type"),
      message: Yup.string()
        .min(20, "Message must be at least 20 characters")
        .required("This field is required"),
      acceptTerms: Yup.boolean().oneOf(
        [true],
        "To submit this form, please consent to being contacted"
      ),
    }),
  });
  return (
    <section className='min-h-screen flex justify-center items-center bg-[#dff1e7ff] p-4'>
       <div className=" bg-white font-karla p-5 rounded-md">
      <h1 className=" font-bold text-gray-900 text-lg">Contact Us</h1>
      <form className="flex flex-col gap-4 text-base text-[#87a3a6ff]" onSubmit={formik.handleSubmit}>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex flex-col">
            <label htmlFor="firstname">First Name <span className="text-[#0c7d69]">*</span></label>
            <input
              className='p-2 border border-[#87a3a6ff] rounded cursor-pointer active:outline active:out active:outline-[#0c7d69] focus:outline foucus:outline-[#0c7d69] '
              name="firstname"
              type="text"
              value={formik.values.firstname}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <div className="text-red-500">
              {formik.errors.firstname &&
                formik.touched.firstname &&
                formik.errors.firstname}
            </div>
          </div>
          <div className="flex flex-col">
            <label htmlFor="lastname">Last Name <span className="text-[#0c7d69]">*</span></label>
            <input
              className='p-2 border border-[#87a3a6ff] rounded cursor-pointer active:outline active:out active:outline-[#0c7d69] focus:outline foucus:outline-[#0c7d69]'
              name="lastname"
              type="text"
              value={formik.values.lastname}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <div className="text-red-500">
              {formik.errors.lastname &&
                formik.touched.lastname &&
                formik.errors.lastname}
            </div>
          </div>
        </div>
        <div className="flex flex-col">
          <label htmlFor="email">Email Address <span className="text-[#0c7d69]">*</span></label>
          <input
            className='p-2 border border-[#87a3a6ff] rounded cursor-pointer active:outline active:out active:outline-[#0c7d69] focus:outline foucus:outline-[#0c7d69]'
            type="text"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <div className="text-red-500">
            {formik.errors.email && formik.touched.email && formik.errors.email}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col">
            <label htmlFor="queryType">Query Type <span className="text-[#0c7d69]">*</span></label>
            <div className="flex flex-col md:flex-row gap-4 md:justify-between ">
              <div className="border border-[#87a3a6ff] rounded flex gap-1 p-2 w-full  active:outline active:outline-[#0c7d69] focus:outline foucus:outline-[#0c7d69] active:bg-[#dff1e7ff]">
                <input
                className='accent-[#0c7d69] cursor-pointer'
                  type="radio"
                  name="queryType"
                  value="general"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  checked={formik.values.queryType === 'general'}
                />
                <label htmlFor="general">General Enquiry</label>
              </div>

              <div className="w-full border border-[#87a3a6ff] rounded flex gap-1 p-2  active:outline active:outline-[#0c7d69] focus:outline foucus:outline-[#0c7d69] active:bg-[#dff1e7ff]">
                <input
                className='accent-[#0c7d69] cursor-pointer'
                  type="radio"
                  name="queryType"
                  value="support"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  checked={formik.values.queryType === 'support'}
                />
                <label htmlFor="support">Support Request</label>
              </div>
            </div>
          </div>
          <div className="text-red-500">
            {formik.errors.queryType &&
              formik.touched.queryType &&
              formik.errors.queryType}
          </div>
        </div>
        <div className="flex flex-col">
          <label htmlFor="message">Message <span className="text-[#0c7d69]">*</span></label>
          <textarea
            className='p-2 border border-[#87a3a6ff] rounded cursor-pointer active:outline active:outline-[#0c7d69] focus:outline foucus:outline-[#0c7d69]'
            name="message"
            value={formik.values.message}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
          />
          <div className="text-red-500">
            {formik.errors.message &&
              formik.touched.message &&
              formik.errors.message}
          </div>
        </div>
        <div className="">
          <div className="flex items-center gap-2 cursor-pointer">
            <input
              className='w-4 h-4 accent-[#0c7d69] border rounded'
              type="checkbox"
              name="acceptTerms"
              checked={formik.values.acceptTerms}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
            />
            <label htmlFor="acceptTerms" className="">
              I agree to the terms and conditions <span className="text-[#0c7d69]">*</span>
            </label>
          </div>
          <div className="text-red-500">
            {formik.errors.acceptTerms &&
              formik.touched.acceptTerms &&
              formik.errors.acceptTerms}
          </div>
        </div>
        <button
          className='bg-[#0c7d69] text-white font-bold py-2 px-4 rounded hover:bg-[hsl(169,82%,20%)] transition-colors cursor-pointer'
          type="submit" onClick={formik.handleSubmit}>
          Submit
        </button>
      </form>
    </div>
    </section>
  )
}

export default Form