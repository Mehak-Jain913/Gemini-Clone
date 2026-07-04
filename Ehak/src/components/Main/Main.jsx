// import React from 'react'
// import './Main.css';
// import { GiRobotAntennas } from "react-icons/gi";
// import { FaCompass } from "react-icons/fa";
// import { FaLightbulb } from "react-icons/fa";
// import { TiMessageTyping } from "react-icons/ti";
// import { IoCodeSlashOutline } from "react-icons/io5";
// import { GrGallery } from "react-icons/gr";
// import { FaMicrophone } from "react-icons/fa";
// import { IoSend } from "react-icons/io5";

// export default function Main() {
//   return (
//     <div className='main'>
//       <div className="nav">
//         <p>Ehak</p>
//         <GiRobotAntennas className='bot' />
//       </div>

//       <div className="main-container">
//         <div className="greet">
//           <p><span>Hello, Mehak.</span></p>
//           <p>How can I help you today?</p>
//         </div>

//         <div className="cards">
//           <div className="card">
//             <p>Suggest beautiful places to see on an upcoming trip</p>
//             <FaCompass className='img' />
//           </div>

//           <div className="card">
//             <p>Briefly summarize this concept : urban Planning</p>
//             <FaLightbulb className='img' />
//           </div>

//           <div className="card">
//             <p>Brainstorm team bonding Activities for our work retreat</p>
//             <TiMessageTyping className='img' />
//           </div>

//           <div className="card">
//             <p>Improve the readibility of the following code</p>
//             <IoCodeSlashOutline className='img' />
//           </div>
//         </div>

//         <div className="main-bottom">
//           <div className="search-box">
//             <input type="text" placeholder='Enter a prompt here' />
//             <div>
//               <GrGallery className='tag'/>
//               <FaMicrophone className='tag'/>
//               <IoSend className='tag'/>
//             </div>
//           </div>

//           <p className="bottom-info">
//             Ehak is an AI-powered assistant designed to help you with a variety of tasks, from answering questions and providing recommendations to generating content and assisting with productivity. Whether you need help brainstorming ideas, drafting emails, or learning new concepts, Ehak is here to assist you in a friendly and efficient manner.
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }


import React, { useContext, useState } from "react";
import "./Main.css";
import { Context } from "../../context/Context";
import { GiRobotAntennas } from "react-icons/gi";
import { IoSend } from "react-icons/io5";

export default function Main() {
  const { onSent, response } = useContext(Context);
  const [prompt, setPrompt] = useState("");

  const handleSend = () => {
    if (prompt.trim()) {
      onSent(prompt);
      setPrompt("");
    }
  };

  return (
    <div className="main">
      <div className="nav">
        <p>Ehak</p>
        <GiRobotAntennas className="bot" />
      </div>

      <div className="main-container">
        <div className="greet">
          <p><span>Hello, Mehak.</span></p>
          <p>How can I help you today?</p>
        </div>

        <div className="response-box">
          <h3>Response:</h3>
          <p>{response}</p>
        </div>

        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Enter a prompt here"
            />
            <IoSend className="tag" onClick={handleSend} />
          </div>

          <p className="bottom-info">
            Ehak is an AI-powered assistant designed to help you with tasks
            like answering questions, brainstorming, and generating content.
          </p>
        </div>
      </div>
    </div>
  );
}

