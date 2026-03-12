import React, { useState } from "react";
import "../css/HomePage.css";
import {
  Plus,
  QuestionCircle,
  ClockHistory,
  Image as ImageIcon,
  Mic,
  Send,
  BoxArrowRight,
  List, // Import the Menu/Hamburger icon
  Gear,
} from "react-bootstrap-icons";
import { SiGooglemeet } from "react-icons/si";
import { BsMessenger } from "react-icons/bs";
import { PiShuffleBold } from "react-icons/pi";
import { MdSettingsSuggest } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { IoPersonCircleSharp } from "react-icons/io5";

const HomePage = () => {
  // const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false); // New state for collapse
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [prompt, setPrompt] = useState("");
  const navigate = useNavigate();
  const history = [
    { label: "Meetings", type: "meet", value: "Meeting" },
    { label: "Messenger", type: "messenger", value: "messenger" },
    { label: "Discover", type: "discover", value: "Discover" },
  ];
  const iconMap = {
    meet: SiGooglemeet,
    messenger: BsMessenger,
    discover: PiShuffleBold,
    default: MdSettingsSuggest,
  };

  const handleLogout = () => {
    // 1. Clear specific session keys or use .clear() for everything
    localStorage.removeItem("authUser");
    localStorage.removeItem("authToken");
    // setIsLoggedIn(false);
    // 2. Redirect to login and replace history
    // This ensures /dashboard is removed from the history stack
    navigate("/login", { replace: true });
  };

  // if (!isLoggedIn) {
  //   return (
  //     <div className="d-flex flex-column align-items-center justify-content-center vh-100 bg-light">
  //       <h1 className="fw-bold text-primary mb-4">MSG</h1>
  //       <button className="btn btn-primary px-5 py-2 rounded-pill" onClick={() => setIsLoggedIn(true)}>
  //         Sign in to MSG
  //       </button>
  //     </div>
  //   );
  // }

  return (
    <div className="msg-app-container">
      {/* SIDEBAR with Dynamic Class */}
      <aside className={`msg-sidebar ${isCollapsed ? "collapsed" : ""}`}>
        {/* Toggle Button */}
        <button
          className="menu-toggle-btn"
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <List size={24} />
        </button>

        <button className="new-chat-btn">
          <Plus size={24} />
          {!isCollapsed && <span className="hide-on-collapse">New Chat</span>}
        </button>

        <div className="flex-grow-1 overflow-auto mt-4">
          {!isCollapsed && (
            <p className="text-secondary small fw-bold px-3 mb-3 hide-on-collapse">
              Recent
            </p>
          )}
          {history.map((item, index) => {
            const IconComponent = iconMap[item.type] || iconMap.default;
            return (
              <div
                key={index}
                className={`history-item d-flex align-items-center px-3 py-2 mb-1 rounded-3 transition-all cursor-pointer ${isCollapsed ? "justify-content-center" : ""}`}
                title={isCollapsed ? item.label : ""} // Tooltip when collapsed
                onClick={() => navigate(`/${item.type}`)}
              >
                <div
                  className="d-flex align-items-center justify-content-center flex-shrink-0"
                  style={{ width: "24px" }}
                >
                  <IconComponent
                    size={20}
                    className={`text-secondary ${!isCollapsed ? "me-3" : ""}`}
                  />
                </div>

                {!isCollapsed && (
                  <span className="fw-medium text-dark text-truncate small">
                    {item.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-auto pt-3 border-top border-secondary-subtle">
          <div className="history-item d-flex align-items-center">
            <QuestionCircle size={18} className={isCollapsed ? "" : "me-3"} />
            {!isCollapsed && <span className="hide-on-collapse">Help</span>}
          </div>
          <div className="history-item d-flex align-items-center">
            <ClockHistory size={18} className={isCollapsed ? "" : "me-3"} />
            {!isCollapsed && <span className="hide-on-collapse">Activity</span>}
          </div>
          <div className="history-item d-flex align-items-center">
            <Gear size={18} className={isCollapsed ? "" : "me-3"} />
            {!isCollapsed && <span className="hide-on-collapse">Settings</span>}
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="msg-main">
        <header className="msg-header">
          <div className="fw-bold fs-5 text-secondary">MSG</div>

          <div className="position-relative">
            <div
              className="user-profile"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            >
              <IoPersonCircleSharp size={36} />
            </div>

            {showProfileMenu && (
              <div className="logout-menu">
                <button
                  className="btn btn-sm btn-light w-100 text-start d-flex align-items-center gap-2"
                  onClick={handleLogout}
                >
                  <BoxArrowRight color="red" /> Sign Out
                </button>
              </div>
            )}
          </div>
        </header>

        <section className="chat-content">
          <div className="px-5 text-center text-md-start">
            <h1 className="welcome-text">Hello, Developer.</h1>
            <p className="fs-3 text-secondary-emphasis">What's on your mind?</p>
          </div>
        </section>

        {/* PROMPT BAR */}
        <div className="input-area">
          <div className="input-wrapper shadow-sm">
            <button className="icon-btn">
              <ImageIcon size={20} />
            </button>
            <input
              type="text"
              placeholder="Enter a prompt here..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <div className="d-flex gap-2">
              {prompt.length > 1 ? (
                <button className="icon-btn text-primary">
                  <Send size={20} />
                </button>
              ) : (
                <button className="icon-btn">
                  <Mic size={20} />
                </button>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
