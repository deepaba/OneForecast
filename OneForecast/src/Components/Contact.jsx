import { useRef } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();
  const sendEmail = (e) => {
    e.preventDefault();
    emailjs
      .sendForm(
        "service_grzj7n4",
        "template_33wo7ff",
        form.current,
        "QoZc0-LvETkH7c-Fw"
      )
      .then(
        (result) => {
          console.log(result.text);
          alert("Message sent successfully!");
          form.current.reset(); // Reset the form after successful submission
        },
        (error) => {
          console.log(error.text);
          alert("Failed to send message. Please try again later.");
        }
      );
  };

  return (
    <div className="top-2 left-0 flex flex-row items-center justify-between w-full p-2 bg-gray-100">
      <div className="m-6 p-6 border border-gray-300 rounded-lg shadow-lg bg-slate-500 mt-10 w-1/2 flex flex-col items-left justify-between">
        <h1 className="text-4xl text-center text-white ">
          Get in Touch</h1>
        <p className="text-lg text-white mt-4">
           Whether you have questions about our services, need assistance with a project, or want to learn more about how we can help your business, feel free to reach out. Our team of experts is ready to assist you.
        </p>
        <span className="text-lg text-white mt-4">
          📩: <a href="support@oneforecast.com.au" className="text-lime-600"> 
             support@oneforecast.com.au</a> 
          </span>
          <span className="text-lg text-white mt-4">
          ☎: <a href="tel:+1234567890" className="text-lime-600">
            +1234567890</a> 
        </span>
        <span className="text-lg text-white mt-4">
          📍: 9 Sherwood Road, Toowong, QLD
        </span>
      </div>
    <section className="m-6 p-6 border border-gray-300 rounded-lg shadow-lg bg-slate-500 mt-10 w-1/2">
      <h2 className="text-3xl text-white font-semibold mb-6 text-center">
        Contact Us
      </h2>
      <form ref={form} className="flex flex-col gap-4" onSubmit={sendEmail}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          required
          className="p-2 border rounded"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="p-2 border rounded"
        />
        <textarea
          placeholder="Message"
          name="message"
          required
          className="p-2 border rounded h-32"
        />
        <button
          type="submit"
          className="bg-lime-600 text-white text-xl py-2 rounded hover:bg-lime-700"
        >
          Send
        </button>
      </form>
    </section>
    </div>
  );
};

export default Contact;
