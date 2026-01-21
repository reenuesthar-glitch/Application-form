import React, { useState } from "react";

import "./login.css"

const UserForm =() => {
    const [form, setForm] = useState ({
         name:"",
          DOB:"",
          address:"",
          email:" ",
           Gender:" ",
           state:"", })
    const [submitted, setSubmitted] = useState(false);

    const handleChange =(e) =>{
        const { name, value,type,checked } = e.target;
        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if(! form.termsAccepted) {
            alert("please accept the terms and conditions.");
            return;
        }
        console.log("Form submitted:", form);
    };
     
    return (
        <div className="form-container">
            <h2>User Registration Form</h2>
            <form onSubmit={handleSubmit}>

                <label>Name:</label>
                <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required/>

                <label>Date of Birth</label>
                <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={handleChange}
                required/>

                <label>Address</label>
                <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                required />
                
               <label>Email</label>
               <input
               type="email"
               name="email"
               value={form.email} 
               onChange={handleChange}
               required/>

             <label>Gender:</label>
            <div>
            <label>
            <input
              type="radio"
              name="gender"
              value="Male"
            checked={ form.gender === "Male"}
            onChange={handleChange} /> Male </label>

            <label>
                <input
                type="radio"
                name="gender"
                value="female"
                checked={form.gender === "Female"}
                onChange={handleChange}/>Female</label>
            <label>
                <input
                type="radio"
                name="gender"
                value="other"
                checked={form.gender==="other"}
                onChange={handleChange} 
                />other
            </label>
            </div>

             <label>State:</label>
        <select
          name="state"
          value={form.state}
          onChange={handleChange}
          required
        >
          <option value="">Select State</option>
          <option value="Tamil Nadu">Tamil Nadu</option>
          <option value="Kerala">Kerala</option>
          <option value="Karnataka">Karnataka</option>
          <option value="Andhra Pradesh">Andhra Pradesh</option>
        </select>


        <label>
          <input
            type="checkbox"
            name="termsAccepted"
            checked={form.termsAccepted}
            onChange={handleChange}/>
          I accept the terms and conditions
        </label>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default UserForm;



            


                
               
                
           