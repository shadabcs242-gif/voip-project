import { Box } from "@mui/material";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function Layout({ children }) {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <Sidebar />

      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <Box sx={{ position: "sticky", top: 0, zIndex: 10 }}>
          <Topbar />
        </Box>

        <Box
          component="main"
          sx={{
            p: { xs: 2, md: 4 },
            flexGrow: 1,
            overflowY: "auto",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default Layout;
