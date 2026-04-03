import React, { useState } from 'react';

function SimpleForm() {

  const [name, setName] = useState('');
  const [Email, setEmail] = useState('');
  const [Password, setPassword] = useState('');

  const handleSubmit = (event) => {

    event.preventDefault(); 
    console.log('Form data submitted:', name);
    setName(''); 
    setEmail('')
    setPassword('')
  };
  const handleChange = (event) => {
    setName(event.target.value); 
    setEmail(event.target.value); 
    setPassword(event.target.value); 
  };

  return (  

    <form onSubmit={handleSubmit}>
      <div>
      <label> Enter your name:</label>
        <input type="text" value={name} onChange={handleChange} />
        
      </div>
      <div>
      <label> Enter your Email:</label>
        <input type="email" value={Email} onChange={handleChange} />
        
      </div>
      <div>
      <label> Enter your Password:</label>
        <input type="password" value={Password} onChange={handleChange} />
        
      </div>
      <div>
      <button type="submit">Submit</button>
    </div>
    </form>
  );
}

export default SimpleForm;
