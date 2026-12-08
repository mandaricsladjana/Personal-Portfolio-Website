// Block types: p, h2, fact ("Established practice"), view ("My view"), list.
// `exploring` = the closing "What I'm still exploring" box.

export default {
    blocks: [
        {
            type: "p",
            text: "Bad data is usually treated as an IT problem, or as something the analyst cleans up before building a report. I think that framing puts the work in the wrong place. Data is produced by processes: someone types a value, a machine logs a reading, a form is filled in at the end of a shift. If the process is unreliable, the data will be too.",
        },
        {
            type: "fact",
            text: "Quality engineering already has a discipline for this. Measurement System Analysis (MSA) checks whether a measurement can be trusted before decisions are based on it, and error-proofing (poka-yoke) designs a process so that mistakes are hard to make in the first place.",
        },
        {
            type: "h2",
            text: "Treat data like any other measurement",
        },
        {
            type: "view",
            text: "A data field in a production log deserves the same scrutiny as a gauge on the shop floor. If we would not accept a measuring device that gives different answers for the same part, we should not accept a reporting process that does the same.",
        },
        {
            type: "p",
            text: "In practice, that means asking engineering questions about data:",
        },
        {
            type: "list",
            items: [
                "Where is this value created, and by whom?",
                "What makes it easy to enter it wrongly, and can the form prevent that?",
                "How would we notice if it suddenly became wrong?",
                "Is a rejected record recorded with a reason, or does it silently disappear?",
            ],
        },
        {
            type: "p",
            text: "In my KPI reporting project, every rejected source row is stored with the rule it broke, and the KPIs are reconciled between SQL and Power BI. Cleaning data after the fact is still necessary. But each recurring cleaning step is really a signal that something upstream could be designed better.",
        },
        {
            type: "p",
            text: "The analyst sees the symptoms; the engineer can often fix the cause. Data quality improves fastest when the two work on it together.",
        },
    ],
    exploring: [
        "Who should own data quality in a plant: IT, quality, the process owner, or all three?",
        "How to make good data entry the easiest option for busy people on the shop floor.",
    ],
};
