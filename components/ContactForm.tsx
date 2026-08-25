'use client';

import { FormEvent } from 'react';

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${data.get('name')}`);
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`);
    window.location.href = `mailto:edenrollaiza@gmail.com?subject=${subject}&body=${body}`;
  }
  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required /></div>
      <div><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
      <div><label htmlFor="message">Tell me about the project</label><textarea id="message" name="message" rows={7} required /></div>
      <button className="button button-dark" type="submit">Compose email <span aria-hidden="true">→</span></button>
    </form>
  );
}
