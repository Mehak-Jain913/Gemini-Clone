// import React, { useState } from 'react'
// import './Sidebar.css'
// import { IoMenu } from "react-icons/io5";
// import { FaPlus } from "react-icons/fa";
// import { LuBotMessageSquare } from "react-icons/lu";
// import { FaQuestion } from "react-icons/fa6";
// import { FaHistory } from "react-icons/fa";
// import { IoMdSettings } from "react-icons/io";

// export default function Sidebar() {

//     const [extended, setExtended] = useState(false);

//     return (
//         <div className='sidebar'>
//             <div className="top">

//                 <IoMenu onClick={() => { setExtended(prev => !prev) }} className='icon menu' />

//                 <div className="new-chat">
//                     <FaPlus className='icon' />
//                     {extended ? <p>New Chat</p> : null}
//                 </div>
//                 {extended ?
//                     <div className="recent">
//                         <p className='recent-title'>Recent Chats</p>
//                         <div className="recent-entry">
//                             <LuBotMessageSquare className='icon' />
//                             <p>Example Chat</p>
//                         </div>
//                     </div>
//                     : null}

//             </div>
//             <div className="bottom">

//                 <div className="bottom-item recent-entry" >
//                     <FaQuestion className='icon' />
//                     {extended ? <p>Help</p> : null}
//                 </div>

//                 <div className="bottom-item recent-entry" >
//                     <FaHistory className='icon' />
//                     {extended ? <p>Activity</p> : null}
//                 </div>

//                 <div className="bottom-item recent-entry" >
//                     <IoMdSettings className='icon' />
//                     {extended ? <p>Settings</p> : null}
//                 </div>

//             </div>
//         </div>
//     )
// }


import React, { useState } from "react";
import "./Sidebar.css";
import { IoMenu } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { LuBotMessageSquare } from "react-icons/lu";
import { FaQuestion, FaHistory } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";

export default function Sidebar() {
  const [extended, setExtended] = useState(false);

  return (
    <div className="sidebar">
      <div className="top">
        <IoMenu
          onClick={() => setExtended((prev) => !prev)}
          className="icon menu"
        />

        <div className="new-chat">
          <FaPlus className="icon" />
          {extended ? <p>New Chat</p> : null}
        </div>

        {extended ? (
          <div className="recent">
            <p className="recent-title">Recent Chats</p>
            <div className="recent-entry">
              <LuBotMessageSquare className="icon" />
              <p>Example Chat</p>
            </div>
          </div>
        ) : null}
      </div>

      <div className="bottom">
        <div className="bottom-item recent-entry">
          <FaQuestion className="icon" />
          {extended ? <p>Help</p> : null}
        </div>

        <div className="bottom-item recent-entry">
          <FaHistory className="icon" />
          {extended ? <p>Activity</p> : null}
        </div>

        <div className="bottom-item recent-entry">
          <IoMdSettings className="icon" />
          {extended ? <p>Settings</p> : null}
        </div>
      </div>
    </div>
  );
}
