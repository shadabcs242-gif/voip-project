import { BrowserRouter } from "react-router-dom";

import { ColorModeProvider } from "./context/ColorModeContext";
import { CallProvider } from "./context/CallContext";
import AppRoutes from "./routes/AppRoutes";
import IncomingCallToast from "./components/common/IncomingCallToast";

export default function App() {
  return (
    <ColorModeProvider>
      <BrowserRouter>
        <CallProvider>
          <AppRoutes />
          <IncomingCallToast />
        </CallProvider>
      </BrowserRouter>
    </ColorModeProvider>
  );
}
