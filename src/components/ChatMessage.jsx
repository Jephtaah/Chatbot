import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/user.png";
import './ChatMessage.css';


export function ChatMessage({ message, sender }) {
  return (
    <div
      className={
        sender === "user"
          ? "chat-message-container-user"
          : "chat-message-container-robot"
      }
    >
      {sender === "robot" && (
        <img src={RobotProfileImage} alt="Robot Image" width="44" />
      )}

      <p className="chat-message-text">{message}</p>
      {sender === "user" && (
        <img src={UserProfileImage} alt="User Image" width="44" />
      )}
    </div>
  );
}