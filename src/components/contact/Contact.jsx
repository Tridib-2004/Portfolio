import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
  FaDownload,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_sj2kme4",
        "template_s7amgv4",
        form.current,
        "zf6Ohqnocv_JvDR3d"
      )
      .then(
        () => {
          setLoading(false);

          toast.success("Message sent successfully 🚀", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });

          form.current.reset();
        },
        (error) => {
          setLoading(false);

          console.error(error);

          toast.error("Failed to send message ❌", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
        }
      );
  };

  return (
    <section
      id="contact"
      className="relative py-24 px-[10vw] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-600/20 blur-[120px] rounded-full"></div>

      <ToastContainer />

      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl font-extrabold text-white tracking-wide">
          CONTACT
        </h2>

        <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-4 rounded-full"></div>

        <p className="text-gray-400 mt-6 text-lg font-medium max-w-2xl mx-auto">
          I'm <span className="text-white font-bold">Tridib Bag</span>, a{" "}
          <span className="text-purple-400">
            MERN Stack Developer & Software Engineer
          </span>
          .
          <br />
          Open to internships and freelance opportunities 🚀
        </p>
      </motion.div>

      {/* Main Container */}
      <div className="grid lg:grid-cols-2 gap-10 items-center">
        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-[#0d081f]/80 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Let's Connect
          </h3>

          <p className="text-gray-400 leading-8">
            Have a project idea, internship opportunity, or collaboration?
            Feel free to contact me anytime. I’d love to work on impactful
            projects and innovative ideas.
          </p>

          {/* Availability */}
          <div className="mt-6 flex items-center gap-3">
            <span className="w-4 h-4 rounded-full bg-green-500 animate-pulse"></span>

            <p className="text-green-400 font-semibold">
              Available for Work
            </p>
          </div>

          {/* Email */}
          <div className="mt-8">
            <p className="text-gray-400 text-sm">EMAIL</p>

            <a
              href="mailto:tridibbag2004@gmail.com"
              className="text-white text-lg font-semibold hover:text-purple-400 transition"
            >
              tridibbag2004@gmail.com
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-5 mt-8">
            <a
              href="https://github.com/Tridib-2004"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1a1633] p-4 rounded-full text-white hover:bg-purple-600 transition duration-300"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/tridib-bag/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1a1633] p-4 rounded-full text-white hover:bg-pink-600 transition duration-300"
            >
              <FaLinkedin size={22} />
            </a>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-pink-500 px-5 py-3 rounded-full text-white font-semibold hover:scale-105 transition"
            >
              <FaDownload />
              Resume
            </a>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-[#0d081f]/80 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-2xl"
        >
          <h3 className="text-2xl font-bold text-white text-center mb-8">
            Send Message 🚀
          </h3>

          <form
            ref={form}
            onSubmit={sendEmail}
            className="flex flex-col gap-5"
          >
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full p-4 rounded-xl bg-[#131025] text-white border border-gray-700 focus:outline-none focus:border-purple-500"
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full p-4 rounded-xl bg-[#131025] text-white border border-gray-700 focus:outline-none focus:border-purple-500"
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              required
              className="w-full p-4 rounded-xl bg-[#131025] text-white border border-gray-700 focus:outline-none focus:border-purple-500"
            />

            <textarea
              name="message"
              rows="5"
              placeholder="Write your message..."
              required
              className="w-full p-4 rounded-xl bg-[#131025] text-white border border-gray-700 focus:outline-none focus:border-purple-500"
            />

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-purple-600 to-pink-500 py-4 rounded-xl text-white font-bold hover:scale-[1.02] transition duration-300"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Sending...
                </>
              ) : (
                <>
                  <FaPaperPlane />
                  Send Message
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
