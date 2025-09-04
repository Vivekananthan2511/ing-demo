// src/components/Calculator.tsx
import React, { useState } from "react";
import {
    Slider,
    TextField,
    Switch,
    Button,
    FormControlLabel,
    Card,
    CardContent,
    Typography,
    Box,
    Checkbox,
    DialogTitle,
    DialogContent,
    DialogActions,
    Dialog,
} from "@mui/material";
import Chart from "react-apexcharts";
import { showToast } from "../../../components/Toast";

const categories = [
    { label: "Celebration", icon: "🎉" },
    { label: "Vehicle", icon: "🚗" },
    { label: "Vacations", icon: "✈️" },
    { label: "Education", icon: "📘" },
    { label: "Insurance", icon: "🧾" },
    { label: "Gadget", icon: "💻" },
    { label: "Emergency Funds", icon: "💰" },
];

interface GoalState {
    amount: number;
    months: number;
    senior: boolean;
}

const defaultGoal: GoalState = {
    amount: 50000,
    months: 12,
    senior: false,
};

const Calculator: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState("Vacations");
    const [goal, setGoal] = useState<GoalState>(defaultGoal);

    const [isOpen, setIsOpen] = useState(false);
    const [openDialog, setOpenDialog] = useState(false);
    const [agree, setAgree] = useState(false);

    const handleCategoryChange = (category: string) => {
        setSelectedCategory(category);
        setGoal(defaultGoal);
    };

    const interestRate = goal.senior ? 6.75 : 6.25;
    const monthlyInvestment = Math.round(goal.amount / goal.months);
    const principal = monthlyInvestment * goal.months;
    const interest = Math.round(
        (principal * interestRate * goal.months) / (12 * 100)
    );

    const handleProceed = () => {
    if (agree) {
        setGoal(defaultGoal);
        setOpenDialog(false)
       showToast("Plan activated! Stay consistent 💪", "success");
    }
  };

    const chartOptions: ApexCharts.ApexOptions = {
        chart: {
            type: "donut",
        },
        labels: ["You Save", "Interest Earned"],
        colors: ["#000066", "#ff6600"],
        legend: {
            position: "bottom",
            labels: { colors: "#000" },
        },
        dataLabels: {
            style: { colors: ["#fff"] },
            formatter: (val: number) => `${val.toFixed(1)}%`,
        },
        plotOptions: {
            pie: {
                donut: {
                    labels: {
                        show: true,
                        total: {
                            show: true,
                            label: "Total",
                            color: "#000066",
                            formatter: () => `₹${(principal + interest).toLocaleString()}`,
                        },
                    },
                },
            },
        },
    };

    const chartSeries = [principal, interest];

    return (
        <Box className="flex">
            <Box className="w-1/4 bg-[#f1f1f1] rounded-[10px] shadow-lg p-4 text-black">
                <Typography className="!text-[16px] !mb-5 !font-bold !text-[#000066]">
                    I Want To Start Saving For
                </Typography>
                {categories.map((c) => (
                    <Box
                        key={c.label}
                        onClick={() => handleCategoryChange(c.label)}
                        className={`flex !text-[14px] items-center p-2 rounded-xl mt-3 cursor-pointer transition ${selectedCategory === c.label
                            ? "bg-[#ff660042] font-bold !text-[#000066]"
                            : "hover:bg-white"
                            }`}
                    >
                        <span className="mr-3">{c.icon}</span>
                        <span>{c.label}</span>
                    </Box>
                ))}
            </Box>

            {/* Main Content */}
            <Box className="flex-1 ml-5 ">
                <Box className="!rounded-[10px] !bg-[#f1f1f1] p-5">
                    <Box className="flex items-center gap-4">
                        <Box className="w-[60%]">
                            <Typography className="!text-[16px] !mb-3 !font-bold !text-[#000066]">
                                How Much Do You Want To Save For Your {selectedCategory}?
                            </Typography>

                            <Slider
                                value={goal.amount}
                                onChange={(e, val) =>
                                    setGoal((prev) => ({ ...prev, amount: val as number }))
                                }
                                min={5000}
                                max={500000}
                                step={1000}
                                className="!mb-3"
                                sx={{
                                    color: "#ff6600",
                                    width: "100%",
                                    height: 10,
                                    "& .MuiSlider-thumb": {
                                        width: 20,
                                        height: 20,
                                    },
                                }}
                            />

                            <TextField
                                type="number"
                                value={goal.amount}
                                onChange={(e) =>
                                    setGoal((prev) => ({
                                        ...prev,
                                        amount: Number(e.target.value),
                                    }))
                                }
                                InputProps={{
                                    style: {
                                        color: "black",
                                        background: "#f1f1f1",
                                        borderRadius: "8px",
                                    },
                                }}
                                className="mb-3 w-[100%] block !mb-4"
                            />

                            <Typography className="!text-[16px] !mb-4 !font-bold !text-[#000066]">
                                When Do You Want To Reach Your Goal?
                            </Typography>

                            <Slider
                                value={goal.months}
                                onChange={(e, val) =>
                                    setGoal((prev) => ({ ...prev, months: val as number }))
                                }
                                className="!mb-3"
                                min={3}
                                max={60}
                                step={1}
                                sx={{
                                    color: "#ff6600",
                                    width: "100%",
                                    height: 10,
                                    "& .MuiSlider-thumb": {
                                        width: 20,
                                        height: 20,
                                    },
                                }}
                            />

                            <Typography className="!text-[16px] !mb-3 !font-bold !text-[#000066]">
                                {goal.months} Months
                            </Typography>

                            <FormControlLabel
                                className="!mb-3"
                                control={
                                    <Switch
                                        checked={goal.senior}
                                        onChange={(e) =>
                                            setGoal((prev) => ({
                                                ...prev,
                                                senior: e.target.checked,
                                            }))
                                        }
                                        sx={{
                                            "& .MuiSwitch-switchBase.Mui-checked": {
                                                color: "#ff6600",
                                            },
                                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                                                backgroundColor: "#ff6600",
                                            },
                                        }}
                                    />
                                }
                                sx={{
                                    "& .MuiFormControlLabel-label": {
                                        fontSize: "16",
                                        fontWeight: 700,
                                        color: "#000066",
                                        marginLeft: "8px",
                                    },
                                }}
                                label="Are You A Senior Citizen?"
                            />
                        </Box>

                        {/* Right Panel - Chart */}
                        <Box className="w-[40%] h-64">
                            <Chart
                                options={chartOptions}
                                series={chartSeries}
                                type="donut"
                                height="100%"
                            />
                        </Box>
                    </Box>



                    {/* Summary */}
                    <Box className="flex justify-evenly align-center mt-4 text-center">
                        <Box>
                            <Typography className="!text-[16px] !mb-2 !font-bold !text-[#ff6600]">
                                You Save
                            </Typography>
                            <Typography className="!text-[16px] !mb-1 !font-bold !text-[#000066]">
                                ₹{principal.toLocaleString()}
                            </Typography>
                        </Box>
                        <Box>
                            <Typography className="!text-[16px] !mb-2 !font-bold !text-[#ff6600]">
                                Interest Earned
                            </Typography>
                            <Typography className="!text-[16px] !mb-1 !font-bold !text-[#000066]">
                                ₹{interest.toLocaleString()}
                            </Typography>
                        </Box>
                        <Box>
                            <Typography className="!text-[16px] !mb-2 !font-bold !text-[#ff6600]">
                                Interest Rate
                            </Typography>
                            <Typography className="!text-[16px] !mb-1 !font-bold !text-[#000066]">{interestRate}%</Typography>
                        </Box>
                        <Box>
                            <Typography className="!text-[16px] !mb-2 !font-bold !text-[#ff6600]">
                                You invest monthly
                            </Typography>
                            <Typography className="!text-[16px] !mb-1 !font-bold !text-[#000066]"> ₹{monthlyInvestment.toLocaleString()}</Typography>
                        </Box>
                        <Box>
                            <Typography className="!text-[16px] !mb-2 !font-bold !text-[#ff6600]">
                                Achieve Goal In
                            </Typography>
                            <Typography className="!text-[16px] !mb-1 !font-bold !text-[#000066]">{goal.months} months</Typography>
                        </Box>

                    </Box>

                    <Box className="mt-6 text-center">
                        <Button
                            variant="contained"
                            sx={{
                                bgcolor: "#ff6600",
                                color: "#fff",
                                borderRadius: "10px",
                                px: 10,
                                py: 1,
                                fontWeight: "600",
                                boxShadow: "none !important"
                            }}
                            onClick={()=>setOpenDialog(true)}
                        >
                            Start Saving
                        </Button>
                    </Box>

                </Box>
            </Box>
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
};

export default Calculator;
