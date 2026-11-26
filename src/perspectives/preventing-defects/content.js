// Block types: p, h2, fact ("Established practice"), view ("My view"), list.
// `exploring` = the closing "What I'm still exploring" box.

export default {
    blocks: [
        {
            type: "p",
            text: "Most quality reporting looks backwards. Scrap rates, rework costs, defect Paretos and corrective-action trackers all describe something that has already gone wrong. Much of the reporting I have worked on, such as scrap, rework and corrective-action tracking, measures failures after they happen. That reporting is necessary. I just don't think it should be where analytics stops.",
        },
        {
            type: "fact",
            text: "The cost-of-quality model used in quality management splits costs into prevention, appraisal, internal failure and external failure. Methods such as FMEA and statistical process control exist to act before a defect reaches the customer, not after.",
        },
        {
            type: "h2",
            text: "Counting is not the same as controlling",
        },
        {
            type: "p",
            text: "A monthly scrap rate tells you how expensive last month was. It does not tell you which process parameter drifted on Tuesday night, or which supplier batch arrived with a slightly different tolerance. By the time the number appears in a report, the material is already in the bin.",
        },
        {
            type: "view",
            text: "The most valuable quality data is not the defect count but the process data from just before the defect: temperatures, cycle times, material batches, shift changes. Analytics creates the most value when it connects those signals to outcomes early enough for someone to act.",
        },
        {
            type: "h2",
            text: "What moving upstream could look like",
        },
        {
            type: "list",
            items: [
                "Leading indicators next to lagging ones: process stability alongside scrap rate.",
                "Traceability that links a defect back to its line, shift, batch and settings without detective work.",
                "Alerts on drift, not only on failure, so a trend is visible before it becomes a defect.",
                "Corrective actions that are checked against the data afterwards, to confirm they actually worked.",
            ],
        },
        {
            type: "p",
            text: "None of this replaces engineering judgement. It gives that judgement better and earlier information.",
        },
    ],
    exploring: [
        "How much process data a plant really needs before prediction becomes reliable.",
        "How predictive quality works in practice when data is incomplete or spread across systems.",
    ],
};
