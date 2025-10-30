import React, { useState } from 'react'
import axios from 'axios'

export default function Contact({ email, phone }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState(null)

  const onChange = e => setForm({...form, [e.target.name]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      await axios.post('http://localhost:4000/api/contact', form)
 // backend route
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <h3>Contact</h3>
        <p>You can reach me at <a href={`mailto:${email}`}>{email}</a> or phone: {phone}</p>

        <form onSubmit={submit} className="contact-form">
          <label>
            Name
            <input name="name" required value={form.name} onChange={onChange} />
          </label>
          <label>
            Email
            <input name="email" type="email" required value={form.email} onChange={onChange} />
          </label>
          <label>
            Message
            <textarea name="message" required value={form.message} onChange={onChange}></textarea>
          </label>
          <button type="submit" disabled={status === 'sending'}>Send</button>
        </form>

        {status === 'sent' && <p className="success">Message sent — thank you!</p>}
        {status === 'error' && <p className="error">There was an error sending. Try again later.</p>}
      </div>
    </section>
  )
}
