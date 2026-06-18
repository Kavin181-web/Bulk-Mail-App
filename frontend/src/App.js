import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [emails, setEmails] = useState("");

  const sendMail = async () => {
    try {
      const recipients = emails
        .split(",")
        .map((email) => email.trim());

      const response = await axios.post(
        "http://localhost:5000/api/email/send",
        {
          subject,
          body,
          recipients,
        }
      );

      alert(response.data.message);

      setSubject("");
      setBody("");
      setEmails("");

    } catch (error) {
      alert("Failed To Send Email");
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>Bulk Mail Sender</h1>

      <input
        type="text"
        placeholder="Enter Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <textarea
        rows="6"
        placeholder="Enter Email Message"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <textarea
        rows="4"
        placeholder="Enter Emails (comma separated)"
        value={emails}
        onChange={(e) => setEmails(e.target.value)}
      />

      <button onClick={sendMail}>
        Send Mail
      </button>
    </div>
  );
}

export default App;