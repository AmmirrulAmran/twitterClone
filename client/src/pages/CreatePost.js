import React from 'react';
import { Formik, Form, Field, ErrorMessage } from "formik";
import { post } from '../../../server/routes/Posts';
import * as Yup from 'yup'
import axios from "axios";

function CreatePost() {
    // initialValues must be declared for formik to work
    const initialValues = {
        title: "",
        postText :"",
        username:""
    }



    const validationSchema = Yup.object({
        title:Yup.string().required(),
        postText:Yup.string().required(),
        username:Yup.string().min(3).max(15).required()
    })




    // data is from the for,


    const onSubmit = axios.post("http://localhost:3001/posts",data).then((response)=>{

        console.log(response);
    }
    )
    }
    
  return (
    <div className='createPostPage'>
      <Formik
        initialValues={
          initialValues
        }
        onSubmit={(data) => {
          onSubmit(data);
        }}

        validationSchema={validationSchema}
      >
        <Form className='formContainer'>
          {/* id="inputCreatePost" for CSS targeting */}
          {/* name should be the exact same as the DB column name */}
          <label>Title: </label>
          <ErrorMessage name = "title" component="span"/>
          <Field
            id="inputCreatePost"
            name="title"
            placeholder="(Ex. John ...)"
          />
           <label>Post: </label>
           <ErrorMessage name = "Post" component="span"/>
          <Field
            id="inputCreatePost"
            name="postText"
            placeholder="(Ex. Post ...)"
          />
           <label>Username: </label>
           <ErrorMessage name = "Username" component="span"/>
          <Field
            id="inputCreatePost"
            name="username"
            placeholder="(Ex. John231 ...)"
          />


          <button type = "submit">Create Post</button>
        </Form>
      </Formik>
    </div>
  );


export default CreatePost;