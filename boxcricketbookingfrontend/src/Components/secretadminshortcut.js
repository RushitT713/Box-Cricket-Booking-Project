import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function SecretAdminShortcut() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key === "A") { // Ctrl + Shift + A
        navigate("/adminpage");
      }
    };
    
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [navigate]);

  return null; // This component doesn't render anything
}

export default SecretAdminShortcut;
