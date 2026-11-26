// Block types: p, h2, fact ("Established practice"), view ("My view"), list.
// `exploring` = the closing "What I'm still exploring" box.

export default {
    blocks: [
        {
            type: "p",
            text: "I have started using AI-assisted development in my own projects. My Centralised KPI Reporting System, with its Python ETL, SQL schema and Power BI model, was built that way. Compared with building a system like that by hand, it took me around ten times less time. What surprised me most was not the speed, though. It was how much my work changed.",
        },
        {
            type: "h2",
            text: "From writing to deciding and checking",
        },
        {
            type: "view",
            text: "AI moves the analyst's time away from writing code and towards three things: describing the problem precisely, making design decisions, and verifying the result. Those were always the hard parts. Now they are almost the whole job.",
        },
        {
            type: "p",
            text: "When code is cheap to produce, the expensive mistakes are a wrong definition, a misunderstood process or a number that looks right but isn't. In my project, the safeguards that mattered most were not clever code but checks: tests, data-quality rules and reconciling every KPI between SQL and DAX.",
        },
        {
            type: "h2",
            text: "What I believe stays human",
        },
        {
            type: "list",
            items: [
                "Context: knowing why a scrap rate matters on one line and not another.",
                "Judgement: deciding which definition of a KPI is the right one for the business.",
                "Accountability: someone still has to stand behind a number in front of management.",
            ],
        },
        {
            type: "p",
            text: "For engineers, I think the effect may be similar. Analysis that once required waiting for a specialist can increasingly be done closer to the process, by people who understand it best. That makes domain knowledge more valuable, not less.",
        },
        {
            type: "p",
            text: "This is an opinion based on my own early experience, not a prediction. The tools change quickly, and so might my view.",
        },
    ],
    exploring: [
        "How to keep core SQL and modelling skills sharp when AI writes much of the first draft.",
        "Which parts of analytics work should not be automated, even when they could be.",
    ],
};
