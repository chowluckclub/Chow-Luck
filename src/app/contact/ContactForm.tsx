'use client';

import { useState } from 'react';
import styled from 'styled-components';

const Form = styled.form`
  max-width: 600px;
  margin: 40px auto;
  padding: 25px;
  background: #ffffff;
  border-radius: 9px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  font-family: var(--font-urbanist), ui-sans-serif, system-ui, sans-serif;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 10px;
  font-weight: bold;
  color: #555;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: #ef9c42;
    outline: none;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 6px;
  box-sizing: border-box;
  transition: border-color 0.3s ease;
  height: 120px;

  &:focus {
    border-color: #ef9c42;
    outline: none;
  }
`;

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

const Button = styled.button<ButtonProps>`
  width: 100%;
  padding: 15px;
  background: ${props => (props.loading ? '#bbb' : '#EF9C42')};
  border: none;
  border-radius: 6px;
  color: #3b2313;
  font-size: 16px;
  font-weight: bold;
  cursor: ${props => (props.loading ? 'not-allowed' : 'pointer')};
  transition: background 0.3s ease, transform 0.2s;

  &:hover {
    background: ${props => (props.loading ? '#bbb' : '#603813')};
    color: ${props => (props.loading ? '#3b2313' : '#ffffff')};
    transform: ${props => (props.loading ? 'none' : 'translateY(-2px)')};
  }
`;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });
    setLoading(false);
    if (res.ok) {
      alert('Message sent successfully!');
    } else {
      alert('Failed to send message.');
    }
  };

  return (
    <div className="p-6">
      <h1 className="flex justify-center">Contact Us</h1>
      <div className="mx-auto my-5 mt-8 flex max-w-3xl flex-col items-center gap-3 text-center">
        <div className="flex items-center justify-center gap-x-3">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6 shrink-0 text-brand">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
          </svg>
          <span className="break-words">2/138 Hurstmere Road, Takapuna, Auckland, 0622, New Zealand</span>
        </div>
        <div className="flex items-center justify-center gap-x-3">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-6 w-6 shrink-0 text-brand">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
          </svg>
          <a href="mailto:info@chowluckclub.com" className="whitespace-nowrap">info@chowluckclub.com</a>
        </div>
      </div>
      <p className="mr-auto ml-auto mt-5 mb-5 max-w-3xl break-words">
        Got an exciting event or a brilliant idea for chowluckclub.com? We’re all ears! Drop your details below, and we’ll get back to you asap.
      </p>
      <Form onSubmit={handleSubmit}>
        <FormGroup>
          <Label>Name:</Label>
          <Input type="text" name="name" onChange={handleChange} required />
        </FormGroup>
        <FormGroup>
          <Label>Email:</Label>
          <Input type="email" name="email" onChange={handleChange} required />
        </FormGroup>
        <FormGroup>
          <Label>Message:</Label>
          <Textarea name="message" onChange={handleChange} required />
        </FormGroup>
        <Button type="submit" loading={loading}>
          {loading ? 'Sending...' : 'Send'}
        </Button>
      </Form>
    </div>
  );
};

export default ContactForm;
