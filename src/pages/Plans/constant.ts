// celebration.mock.ts (or merge into your constants file)

export const plansList = {
    categories: {
        Celebration: [
            {
                id: 1,
                title: "Birthday Bash Fund",
                description: "Plan a grand birthday party with venue & catering",
                amount: 4000, // per month
                duration: "12 months",
                type: "SIP",
                chartData: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [4000, 8200, 12600, 17200, 22000, 27000, 32200, 37600, 43200, 49000, 55000, 61200] }
                    ]
                }
            },
            {
                id: 2,
                title: "Wedding Anniversary Party",
                description: "Celebrate with family & friends at a banquet",
                amount: 7500,
                duration: "12 months",
                type: "Balanced Fund",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [7500, 15300, 23400, 31800, 40500, 49500, 58800, 68400, 78300, 88500, 99000, 109800] }
                    ]
                }
            },
            {
                id: 3,
                title: "Festival Celebration (Diwali)",
                description: "Decor, sweets, gifts & lighting",
                amount: 3000,
                duration: "12 months",
                type: "Savings",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [3000, 6100, 9300, 12600, 15900, 19500, 23100, 26700, 30600, 34500, 38400, 42600] }
                    ]
                }
            },
            {
                id: 4,
                title: "Housewarming Ceremony",
                description: "Griha Pravesh with catering & decor",
                amount: 10000,
                duration: "12 months",
                type: "Mutual Fund",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [10000, 20500, 31500, 43000, 55000, 67500, 80500, 94000, 108000, 123500, 139500, 156000] }
                    ]
                }
            },
            {
                id: 5,
                title: "Baby Shower",
                description: "Traditional ceremony & gifts",
                amount: 5500,
                duration: "12 months",
                type: "Recurring Deposit",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [5500, 11200, 17100, 23200, 29500, 36000, 42700, 49600, 56700, 64000, 71500, 79200] }
                    ]
                }
            },
            {
                id: 6,
                title: "Engagement Party",
                description: "Venue, photography & catering",
                amount: 9000,
                duration: "12 months",
                type: "SIP",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [9000, 18400, 27900, 37500, 47200, 57000, 66900, 76900, 87000, 97200, 107500, 118000] }
                    ]
                }
            },
            {
                id: 7,
                title: "Family Reunion",
                description: "Resort booking & travel",
                amount: 6500,
                duration: "12 months",
                type: "Balanced Fund",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [6500, 13300, 20200, 27200, 34300, 41500, 48800, 56200, 63700, 71300, 79000, 86800] }
                    ]
                }
            },
            {
                id: 8,
                title: "New Year’s Eve Party",
                description: "DJ, lights & snacks",
                amount: 2500,
                duration: "12 months",
                type: "Savings",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [2500, 5100, 7700, 10300, 13000, 15800, 18700, 21700, 24800, 28000, 31300, 34700] }
                    ]
                }
            },
            {
                id: 9,
                title: "Graduation Celebration",
                description: "Hall booking & family dinner",
                amount: 4800,
                duration: "12 months",
                type: "SIP",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [4800, 9900, 15100, 20400, 25800, 31300, 36900, 42600, 48400, 54300, 60300, 66400] }
                    ]
                }
            },
            {
                id: 10,
                title: "Retirement Farewell",
                description: "Farewell party & mementos",
                amount: 8200,
                duration: "12 months",
                type: "Mutual Fund",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [8200, 16800, 25500, 34300, 43200, 52200, 61300, 70500, 79800, 89200, 98700, 108300] }
                    ]
                }
            },
            {
                id: 11,
                title: "Milestone Birthday (50th)",
                description: "Premium celebration with live music",
                amount: 12000,
                duration: "12 months",
                type: "Equity Growth",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [12000, 24600, 37400, 50400, 63600, 77000, 90600, 104400, 118600, 133200, 148200, 163600] }
                    ]
                }
            },
            {
                id: 12,
                title: "Naming Ceremony (Namkaran)",
                description: "Traditional ceremony & lunch",
                amount: 5200,
                duration: "12 months",
                type: "Recurring Deposit",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [5200, 10600, 16100, 21700, 27400, 33200, 39100, 45100, 51200, 57400, 63700, 70100] }
                    ]
                }
            }
        ],
        Vehicle: [
            {
                id: 1,
                title: "Car Down Payment Plan",
                description: "Save for your dream car down payment.",
                amount: 10000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [10000, 20500, 31500, 43000, 55000, 67500, 80500, 94000, 108000, 123000, 139000, 156000] }
                    ]
                }
            },
            {
                id: 2,
                title: "Two-Wheeler Savings",
                description: "Affordable plan for buying a two-wheeler.",
                amount: 5000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [5000, 10200, 15600, 21200, 27000, 33000, 39200, 45600, 52200, 59000, 66000, 73200] }
                    ]
                }
            },
            {
                id: 3,
                title: "Luxury Car Fund",
                description: "Long-term SIP for a luxury car purchase.",
                amount: 25000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [25000, 50500, 76500, 103000, 130000, 157500, 185500, 214000, 243000, 272500, 302500, 333000] }
                    ]
                }
            },
            {
                id: 4,
                title: "Car Loan EMI Fund",
                description: "Save monthly for future car EMIs.",
                amount: 12000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [12000, 24500, 37300, 50400, 63800, 77500, 91500, 105000, 119000, 134000, 149500, 165500] }
                    ]
                }
            },
            {
                id: 5,
                title: "Second-Hand Car Plan",
                description: "Save to buy a reliable second-hand car.",
                amount: 8000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [8000, 16400, 25000, 33800, 42800, 52000, 61400, 71000, 80800, 90800, 101000, 111400] }
                    ]
                }
            },
            {
                id: 6,
                title: "Bike Upgrade Plan",
                description: "Upgrade to a premium bike.",
                amount: 6000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [6000, 12300, 18700, 25200, 31800, 38500, 45300, 52200, 59200, 66300, 73500, 80800] }
                    ]
                }
            },
            {
                id: 7,
                title: "EV Vehicle Plan",
                description: "Save for an electric vehicle future.",
                amount: 15000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [15000, 30700, 46800, 63200, 80000, 97200, 114000, 131300, 149100, 167400, 186200, 205500] }
                    ]
                }
            },
            {
                id: 8,
                title: "Family Van Fund",
                description: "Save for a family van for long trips.",
                amount: 18000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [18000, 36900, 56100, 75600, 95400, 115500, 136900, 158600, 180600, 202900, 225500, 248400] }
                    ]
                }
            },
            {
                id: 9,
                title: "Car Maintenance Fund",
                description: "Save for annual car servicing & repairs.",
                amount: 4000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [4000, 8200, 12400, 16600, 21000, 25500, 30100, 34800, 39600, 44500, 49500, 54600] }
                    ]
                }
            },
            {
                id: 10,
                title: "Car Accessories Plan",
                description: "Save for customizations and car gadgets.",
                amount: 3000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [3000, 6100, 9300, 12600, 15900, 19300, 22800, 26400, 30100, 33900, 37800, 41800] }
                    ]
                }
            },
            {
                id: 11,
                title: "Superbike Dream Plan",
                description: "Save to own your dream superbike.",
                amount: 20000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [20000, 41000, 62200, 83600, 105000, 127500, 150100, 173800, 197600, 222500, 248500, 275600] }
                    ]
                }
            },
            {
                id: 12,
                title: "Taxi Business Plan",
                description: "Save to start your own taxi business.",
                amount: 22000,
                duration: "12 months",
                type: "SIP",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [22000, 45100, 68400, 92000, 116000, 141200, 167600, 195200, 224000, 254000, 285200, 317600] }
                    ]
                }
            }
        ],
        Vacations: [
            {
                id: 1,
                title: "Goa Beach Getaway",
                description: "Save for a luxury 5-day trip to Goa with water sports & nightlife.",
                amount: 8000,
                duration: "12 months",
                type: "Short-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [8000, 16200, 24600, 33200, 42000, 51000, 60200, 69600, 79200, 89000, 99000, 109200] }
                    ]
                }
            },
            {
                id: 2,
                title: "Maldives Honeymoon",
                description: "Plan your dream Maldives trip with overwater villa stays.",
                amount: 15000,
                duration: "24 months",
                type: "Mid-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [15000, 30200, 45600, 61200, 77000, 93000, 109200, 126600, 144200, 162000, 180000, 198200] }
                    ]
                }
            },
            {
                id: 3,
                title: "Europe Backpacking",
                description: "Save for 20 days across Europe covering 5 countries.",
                amount: 12000,
                duration: "18 months",
                type: "Mid-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [12000, 24200, 36600, 49200, 62000, 75000, 88200, 101600, 115200, 129000, 143000, 157200] }
                    ]
                }
            },
            {
                id: 4,
                title: "Dubai Shopping Festival",
                description: "Plan for 7-day Dubai trip with shopping & desert safari.",
                amount: 10000,
                duration: "10 months",
                type: "Short-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [10000, 20200, 30600, 41200, 52000, 63000, 74200, 85600, 97200, 109000, 121000, 133200] }
                    ]
                }
            },
            {
                id: 5,
                title: "Manali Snow Trip",
                description: "Save for 6-day Himachal trip with skiing & adventure sports.",
                amount: 6000,
                duration: "8 months",
                type: "Short-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [6000, 12200, 18600, 25200, 32000, 39000, 46200, 53600, 61200, 69000, 77000, 85200] }
                    ]
                }
            },
            {
                id: 6,
                title: "Singapore Family Trip",
                description: "Save for Universal Studios & city attractions with family.",
                amount: 14000,
                duration: "15 months",
                type: "Mid-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [14000, 28200, 42600, 57200, 72000, 87000, 102200, 117600, 133200, 149000, 165000, 181200] }
                    ]
                }
            },
            {
                id: 7,
                title: "Thailand Adventure",
                description: "Save for scuba diving, islands, and nightlife in Thailand.",
                amount: 9000,
                duration: "10 months",
                type: "Short-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [9000, 18200, 27600, 37200, 47000, 57000, 67200, 77600, 88200, 99000, 110000, 121200] }
                    ]
                }
            },
            {
                id: 8,
                title: "Kerala Houseboat Trip",
                description: "Save for 5-day luxury backwaters cruise in Kerala.",
                amount: 7000,
                duration: "6 months",
                type: "Short-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [7000, 14200, 21600, 29200, 37000, 45000, 53200, 61600, 70200, 79000, 88000, 97200] }
                    ]
                }
            },
            {
                id: 9,
                title: "Bali Island Retreat",
                description: "Save for 10-day Bali island stay with cultural tours.",
                amount: 11000,
                duration: "9 months",
                type: "Mid-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [11000, 22200, 33600, 45200, 57000, 69000, 81200, 93600, 106200, 119000, 132000, 145200] }
                    ]
                }
            },
            {
                id: 10,
                title: "Sri Lanka Road Trip",
                description: "Save for 8-day road trip across Sri Lanka’s heritage sites.",
                amount: 9500,
                duration: "7 months",
                type: "Short-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [9500, 19000, 28600, 38400, 48400, 58600, 69000, 79600, 90400, 101000, 112000, 123200] }
                    ]
                }
            },
            {
                id: 11,
                title: "Andaman Islands",
                description: "Plan a 7-day Andaman trip with scuba diving & beaches.",
                amount: 10500,
                duration: "8 months",
                type: "Short-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [10500, 21000, 31600, 42400, 53400, 64600, 76000, 87600, 99400, 111000, 123000, 135200] }
                    ]
                }
            },
            {
                id: 12,
                title: "Kashmir Paradise Trip",
                description: "Save for a 6-day Kashmir trip with houseboats & Gulmarg snow.",
                amount: 8500,
                duration: "6 months",
                type: "Short-term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [8500, 17000, 25600, 34400, 43400, 52600, 62000, 71600, 81400, 91400, 101000, 111200] }
                    ]
                }
            }
        ],
        Education: [
            {
                id: 1,
                title: "School Fee Saver",
                description: "Plan for your child’s annual school fees.",
                amount: 4000,
                duration: "1 Year",
                type: "Short-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [4000, 8200, 12600, 17000, 21400, 26000, 30800, 35800, 41000, 46400, 52000, 57800] }]
                }
            },
            {
                id: 2,
                title: "College Fund",
                description: "Save steadily for undergraduate education.",
                amount: 6000,
                duration: "3 Years",
                type: "Mid-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [6000, 12400, 19000, 25800, 32800, 40000, 47400, 55000, 62800, 70800, 79000, 87400] }]
                }
            },
            {
                id: 3,
                title: "MBA Dream Plan",
                description: "Secure funds for MBA course abroad.",
                amount: 12000,
                duration: "5 Years",
                type: "Long-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [12000, 24600, 37600, 51000, 64800, 79000, 93600, 108600, 124000, 140800, 158000, 175600] }]
                }
            },
            {
                id: 4,
                title: "Skill Upgrade",
                description: "Save for short-term certification or course.",
                amount: 2500,
                duration: "6 Months",
                type: "Short-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [2500, 5100, 7740, 10400, 13100, 15900, 18800, 21800, 24900, 28100, 31400, 34800] }]
                }
            },
            {
                id: 5,
                title: "Abroad Education",
                description: "Plan for overseas studies.",
                amount: 15000,
                duration: "7 Years",
                type: "Long-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [15000, 30800, 47000, 63600, 80600, 98000, 115600, 134600, 154800, 176200, 198800, 222600] }]
                }
            },
            {
                id: 6,
                title: "Hostel Expense Fund",
                description: "Support for hostel and living costs.",
                amount: 5000,
                duration: "2 Years",
                type: "Mid-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [5000, 10200, 15600, 21200, 27000, 33000, 39200, 45600, 52200, 59000, 66000, 73200] }]
                }
            },
            {
                id: 7,
                title: "Books & Supplies",
                description: "Annual savings for books, laptop, etc.",
                amount: 3500,
                duration: "1 Year",
                type: "Short-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [3500, 7100, 10800, 14600, 18500, 22500, 26600, 30800, 35100, 39500, 44000, 48600] }]
                }
            },
            {
                id: 8,
                title: "PhD Funding",
                description: "Plan ahead for doctoral studies.",
                amount: 20000,
                duration: "8 Years",
                type: "Long-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [20000, 41000, 62400, 84200, 106400, 129000, 152000, 175400, 199200, 223400, 248000, 273000] }]
                }
            },
            {
                id: 9,
                title: "Scholarship Backup",
                description: "Extra backup savings in case scholarship delays.",
                amount: 4500,
                duration: "1 Year",
                type: "Short-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [4500, 9200, 14000, 19000, 24200, 29600, 35200, 41000, 47000, 53200, 59600, 66200] }]
                }
            },
            {
                id: 10,
                title: "Education Loan Repayment",
                description: "Save for paying off education loan EMIs.",
                amount: 7000,
                duration: "3 Years",
                type: "Mid-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [7000, 14300, 21800, 29400, 37200, 45200, 53400, 61800, 70400, 79200, 88200, 97400] }]
                }
            },
            {
                id: 11,
                title: "Entrance Coaching Fund",
                description: "Plan for coaching class fees and materials.",
                amount: 3200,
                duration: "1 Year",
                type: "Short-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [3200, 6500, 9840, 13200, 16600, 20100, 23600, 27200, 30800, 34500, 38200, 42000] }]
                }
            },
            {
                id: 12,
                title: "Future Kids Plan",
                description: "Long-term education fund for kids’ future.",
                amount: 10000,
                duration: "10 Years",
                type: "Long-Term Goal",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [10000, 20500, 31200, 42100, 53200, 64500, 76000, 87700, 99600, 111700, 124000, 136500] }]
                }
            },
        ],
        Insurance: [
            {
                id: 1,
                title: "Health Shield Plan",
                description: "Comprehensive health insurance with cashless hospitalization.",
                amount: 2500,
                duration: "1 Year",
                type: "Health Insurance",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        { name: "Projected Value (₹)", data: [2500, 5000, 7600, 10300, 13100, 16000, 19000, 22100, 25300, 28600, 32000, 35500] }
                    ]
                }
            },
            {
                id: 2,
                title: "Life Protector Plus",
                description: "Life insurance with maturity benefits.",
                amount: 3000,
                duration: "10 Years",
                type: "Life Insurance",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [3000, 6100, 9300, 12600, 16000, 19500, 23100, 26800, 30600, 34500, 38500, 42600] }]
                }
            },
            {
                id: 3,
                title: "Accident Guard",
                description: "Coverage against accidental death and disability.",
                amount: 1800,
                duration: "5 Years",
                type: "Accidental Insurance",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [1800, 3700, 5700, 7800, 10000, 12300, 14700, 17200, 19800, 22500, 25300, 28200] }]
                }
            },
            {
                id: 4,
                title: "Family Health Care",
                description: "Covers family members under a single premium.",
                amount: 4500,
                duration: "1 Year",
                type: "Health Insurance",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [4500, 9100, 13800, 18600, 23500, 28500, 33600, 38800, 44100, 49500, 55000, 60600] }]
                }
            },
            {
                id: 5,
                title: "Child Future Plan",
                description: "Child education and marriage coverage with insurance.",
                amount: 5000,
                duration: "15 Years",
                type: "Life + Savings",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [5000, 10200, 15500, 20900, 26400, 32000, 37700, 43500, 49400, 55400, 61500, 67700] }]
                }
            },
            {
                id: 6,
                title: "Critical Illness Cover",
                description: "Covers treatment costs for major illnesses.",
                amount: 3200,
                duration: "8 Years",
                type: "Health Insurance",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [3200, 6500, 9900, 13400, 17000, 20700, 24500, 28400, 32400, 36500, 40700, 45000] }]
                }
            },
            {
                id: 7,
                title: "Term Insurance Basic",
                description: "Affordable term life coverage with high sum assured.",
                amount: 2200,
                duration: "15 Years",
                type: "Life Insurance",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [2200, 4500, 6900, 9400, 12000, 14700, 17500, 20400, 23400, 26500, 29700, 33000] }]
                }
            },
            {
                id: 8,
                title: "Pension Protect",
                description: "Builds retirement savings with insurance cover.",
                amount: 6000,
                duration: "20 Years",
                type: "Retirement Insurance",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [6000, 12200, 18500, 24900, 31400, 38000, 44700, 51500, 58400, 65400, 72500, 79700] }]
                }
            },
            {
                id: 9,
                title: "Senior Care Plan",
                description: "Special health cover for senior citizens.",
                amount: 4000,
                duration: "1 Year",
                type: "Health Insurance",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [4000, 8100, 12300, 16600, 21000, 25500, 30100, 34800, 39600, 44500, 49500, 54600] }]
                }
            },
            {
                id: 10,
                title: "Travel Secure",
                description: "Covers medical emergencies during international travel.",
                amount: 2700,
                duration: "1 Year",
                type: "Travel Insurance",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [2700, 5500, 8400, 11400, 14500, 17700, 21000, 24400, 27900, 31500, 35200, 39000] }]
                }
            },
            {
                id: 11,
                title: "Cancer Cover Plan",
                description: "Insurance coverage dedicated to cancer treatment.",
                amount: 3500,
                duration: "12 Years",
                type: "Critical Illness",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [3500, 7100, 10800, 14600, 18500, 22500, 26600, 30800, 35100, 39500, 44000, 48600] }]
                }
            },
            {
                id: 12,
                title: "Wealth Secure",
                description: "Unit-linked plan combining insurance and investment.",
                amount: 5500,
                duration: "10 Years",
                type: "ULIP",
                chart: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [{ name: "Projected Value (₹)", data: [5500, 11200, 17000, 22900, 28900, 35000, 41200, 47500, 53900, 60400, 67000, 73700] }]
                }
            }
        ],
        Gadget: [
            {
                id: 1,
                title: "Smartphone Upgrade Fund",
                description: "Save monthly to buy the latest smartphone in 12 months.",
                amount: 3000,
                duration: "12 Months",
                type: "Short Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [3000, 6100, 9300, 12600, 16000, 19500, 23100, 26800, 30600, 34500, 38500, 42600],
                        },
                    ],
                },
            },
            {
                id: 2,
                title: "Laptop Fund",
                description: "Save for a high-performance laptop in 2 years.",
                amount: 5000,
                duration: "24 Months",
                type: "Mid Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [5000, 10200, 15600, 21200, 27000, 33000, 39200, 45600, 52200, 59000, 66000, 73200],
                        },
                    ],
                },
            },
            {
                id: 3,
                title: "Tablet Purchase Plan",
                description: "Monthly SIP to buy a tablet in 10 months.",
                amount: 2000,
                duration: "10 Months",
                type: "Short Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [2000, 4100, 6300, 8600, 11000, 13500, 16100, 18800, 21600, 24500, 27500, 30600],
                        },
                    ],
                },
            },
            {
                id: 4,
                title: "Smartwatch Goal",
                description: "Save for a smartwatch in 8 months.",
                amount: 1500,
                duration: "8 Months",
                type: "Short Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [1500, 3100, 4800, 6600, 8500, 10500, 12600, 14800, 17100, 19500, 22000, 24600],
                        },
                    ],
                },
            },
            {
                id: 5,
                title: "Gaming Console Plan",
                description: "Save monthly for a next-gen console in 15 months.",
                amount: 4000,
                duration: "15 Months",
                type: "Mid Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [4000, 8200, 12400, 16800, 21400, 26200, 31200, 36400, 41800, 47400, 53200, 59200],
                        },
                    ],
                },
            },
            {
                id: 6,
                title: "Camera Fund",
                description: "Save for DSLR or mirrorless camera over 18 months.",
                amount: 6000,
                duration: "18 Months",
                type: "Mid Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [6000, 12300, 18700, 25200, 31800, 38600, 45600, 52800, 60200, 67800, 75600, 83600],
                        },
                    ],
                },
            },
            {
                id: 7,
                title: "Home Theater Plan",
                description: "Save monthly for a home theater setup.",
                amount: 7000,
                duration: "20 Months",
                type: "Mid Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [7000, 14300, 21800, 29400, 37200, 45200, 53400, 61800, 70400, 79200, 88200, 97400],
                        },
                    ],
                },
            },
            {
                id: 8,
                title: "Headphones Goal",
                description: "Save for premium headphones in 6 months.",
                amount: 1200,
                duration: "6 Months",
                type: "Short Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [1200, 2500, 3800, 5200, 6700, 8300, 10000, 11800, 13700, 15700, 17800, 20000],
                        },
                    ],
                },
            },
            {
                id: 9,
                title: "Drone Fund",
                description: "Save for a personal drone in 1 year.",
                amount: 4500,
                duration: "12 Months",
                type: "Mid Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [4500, 9200, 13900, 18800, 23900, 29200, 34700, 40400, 46300, 52400, 58700, 65200],
                        },
                    ],
                },
            },
            {
                id: 10,
                title: "Smart Home Devices",
                description: "Save for smart speakers and IoT devices.",
                amount: 2500,
                duration: "9 Months",
                type: "Short Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [2500, 5100, 7800, 10600, 13500, 16500, 19600, 22800, 26100, 29500, 33000, 36600],
                        },
                    ],
                },
            },
            {
                id: 11,
                title: "Printer Fund",
                description: "Save for an office/home printer in 5 months.",
                amount: 1000,
                duration: "5 Months",
                type: "Short Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [1000, 2100, 3300, 4600, 6000, 7500, 9100, 10800, 12600, 14500, 16500, 18600],
                        },
                    ],
                },
            },
            {
                id: 12,
                title: "E-Reader Plan",
                description: "Save monthly for an e-reader device.",
                amount: 1800,
                duration: "7 Months",
                type: "Short Term",
                chart: {
                    categories: [
                        "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"
                    ],
                    series: [
                        {
                            name: "Projected Value (₹)",
                            data: [1800, 3700, 5700, 7800, 10000, 12300, 14700, 17200, 19800, 22500, 25300, 28200],
                        },
                    ],
                },
            },
        ],
        "Emergency Funds": [
            {
                id: 1,
                title: "Quick Access Emergency Plan",
                description: "A short-term savings plan designed to provide instant liquidity in case of emergencies.",
                minInvestment: 1000,
                maxInvestment: 50000,
                duration: "6 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [2000, 4200, 6400, 8700, 11100, 13600, 16200, 18900, 21700, 24600, 27600, 30700] }
                    ]
                }
            },
            {
                id: 2,
                title: "Medical Emergency Reserve",
                description: "Keep funds aside for unexpected medical expenses with flexible withdrawal options.",
                minInvestment: 2000,
                maxInvestment: 60000,
                duration: "12 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [3000, 6100, 9300, 12600, 16000, 19500, 23100, 26800, 30600, 34500, 38500, 42600] }
                    ]
                }
            },
            {
                id: 3,
                title: "Job Loss Protection Plan",
                description: "Safeguard yourself against sudden unemployment with a dedicated reserve fund.",
                minInvestment: 3000,
                maxInvestment: 80000,
                duration: "18 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [3500, 7200, 11000, 14900, 18900, 23000, 27200, 31500, 35900, 40400, 45000, 49700] }
                    ]
                }
            },
            {
                id: 4,
                title: "Emergency Travel Fund",
                description: "Keep money reserved for urgent travel during family or personal emergencies.",
                minInvestment: 1500,
                maxInvestment: 40000,
                duration: "10 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [2200, 4500, 6900, 9400, 12000, 14700, 17500, 20400, 23400, 26500, 29700, 33000] }
                    ]
                }
            },
            {
                id: 5,
                title: "Rainy Day Savings",
                description: "Set aside small contributions regularly to prepare for unpredictable situations.",
                minInvestment: 500,
                maxInvestment: 20000,
                duration: "8 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [1200, 2500, 3800, 5200, 6600, 8100, 9700, 11400, 13200, 15100, 17100, 19200] }
                    ]
                }
            },
            {
                id: 6,
                title: "Family Security Cushion",
                description: "Create a buffer for your family’s needs during difficult times.",
                minInvestment: 2500,
                maxInvestment: 70000,
                duration: "14 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [4000, 8200, 12400, 16700, 21100, 25600, 30200, 34900, 39700, 44600, 49600, 54700] }
                    ]
                }
            },
            {
                id: 7,
                title: "Unexpected Repair Fund",
                description: "Cover sudden repair expenses like home maintenance or vehicle breakdowns.",
                minInvestment: 1200,
                maxInvestment: 45000,
                duration: "9 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [2000, 4100, 6300, 8600, 11000, 13500, 16100, 18800, 21600, 24500, 27500, 30600] }
                    ]
                }
            },
            {
                id: 8,
                title: "Sudden Relocation Fund",
                description: "Plan funds for emergency moving or shifting requirements.",
                minInvestment: 2000,
                maxInvestment: 60000,
                duration: "12 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [2800, 5700, 8700, 11800, 15000, 18300, 21700, 25200, 28800, 32500, 36300, 40200] }
                    ]
                }
            },
            {
                id: 9,
                title: "Short-Term Safety Net",
                description: "Helps maintain essential expenses during unforeseen income disruptions.",
                minInvestment: 3000,
                maxInvestment: 75000,
                duration: "15 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [3500, 7100, 10700, 14400, 18200, 22100, 26100, 30200, 34400, 38700, 43100, 47600] }
                    ]
                }
            },
            {
                id: 10,
                title: "Crisis Recovery Fund",
                description: "Dedicated plan to recover quickly after financial shocks.",
                minInvestment: 4000,
                maxInvestment: 90000,
                duration: "18 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [5000, 10200, 15500, 20900, 26400, 32000, 37700, 43500, 49400, 55400, 61500, 67700] }
                    ]
                }
            },
            {
                id: 11,
                title: "Emergency Lifestyle Plan",
                description: "Maintain your current lifestyle even during short-term crises.",
                minInvestment: 1800,
                maxInvestment: 55000,
                duration: "11 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [2300, 4700, 7200, 9800, 12500, 15300, 18200, 21200, 24300, 27500, 30800, 34200] }
                    ]
                }
            },
            {
                id: 12,
                title: "Disaster Relief Fund",
                description: "Prepare financially for natural disasters or major unexpected events.",
                minInvestment: 5000,
                maxInvestment: 100000,
                duration: "20 Months",
                chartData: {
                    categories: ["M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8", "M9", "M10", "M11", "M12"],
                    series: [
                        { name: "Projected Value (₹)", data: [6000, 12200, 18500, 24900, 31400, 38000, 44700, 51500, 58400, 65400, 72500, 79700] }
                    ]
                }
            }
        ]
    }
};

