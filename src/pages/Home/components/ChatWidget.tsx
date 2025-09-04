import { useState } from "react";
import {
  Fab,
  Box,
  Paper,
  Typography,
  IconButton,
  Button,
  List,
  ListItemButton,
  ListItemText,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import ChatIcon from "@mui/icons-material/Chat";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";

const categories = [
  { label: "Celebration", icon: "🎉" },
  { label: "Vehicle", icon: "🚗" },
  { label: "Vacations", icon: "✈️" },
  { label: "Education", icon: "📘" },
  { label: "Insurance", icon: "🧾" },
  { label: "Gadget", icon: "💻" },
  { label: "Emergency Funds", icon: "💰" },
];

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [agree, setAgree] = useState(false);
  const navigate = useNavigate()

  const handleCategoryClick = (category: string) => {
    setIsOpen(false);
    setSelectedCategory(category);
    setOpenDialog(true);
  };

  const handleProceed = () => {
    if (agree) {
      setOpenDialog(false);
      navigate(`/recomended-plans/${selectedCategory}`)
    }
  };

  return (
    <Box sx={{ position: "fixed", bottom: 16, right: 16, zIndex: 9999 }}>
      {isOpen ? (
        <Paper
          elevation={6}
          sx={{
            width: 320,
            height: 420,
            borderRadius: 3,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              p: 1.5,
              borderBottom: "1px solid #ddd",
            }}
          >
            <Typography className="!text-[16px] !font-bold !text-[#000066]">
              ING - Budget Buddy
            </Typography>
            <IconButton onClick={() => setIsOpen(false)} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          <Box sx={{ flex: 1, overflowY: "auto", bgcolor: "#fafafa" }}>
            <List>
              {categories.map((cat) => (
                <ListItemButton
                  key={cat.label}
                  onClick={() => handleCategoryClick(cat.label)}
                >
                  <span style={{ marginRight: "10px" }}>{cat.icon}</span>
                  <ListItemText primary={cat.label} />
                </ListItemButton>
              ))}
            </List>
          </Box>
        </Paper>
      ) : (
        <Fab
          onClick={() => setIsOpen(true)}
          sx={{ bgcolor: "#000066ff", color: "#ff6600" }}
        >
          <ChatIcon />
        </Fab>
      )}

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} PaperProps={{
        sx: {
          padding: "15px 20px",
          borderRadius: "50px",
        },
      }}>
        <DialogTitle className="!text-[18px] !font-bold !text-[#ff6600] !p-0 !mb-3 text-center">Terms & Conditions</DialogTitle>
        <DialogContent className="!px-0">
          <Typography className="!text-[14px] !text-[#000] !mb-3">
            To continue, we need permission to access your banking history,
            investments, and financial information. Please confirm below:
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center !important", gap: "10px" }}>
            <Checkbox
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              sx={{ padding: "0px 0px 0 0" }}
            />
            <Typography className="!text-[14px]  !font-[500] !text-[#000066] !mb-0">
              I agree to share my financial information.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions className="">
          <Button className="!text-[14px] !font-[600] !text-[#FF0040]" onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button
            className="!text-[14px] !font-[600]"
            variant="contained"
            sx={{ bgcolor: "#ff6600", color: "#fff" }}
            disabled={!agree}
            onClick={handleProceed}
          >
            Proceed
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
