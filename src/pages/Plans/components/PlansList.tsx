import React, { useState } from "react";
import {
    Card,
    CardContent,
    Typography,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Box,
    Grid,
} from "@mui/material";
import Chart from "react-apexcharts";
import { plansList } from "../constant";
import { showToast } from "../../../components/Toast";

interface Plan {
    id: number;
    title: string;
    description: string;
    amount: number;
    duration: string;
    type: string;
    chartData: {
        categories: string[];
        series: { name: string; data: number[] }[];
    };
}

interface CategoryPlansProps {
    category: keyof typeof plansList.categories;
}

const CategoryPlans: React.FC<CategoryPlansProps> = ({ category }) => {
    const plans: Plan[] = plansList.categories[category];
    const [open, setOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

    const handleOpen = (plan: Plan) => {
        setSelectedPlan(plan);
        setOpen(true);
    };
    const handleClose = () => setOpen(false);

    return (
        <Grid container spacing={2}>
            {plans.map((plan) => (
                <Grid key={plan.id} size={{ xs: 4 }}>
                    <Card
                        sx={{
                            borderRadius: "9px",
                            border: "1px solid #ddd",
                            boxShadow: "none",
                            cursor: "pointer",
                            transition: "all 0.3s ease-in-out",
                            "&:hover": {
                                transform: "scale(1.03)",
                                boxShadow: "rgb(255 102 0 / 25%) 0px 0px 16px 0px",
                                background: "#f5f5f5",
                            },
                        }}
                        onClick={() => handleOpen(plan)}
                    >
                        <CardContent>
                            <Typography className="!text-[14px] !font-bold !text-[#000066ff]">
                                {plan.title}
                            </Typography>
                            <Typography className="!text-[12px] !font-bold !text-[#555]">
                                {plan.description}
                            </Typography>
                            <Grid
                                container
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{ mt: 1 }}
                            >
                                <Typography className="!text-[14px] !font-bold !text-[#ff6600]">
                                    ₹{(plan.amount || 500)} per month
                                </Typography>
                                <Typography className="!text-[12px] !font-bold !text-[#555]">
                                    {(plan.duration || 12)}
                                </Typography>
                            </Grid>
                            <Typography className="!text-[12px] !font-bold !text-[#555]">
                                {plan.type}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            ))}

            {/* Dialog with Dynamic Chart */}
            <Dialog
                open={open}
                onClose={(_, reason) => {
                    if (reason !== "backdropClick") handleClose();
                }}
                PaperProps={{ sx: { borderRadius: "20px", p: 2, minWidth: "80%" } }}
            >
                {selectedPlan && (
                    <>
                        <DialogTitle className="!text-[20px] !mb-3 !font-bold !text-[#000066] !p-1">{selectedPlan.title}</DialogTitle>
                        <DialogContent dividers sx={{padding: "8px 15px 15px"}}>
                            <Box className={'flex items-center gap-3'}>
                                <Box className={'w-[50%]'}>
                                    <Typography className="!text-[14px] !mb-6 !text-[#000]">
                                        {selectedPlan.description}
                                    </Typography>
                                    <Box component="form" display="flex" flexDirection="column" gap={2} mt={2}>
                                        <TextField
                                            label="Target Amount (₹)"
                                            variant="outlined"
                                            fullWidth
                                            defaultValue={selectedPlan.chartData.series[0].data.slice(-1)[0]}
                                        />
                                        <TextField
                                            label="Time Horizon (Years)"
                                            variant="outlined"
                                            fullWidth
                                            defaultValue={selectedPlan.chartData.categories.length}
                                        />
                                        <TextField
                                            label="Monthly Contribution (₹)"
                                            variant="outlined"
                                            fullWidth
                                            defaultValue={(selectedPlan.amount || 500)}
                                        />
                                    </Box>
                                </Box>
                                <Box className={'w-[50%]'}>
                                    <Chart
                                        type="line"
                                        height={250}
                                        series={selectedPlan.chartData.series}
                                        options={{
                                            chart: { toolbar: { show: false } },
                                            xaxis: { categories: selectedPlan.chartData.categories },
                                            stroke: { curve: "smooth", width: 3 },
                                            markers: { size: 3 },
                                            colors: ["#ff6600"]
                                        }}
                                    />
                                </Box>
                            </Box>

                        </DialogContent>
                        <DialogActions className="mt-2">
                            <Button onClick={handleClose} variant="text">
                                Cancel
                            </Button>
                            <Button variant="contained" sx={{ backgroundColor: "#ff6600" }} onClick={() => {
                                handleClose();
                                showToast("Great choice 🎉 Let’s achieve this together", "success");
                            }}>
                                Start
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>
        </Grid>
    );
};

export default CategoryPlans;
