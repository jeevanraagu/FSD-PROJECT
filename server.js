const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

let bins = [
    { id: 1, level: 20 },
    { id: 2, level: 50 },
    { id: 3, level: 80 }
];

// Get all bins
app.get("/api/bins", (req, res) => {
    res.json(bins);
});

// Update bin level (simulate sensor)
app.post("/api/update", (req, res) => {
    const { id, level } = req.body;

    bins = bins.map(bin => {
        if (bin.id === id) {
            return { ...bin, level };
        }
        return bin;
    });

    res.json({ message: "Updated successfully" });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});